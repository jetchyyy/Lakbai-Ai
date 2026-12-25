"""References a student sees: python3 -m unittest discover scripts/tests"""
import sys, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from references import public_reference as ref, rows


class PublicReference(unittest.TestCase):
    def test_leaves_other_references_alone(self):
        self.assertEqual(ref('RA 7920, Sec. 33'), 'RA 7920, Sec. 33')
        self.assertEqual(ref('OSHS 1056, severity rate (PEC-212)'), 'OSHS 1056, severity rate')

    def test_names_the_real_origin(self):
        self.assertIn('DOLE', ref('PEC-164 (DOLE OSH Standards, Rule 1212.02)'))
        self.assertIn('Rule 1212.02', ref('PEC-164'))
        self.assertEqual(ref('PEC-245 (engineering practice)'), 'Engineering practice (not a Philippine rule)')
        self.assertIn('public review materials', ref('PEC-151 (PEC)'))
        self.assertEqual(ref('PEC-262 (RA 11058, s.6)'), 'RA 11058, Sec. 6')

    def test_reads_the_mechanical_sheet(self):
        self.assertIn('DOLE', ref('PME-009 (OSHS Rule 1162.02)'))
        self.assertIn('National Building Code', ref('PME-019'))

    def test_no_internal_id_is_left_for_any_rule(self):
        for rule in rows():
            self.assertNotRegex(ref(rule), r'P(EC|ME)-\d')
            self.assertGreater(len(ref(rule)), 5)


if __name__ == '__main__':
    unittest.main()
