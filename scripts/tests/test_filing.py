"""The Civil Service filing helper follows docs/research/civil-service/filing-rules.md."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'civil-service-bank'))
from filing import check_order, sort_items


class Filing(unittest.TestCase):
    def order(self, kind, *right):
        self.assertEqual(sort_items(list(reversed(right)), kind), list(right))

    def test_personal(self):
        self.order('personal', 'Cruz, Ana', 'Cruz, Ana M.', 'Cruz, J.', 'Cruz, Juan', 'De la Cruz, Ben',
                   'MacDonald, Al', 'McDonald, Al', "O'Brien, Leo", 'San Jose, Mia')
        self.order('personal', 'Reyes, Jose II', 'Reyes, Jose III', 'Reyes, Jose, Jr.', 'Reyes, Jose, Sr.')
        self.order('personal', 'Dr. Ana Bautista', 'Juan De la Cruz', 'Atty. Rosa Lim')

    def test_business(self):
        self.order('business', '2 Brothers Cafe', '24/7 Pharmacy', 'Ace Pharmacy', 'Bank of the Islands',
                   'Juan Dela Cruz Trading', 'The Manila Bakery', 'Sy & Sons', 'Sy Trading')

    def test_codes_dates_ties(self):
        self.order('code', 'INV-2', 'INV-10', 'REC-1')
        self.order('date', 'March 14, 2026', '2027-01-02')
        self.assertFalse(check_order(['De la Cruz, Juan', 'Dela Cruz, Juan'], [0, 1])[0])


if __name__ == '__main__':
    unittest.main()
