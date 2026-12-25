"""Tests for scripts/checks/mechanical/props.py against published verification values."""
import importlib.util, unittest
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('props', SCRIPTS / 'checks/mechanical/props.py')
p = importlib.util.module_from_spec(spec)
spec.loader.exec_module(p)
K = 273.15


class Steam(unittest.TestCase):
    def near(self, got, want, rel=1e-6):
        self.assertLess(abs(got - want), abs(want) * rel, (got, want))

    def test_iapws_if97_verification_values(self):
        # Tables 5, 15, 35 and 36 of the IAPWS-IF97 release: P MPa, T K, v, h, s
        for P, T, v, h, s in [(3, 300, 0.100215168e-2, 0.115331273e3, 0.392294792), (80, 300, 0.971180894e-3, 0.184142828e3, 0.368563852), (3, 500, 0.120241800e-2, 0.975542239e3, 0.258041912e1)]:
            st = p._liquid(P * 1000, T - K)
            for got, want in zip((st.v, st.h, st.s), (v, h, s)):
                self.near(got, want)
        for P, T, v, h, s in [(0.0035, 300, 0.394913866e2, 0.254991145e4, 0.852238967e1), (0.0035, 700, 0.923015898e2, 0.333568375e4, 0.101749996e2), (30, 700, 0.542946619e-2, 0.263149474e4, 0.517540298e1)]:
            st = p._vapor(P * 1000, T - K)
            for got, want in zip((st.v, st.h, st.s), (v, h, s)):
                self.near(got, want)
        for T, P in [(300, 0.353658941e-2), (500, 0.263889776e1), (600, 0.123443146e2)]:
            self.near(p.sat_p(T - K), P * 1000)
        for P, T in [(0.1, 0.372755919e3), (1, 0.453035632e3), (10, 0.584149488e3)]:
            self.near(p.sat_t(P * 1000) + K, T)

    def test_rankine_states(self):
        one = p.steam(P=4000, T=400)
        two = p.steam(P=10, s=one.s)
        self.near(one.h, 3214.5, 1e-3)
        self.assertAlmostEqual(two.x, 0.816, 2)
        self.near(p.steam(P=4000, h=one.h).T, 400, 1e-6)
        self.near(p.steam(T=400, s=one.s).P, 4000, 1e-6)
        self.near(p.steam(P=4000, h=500).h, 500, 1e-6)

    def test_refuses_what_it_cannot_do(self):
        for bad in [dict(P=25000, T=380), dict(P=100), dict(h=1, s=1), dict(P=100, x=1.2)]:
            with self.assertRaises(ValueError):
                p.steam(**bad)


class MoistAir(unittest.TestCase):
    def test_common_chart_points(self):
        a = p.air(25, rh=0.5)
        self.assertAlmostEqual(a.w, 0.00988, 4)
        self.assertAlmostEqual(a.h, 50.3, 0)
        self.assertAlmostEqual(a.wb, 17.9, 0)
        self.assertAlmostEqual(a.dp, 13.9, 0)
        self.assertAlmostEqual(a.v, 0.858, 2)
        b = p.air(35, wb=25)
        self.assertAlmostEqual(p.air(35, w=b.w).wb, 25, 4)
        self.assertAlmostEqual(p.air(35, dp=b.dp).w, b.w, 6)

    def test_saturated_air(self):
        s = p.air(20, rh=1)
        self.assertAlmostEqual(s.wb, 20, 6)
        with self.assertRaises(ValueError):
            p.air(20, w=0.03)


if __name__ == '__main__':
    unittest.main()
