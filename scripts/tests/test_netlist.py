"""Tests for scripts/checks/electrical/netlist.py and phasor answers in check-eng-answers.py."""
import importlib.util, json, math, subprocess, sys, tempfile, unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('netlist', SCRIPTS / 'checks/electrical/netlist.py')
netlist = importlib.util.module_from_spec(spec)
spec.loader.exec_module(netlist)
solve, par, polar = netlist.solve, netlist.par, netlist.polar


class Netlist(unittest.TestCase):
    def test_two_sources(self):
        v, i = solve([('V', 'a', 0, 24), ('R', 'a', 'b', 4), ('R', 'b', 0, 6), ('I', 0, 'b', 2)])
        self.assertAlmostEqual(v['b'], 19.2)  # (24/4 + 2) / (1/4 + 1/6)
        self.assertAlmostEqual(i[1], 1.2)
        self.assertAlmostEqual(i[0], -1.2)  # out of the + terminal, so negative through the source
        self.assertIsInstance(v['b'], float)

    def test_ac(self):
        v, i = solve([('V', 'a', 0, polar(100, 0)), ('R', 'a', 'b', 3), ('R', 'b', 0, 4j)])
        self.assertAlmostEqual(abs(i[1]), 20)
        self.assertAlmostEqual(math.degrees(math.atan2(i[1].imag, i[1].real)), -53.1301, 3)

    def test_controlled_sources(self):
        # 10 V behind 2 ohms feeding a current source of 3 times the 2-ohm current into 1 ohm
        v, _ = solve([('V', 'a', 0, 10), ('R', 'a', 'b', 2), ('R', 'b', 0, 1), ('F', 0, 'b', 3, 1)])
        self.assertAlmostEqual(v['b'], 10 * 2 / 3)  # (10 - v)/2 * 4 = v
        v, _ = solve([('V', 'a', 0, 1), ('R', 'a', 0, 1), ('E', 'c', 0, 5, 'a', 0), ('R', 'c', 0, 1)])
        self.assertAlmostEqual(v['c'], 5)

    def test_no_single_answer(self):
        for parts in ([('V', 'a', 0, 5), ('V', 'a', 0, 6)], [('I', 'a', 'b', 1), ('R', 'a', 'b', 1)]):
            with self.assertRaises(ValueError):
                solve(parts)

    def test_parallel(self):
        self.assertAlmostEqual(par(6, 3), 2)


class Phasors(unittest.TestCase):
    def check(self, options, body, answer=0):
        with tempfile.TemporaryDirectory() as d:
            items, checks = Path(d, 'i.json'), Path(d, 'c.py')
            items.write_text(json.dumps([{'id': 'eeps-001', 'category': 'problem', 'options': options, 'answer': answer}]))
            checks.write_text('from cmath import rect\nfrom math import radians\ndef eeps_001():\n    ' + body)
            return subprocess.run([sys.executable, str(SCRIPTS / 'check-eng-answers.py'), 'EEPS', '--items', str(items), '--checks', str(checks)], capture_output=True, text=True)

    def test_polar_and_rectangular(self):
        r = self.check(['$20\\angle -53.1^\\circ\\text{ A}$', '$20\\angle 53.1^\\circ\\text{ A}$', '$14.3\\angle 0^\\circ\\text{ A}$', '$25\\angle -36.9^{\\circ}\\text{ A}$'], 'return 100 / (3 + 4j)')
        self.assertEqual(r.returncode, 0, r.stdout)
        r = self.check(['$3 - j4\\ \\Omega$', '$3 + j4\\ \\Omega$', '$j5\\ \\Omega$', '$-j5\\ \\Omega$'], 'return rect(5, radians(-53.13))')
        self.assertEqual(r.returncode, 0, r.stdout)

    def test_wrong_key(self):
        r = self.check(['$3 + j4$', '$3 - j4$', '$j5$', '$4 + j3$'], 'return rect(5, radians(-53.13))')
        self.assertNotEqual(r.returncode, 0)


if __name__ == '__main__':
    unittest.main()
