import type { BirGuide } from './types';

/** Registration and income tax forms. */
export const INCOME_GUIDES: BirGuide[] = [
  {
    form: '1901',
    summary:
      'BIR Form 1901 registers self-employed individuals (sole proprietors and professionals), mixed-income earners, estates, and trusts with the BIR so they receive a Certificate of Registration (COR, Form 2303) listing their tax types. File it on or before starting business, paying any tax, or filing a return, either online via ORUS (orus.bir.gov.ph) or manually at your Revenue District Office (RDO). Under the Ease of Paying Taxes (EOPT) Act, the ₱500 annual registration fee was abolished effective January 22, 2024, so registration has no fee.',
    prepare: [
      'One valid government-issued ID showing your full name, address, and birthdate.',
      'DTI Certificate of Business Name Registration (for sole proprietors using a trade name) or PRC ID (for licensed professionals).',
      'Your existing TIN if you already received one as an employee (never apply for a second TIN).',
      'An active email address (required for ORUS and BIR notices) and proof of business address if different from your ID.',
    ],
    scenario:
      'Maria Clara Santos (TIN 123-456-789-00000, issued earlier when she worked as an employee) is opening a sole proprietorship bakery in Makati City (RDO 047) under the DTI trade name "Tala Bakeshop" on February 1, 2025. She is single, no longer employed, and expects annual gross sales of ₱1,200,000 (below the ₱3,000,000 VAT threshold), so she registers as non-VAT.',
    parts: [
      {
        title: 'Header – Registration Purpose',
        lines: [
          {
            label: 'Taxpayer Identification Number (TIN)',
            value: '123-456-789-00000',
            how: 'Reuse existing TIN from prior employment',
          },
          {
            label: 'RDO Code',
            value: '047 (East Makati)',
            how: 'RDO covering the business location',
          },
          {
            label: 'Taxpayer Type',
            value: 'Single Proprietor Only',
          },
        ],
      },
      {
        title: 'Part I – Taxpayer Information',
        lines: [
          {
            label: 'Taxpayer Name (Last, First, Middle)',
            value: 'Santos, Maria Clara Reyes',
          },
          {
            label: 'Date of Birth',
            value: '05/14/1996',
          },
          {
            label: 'Civil Status',
            value: 'Single',
          },
          {
            label: 'Registered Address',
            value: '45 Kalayaan Ave., Brgy. Guadalupe Nuevo, Makati City, 1212',
          },
          {
            label: 'Email Address & Mobile Number',
            value: 'maria.santos@example.com / 0917-555-0142',
          },
        ],
      },
      {
        title: 'Part II – Business Information',
        lines: [
          {
            label: 'Trade / Business Name',
            value: 'Tala Bakeshop',
            how: 'Exactly as printed on the DTI certificate',
          },
          {
            label: 'Primary Line of Business',
            value: 'Retail sale of bakery products',
          },
          {
            label: 'Estimated Annual Gross Sales',
            amount: 1200000,
            how: 'Expected first-year sales; ₱3,000,000 or less qualifies for non-VAT',
          },
          {
            label: 'Accounting Period',
            value: 'Calendar Year (ends December 31)',
          },
        ],
      },
      {
        title: 'Part III – Tax Types to Register',
        lines: [
          {
            label: 'Income Tax',
            value: 'Checked (Quarterly 1701Q and Annual 1701A / 1701)',
          },
          {
            label: 'Business Tax',
            value: 'Non-VAT / Percentage Tax (2551Q); waived if 8% income tax rate is elected in Q1',
          },
          {
            label: 'Annual Registration Fee',
            amount: 0,
            how: '₱500 annual registration fee abolished effective January 22, 2024 under EOPT',
          },
        ],
      },
    ],
    result:
      'Maria Clara registers Tala Bakeshop with ₱0 registration fee and receives her Certificate of Registration (Form 2303) before opening.',
    mistakes: [
      'Applying for a new TIN when you already have one from past employment — each person can only have one TIN for life.',
      'Paying the old ₱500 annual registration fee via Form 0605 even though EOPT abolished it starting January 22, 2024.',
      'Assuming Form 1901 alone locks in the 8% income tax rate — you must still elect 8% on your Q1 Form 1701Q.',
      'Entering an inactive email address, which blocks ORUS account access and BIR electronic confirmation emails.',
    ],
    version: 'January 2024 (ENCS)',
    basis: 'NIRC Sec. 236(A)-(B) (EOPT); RR 7-2024; RMC 14-2024; RMC 53-2024',
  },

  {
    form: '0605',
    summary:
      'BIR Form 0605 is the general payment form for taxes, deficiency assessments, income tax second installments, compromise penalties, or deposits that do not have their own tax return. File it electronically via eFPS (if mandated) or eBIRForms, then pay online or at any authorized bank or collection officer on or before the due date in the rule or assessment notice. It is no longer filed every January 31 for the ₱500 annual registration fee, which EOPT abolished effective January 22, 2024.',
    prepare: [
      'Your TIN, RDO code, and registered name and address from your Certificate of Registration (COR).',
      'The assessment notice, prior annual return (e.g., Form 1701), or rule showing the exact amount due and due date.',
      'The correct Alphanumeric Tax Code (ATC) and Tax Type code for your payment (such as II011 and IT for an individual income tax installment).',
    ],
    scenario:
      'Roberto Cruz (TIN 234-567-890-00000, RDO 039 South Quezon City), a self-employed architect, filed his 2024 Annual Income Tax Return (Form 1701) on April 15, 2025 with ₱60,000 total tax payable. Because it exceeded ₱2,000, he elected two equal installments under NIRC Sec. 56(A)(2): he paid ₱30,000 with Form 1701 on April 15, 2025 and now pays the remaining ₱30,000 second installment on or before October 15, 2025 using Form 0605.',
    parts: [
      {
        title: 'Header – Period and Tax Codes',
        lines: [
          {
            label: 'For the Calendar Year Ended',
            value: '12/2024',
            how: 'Taxable year of the annual return being settled',
          },
          {
            label: 'Due Date',
            value: '10/15/2025',
            how: 'Statutory deadline for the 2nd income tax installment',
          },
          {
            label: 'ATC (Alphanumeric Tax Code)',
            value: 'II011',
            how: 'Individual income tax code',
          },
          {
            label: 'Return Period',
            value: '12/31/2024',
          },
          {
            label: 'Tax Type',
            value: 'IT (Income Tax)',
          },
        ],
      },
      {
        title: 'Part I – Background Information',
        lines: [
          {
            item: '9',
            label: 'TIN',
            value: '234-567-890-00000',
          },
          {
            item: '10',
            label: 'RDO Code',
            value: '039',
          },
          {
            item: '11',
            label: 'Taxpayer Classification',
            value: 'I (Individual)',
          },
          {
            item: '12',
            label: 'Line of Business / Occupation',
            value: 'Architectural Services',
          },
          {
            item: '13',
            label: "Taxpayer's Name",
            value: 'Cruz, Roberto Mendoza',
          },
          {
            item: '15',
            label: 'Registered Address',
            value: '88 Tomas Morato Ave., Quezon City, 1103',
          },
          {
            item: '17',
            label: 'Manner of Payment',
            value: 'Voluntary Payment',
          },
          {
            item: '18',
            label: 'Type of Payment',
            value: 'Income Tax Second Installment (Individual)',
          },
        ],
      },
      {
        title: 'Part II – Computation of Tax',
        lines: [
          {
            item: '19',
            label: 'Basic Tax / Deposit / Advance Payment',
            amount: 30000,
            how: '60,000 annual tax payable ÷ 2 equal installments = 30,000',
          },
          {
            item: '20A',
            label: 'Surcharge',
            amount: 0,
            how: 'Paid on or before October 15, 2025',
          },
          {
            item: '20B',
            label: 'Interest',
            amount: 0,
          },
          {
            item: '20C',
            label: 'Compromise',
            amount: 0,
          },
          {
            item: '20D',
            label: 'Total Penalties',
            amount: 0,
            how: '0 + 0 + 0 = 0',
          },
          {
            item: '21',
            label: 'Total Amount Payable',
            amount: 30000,
            how: '30,000 + 0 = 30,000',
          },
        ],
      },
    ],
    result:
      'Roberto e-files Form 0605 and pays ₱30,000 on or before October 15, 2025 to settle his second income tax installment.',
    mistakes: [
      'Still filing Form 0605 every January 31 for the ₱500 annual registration fee, which EOPT abolished effective January 22, 2024.',
      'Entering the payment year (12/2025) instead of the taxable year of the return (12/2024) in Return Period.',
      'Selecting the wrong Tax Type or ATC, which prevents the payment from matching your BIR tax ledger.',
      'Paying over the counter without e-filing Form 0605 first in eBIRForms.',
    ],
    version: 'July 1999 (ENCS)',
    basis: 'NIRC Secs. 56(A)(2) & 236(B) (EOPT); RR 4-2024; RMC 14-2024',
  },

  {
    form: '1700',
    summary:
      'BIR Form 1700 is the annual income tax return for individuals earning purely compensation income who do not qualify for substituted filing — most often employees who had two or more employers in the same calendar year or had wrong tax withheld. File it electronically via eBIRForms (or eFPS if mandated) on or before April 15 of the following year, then upload your signed BIR Form 2316 copies through eAFS within 15 days. Employees with one employer and correct withholding do not file Form 1700 because their signed Form 2316 serves as their return.',
    prepare: [
      'BIR Form 2316 (Certificate of Compensation Payment/Tax Withheld) from every employer you worked for during the year.',
      'Your TIN, RDO code, registered address, birthdate, and email address.',
      'The TRAIN (2023 onward) graduated income tax table to verify the software calculation.',
    ],
    scenario:
      'Ana Marie Villanueva (TIN 345-678-901-00000, RDO 044 Taguig-Pateros), single, worked purely as an employee for two companies in 2025: Alpha Tech Inc. (Jan–Jun: ₱360,000 gross compensation, ₱60,000 non-taxable/exempt, ₱300,000 taxable, ₱7,500 tax withheld) and Beta Solutions Corp. (Jul–Dec: ₱480,000 gross compensation, ₱80,000 non-taxable/exempt, ₱400,000 taxable, ₱22,500 tax withheld). Combined 13th month pay is within the ₱90,000 cap, with the balance being mandatory SSS/PhilHealth/Pag-IBIG contributions and de minimis benefits. Because she had two employers in 2025, she must consolidate both Form 2316s on Form 1700.',
    parts: [
      {
        title: 'Header',
        lines: [
          {
            label: 'For the Year',
            value: '2025',
          },
          {
            label: 'Amended Return?',
            value: 'No',
          },
          {
            label: 'Alphanumeric Tax Code (ATC)',
            value: 'II011 (Compensation Income)',
          },
        ],
      },
      {
        title: 'Part I – Background Information on Tax Filer',
        lines: [
          {
            label: 'Taxpayer Identification Number (TIN)',
            value: '345-678-901-00000',
          },
          {
            label: 'RDO Code',
            value: '044',
          },
          {
            label: "Tax Filer's Name",
            value: 'Villanueva, Ana Marie Lopez',
          },
          {
            label: 'Civil Status',
            value: 'Single',
          },
        ],
      },
      {
        title: 'Part VI – Schedule 1 (Gross Compensation Income and Tax Withheld)',
        lines: [
          {
            label: 'Employer 1 (Alpha Tech Inc., TIN 111-222-333-00000) – Gross Compensation',
            amount: 360000,
            how: 'Per Form 2316 (Jan–Jun 2025); ₱60,000 non-taxable, ₱7,500 tax withheld',
          },
          {
            label: 'Employer 2 (Beta Solutions Corp., TIN 444-555-666-00000) – Gross Compensation',
            amount: 480000,
            how: 'Per Form 2316 (Jul–Dec 2025); ₱80,000 non-taxable, ₱22,500 tax withheld',
          },
          {
            label: 'Total Gross Compensation Income',
            amount: 840000,
            how: '360,000 + 480,000 = 840,000',
          },
          {
            label: 'Total Tax Withheld per BIR Form No. 2316',
            amount: 30000,
            how: '7,500 + 22,500 = 30,000',
          },
        ],
      },
      {
        title: 'Part V-A – Computation of Tax (Graduated Rates)',
        lines: [
          {
            label: 'Gross Compensation Income',
            amount: 840000,
            how: 'Carried from Schedule 1',
          },
          {
            label: 'Less: Non-Taxable / Exempt Compensation',
            amount: 140000,
            how: '60,000 + 80,000 = 140,000 (13th month pay within ₱90,000 cap plus mandatory contributions and de minimis)',
          },
          {
            label: 'Gross Taxable Compensation Income',
            amount: 700000,
            how: '840,000 − 140,000 = 700,000',
          },
          {
            label: 'Add: Other Taxable Non-Business/Non-Profession Income',
            amount: 0,
          },
          {
            label: 'Total Taxable Income',
            amount: 700000,
            how: '700,000 + 0 = 700,000',
          },
          {
            label: 'Tax Due (Graduated Rates)',
            amount: 82500,
            how: '22,500 + 20% × (700,000 − 400,000) = 22,500 + 60,000 = 82,500',
          },
        ],
      },
      {
        title: 'Part II – Total Tax Payable',
        lines: [
          {
            label: 'Total Income Tax Due',
            amount: 82500,
            how: 'From Part V-A',
          },
          {
            label: 'Less: Tax Withheld per BIR Form No. 2316',
            amount: 30000,
            how: '7,500 + 22,500 = 30,000 (each employer applied the ₱250,000 zero bracket separately, causing under-withholding)',
          },
          {
            label: 'Net Tax Payable',
            amount: 52500,
            how: '82,500 − 30,000 = 52,500',
          },
          {
            label: 'Add: Total Penalties',
            amount: 0,
          },
          {
            label: 'Total Amount Payable',
            amount: 52500,
            how: '52,500 + 0 = 52,500 (may also be split into two ₱26,250 installments on April 15 and October 15)',
          },
        ],
      },
    ],
    result:
      'Ana Marie e-files Form 1700, pays ₱52,500 on or before April 15, 2026 (or two ₱26,250 installments), and uploads both Form 2316 copies via eAFS within 15 days.',
    mistakes: [
      'Skipping Form 1700 after switching jobs mid-year — having two employers in one year disqualifies you from substituted filing.',
      'Claiming more than ₱90,000 combined in non-taxable 13th month pay and other benefits across multiple employers.',
      'Forgetting to upload both signed Form 2316 copies to eAFS within 15 days after filing.',
      'Using Form 1700 when you also had freelance or business income (mixed-income earners must file Form 1701).',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'NIRC Secs. 24(A)(2)(a), 51(C)(1), 51-A & 56(A)(2) (TRAIN/EOPT); RR 8-2018; RR 4-2024',
  },

  {
    form: '1701A',
    summary:
      'BIR Form 1701A is the annual income tax return for individuals earning purely from business or profession who use either the 8% flat income tax rate or graduated rates with the 40% Optional Standard Deduction (OSD). File it via eBIRForms (or eFPS if mandated) on or before April 15 of the following year, and upload Form 2307 copies and attachments via eAFS within 15 days. Mixed-income earners and itemized-deduction filers cannot use Form 1701A and must file Form 1701 instead.',
    prepare: [
      'Full-year summary of gross sales/receipts and other non-operating income from your books of accounts.',
      'Copies of your Q1, Q2, and Q3 Form 1701Q returns and payment receipts.',
      'All BIR Form 2307 (Creditable Withholding Tax) certificates for the year, plus a validated SAWT (Summary Alphalist of Withholding Taxes) DAT file if claiming 2307 credits.',
    ],
    scenario:
      'Carlo Mendoza (TIN 456-789-012-00000, RDO 040 Cubao), a purely self-employed graphic designer (non-VAT), properly elected the 8% flat income tax rate on his Q1 2025 Form 1701Q. For full year 2025, his gross professional receipts were ₱1,400,000 (no returns or discounts) plus ₱50,000 non-operating income from template sales (total ₱1,450,000, within the ₱3,000,000 limit). He paid ₱52,000 across Q1–Q3 Form 1701Q and holds ₱24,000 in Form 2307 certificates (₱18,000 from Q1–Q3 and ₱6,000 from Q4).',
    parts: [
      {
        title: 'Header',
        lines: [
          {
            label: 'For the Year',
            value: '2025',
          },
          {
            label: 'Amended Return?',
            value: 'No',
          },
        ],
      },
      {
        title: 'Part I – Background Information on Taxpayer/Filer',
        lines: [
          {
            label: 'Taxpayer Identification Number (TIN)',
            value: '456-789-012-00000',
          },
          {
            label: 'RDO Code',
            value: '040',
          },
          {
            label: 'Taxpayer Type',
            value: 'Professional – In General',
          },
          {
            label: 'Alphanumeric Tax Code (ATC)',
            value: 'II017 (Income from Profession – 8% IT Rate)',
          },
          {
            label: "Taxpayer's Name",
            value: 'Mendoza, Carlo Bautista',
          },
          {
            label: 'Tax Rate',
            value: '8% on gross sales/receipts & other non-operating income in excess of ₱250,000',
          },
        ],
      },
      {
        title: 'Part IV.B – For 8% Flat Income Tax Rate',
        lines: [
          {
            label: 'Sales/Revenues/Receipts/Fees',
            amount: 1400000,
          },
          {
            label: 'Less: Sales Returns, Allowances and Discounts',
            amount: 0,
          },
          {
            label: 'Net Sales/Revenues/Receipts/Fees',
            amount: 1400000,
            how: '1,400,000 − 0 = 1,400,000',
          },
          {
            label: 'Add: Non-Operating Income',
            amount: 50000,
            how: 'Template sales; included in both the ₱3,000,000 limit and the 8% tax base',
          },
          {
            label: 'Total Income',
            amount: 1450000,
            how: '1,400,000 + 50,000 = 1,450,000',
          },
          {
            label: 'Less: Allowable Reduction from Gross Sales/Receipts and Other Non-Operating Income',
            amount: 250000,
            how: 'Fixed ₱250,000 deduction allowed for purely self-employed individuals under 8%',
          },
          {
            label: 'Taxable Income',
            amount: 1200000,
            how: '1,450,000 − 250,000 = 1,200,000',
          },
          {
            label: 'Tax Due (8%)',
            amount: 96000,
            how: '1,200,000 × 8% = 96,000',
          },
        ],
      },
      {
        title: 'Part IV.C – Tax Credits / Payments',
        lines: [
          {
            label: "Prior Year's Excess Credits",
            amount: 0,
          },
          {
            label: 'Tax Payments for the First Three (3) Quarters',
            amount: 52000,
            how: 'Total cash tax paid on Q1–Q3 Form 1701Q',
          },
          {
            label: 'Creditable Tax Withheld for the First Three (3) Quarters',
            amount: 18000,
            how: 'Form 2307 credits already claimed on Q1–Q3 Form 1701Q',
          },
          {
            label: 'Creditable Tax Withheld per BIR Form No. 2307 for the 4th Quarter',
            amount: 6000,
            how: 'New Form 2307 certificates received for Oct–Dec 2025',
          },
          {
            label: 'Total Tax Credits / Payments',
            amount: 76000,
            how: '52,000 + 18,000 + 6,000 = 76,000',
          },
        ],
      },
      {
        title: 'Part II – Total Tax Payable',
        lines: [
          {
            label: 'Tax Due',
            amount: 96000,
            how: 'From Part IV.B',
          },
          {
            label: 'Less: Total Tax Credits / Payments',
            amount: 76000,
            how: 'From Part IV.C',
          },
          {
            label: 'Net Tax Payable',
            amount: 20000,
            how: '96,000 − 76,000 = 20,000',
          },
          {
            label: 'Add: Total Penalties',
            amount: 0,
          },
          {
            label: 'Total Amount Payable',
            amount: 20000,
            how: '20,000 + 0 = 20,000',
          },
        ],
      },
    ],
    result:
      'Carlo e-files Form 1701A, pays ₱20,000 on or before April 15, 2026, emails his SAWT DAT file, and uploads his Form 2307 copies via eAFS within 15 days.',
    mistakes: [
      'Filling out both Part IV.A (Graduated + OSD) and Part IV.B (8%) — complete only the section for the regime elected in Q1.',
      'Using Form 1701A when you also earned compensation income during the year (mixed-income earners must file Form 1701).',
      'Trying to elect the 8% rate for the first time on Form 1701A — the 8% option must be elected on the Q1 return.',
      'Double-counting Q1–Q3 Form 2307 credits on the Q4 Form 2307 line.',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'NIRC Secs. 24(A)(2)(b) & 51(C)(1) (TRAIN); RR 8-2018; RR 4-2024',
  },

  {
    form: '1701Q',
    summary:
      'BIR Form 1701Q is the quarterly cumulative income tax return for self-employed individuals, professionals, mixed-income earners (business income only), estates, and trusts. File it electronically via eBIRForms or eFPS for Q1 by May 15, Q2 by August 15, and Q3 by November 15; there is no Q4 return because Q4 is covered by the annual return. Non-VAT individuals with annual gross sales up to ₱3,000,000 who want the 8% flat rate must elect it on the Q1 return, and that choice is irrevocable for the year.',
    prepare: [
      'Your gross sales/receipts and non-operating income for the current quarter (plus expenses if using itemized deductions).',
      'Your previous quarter Form 1701Q return and payment receipts (because 1701Q is cumulative).',
      'BIR Form 2307 certificates from clients for the current and prior quarters, plus a validated SAWT DAT file if claiming 2307 credits.',
    ],
    scenario:
      'Liza Reyes (TIN 567-890-123-00000, RDO 043 Pasig), a purely self-employed IT consultant (non-VAT), elected the 8% flat income tax rate on her Q1 2025 Form 1701Q. In Q1 2025, she earned ₱450,000 in fees, had ₱5,000 in Form 2307 withholding, and paid ₱11,000 cash tax ((450,000 − 250,000) × 8% = 16,000 − 5,000). She is now filing Q2 2025 Form 1701Q (due August 15, 2025) with ₱500,000 in Q2 fees, ₱0 non-operating income, and ₱10,000 in new Q2 Form 2307 certificates.',
    parts: [
      {
        title: 'Header',
        lines: [
          {
            label: 'For the Year',
            value: '2025',
          },
          {
            label: 'Quarter',
            value: '2nd Quarter',
          },
          {
            label: 'Amended Return?',
            value: 'No',
          },
        ],
      },
      {
        title: 'Part I – Background Information on Taxpayer/Filer',
        lines: [
          {
            label: 'Taxpayer Identification Number (TIN)',
            value: '567-890-123-00000',
          },
          {
            label: 'RDO Code',
            value: '043',
          },
          {
            label: 'Taxpayer Type',
            value: 'Professional – In General',
          },
          {
            label: 'Alphanumeric Tax Code (ATC)',
            value: 'II017 (Income from Profession – 8% IT Rate)',
          },
          {
            label: "Taxpayer's Name",
            value: 'Reyes, Liza Domingo',
          },
          {
            label: 'Tax Rate',
            value: '8% on gross sales/receipts & other non-operating income in excess of ₱250,000',
          },
        ],
      },
      {
        title: 'Part V – Schedule II (For 8% Income Tax Rate)',
        lines: [
          {
            label: 'Sales/Revenues/Receipts/Fees (This Quarter)',
            amount: 500000,
          },
          {
            label: 'Add: Non-Operating Income',
            amount: 0,
          },
          {
            label: 'Total Income for the Quarter',
            amount: 500000,
            how: '500,000 + 0 = 500,000',
          },
          {
            label: 'Add: Total Taxable Income Previous Quarter(s)',
            amount: 450000,
            how: 'Q1 gross receipts carried forward under the cumulative method',
          },
          {
            label: 'Cumulative Taxable Income as of This Quarter',
            amount: 950000,
            how: '500,000 + 450,000 = 950,000',
          },
          {
            label: 'Less: Allowable Reduction from Gross Sales/Receipts',
            amount: 250000,
            how: 'Fixed ₱250,000 annual exemption for purely self-employed (applied once to the cumulative total)',
          },
          {
            label: 'Taxable Income To Date',
            amount: 700000,
            how: '950,000 − 250,000 = 700,000',
          },
          {
            label: 'Tax Due (8%)',
            amount: 56000,
            how: '700,000 × 8% = 56,000',
          },
        ],
      },
      {
        title: 'Part V – Schedule III (Tax Credits / Payments)',
        lines: [
          {
            label: "Prior Year's Excess Credits",
            amount: 0,
          },
          {
            label: 'Tax Payment(s) for the Previous Quarter(s)',
            amount: 11000,
            how: 'Cash tax paid on Q1 Form 1701Q',
          },
          {
            label: 'Creditable Tax Withheld for the Previous Quarter(s)',
            amount: 5000,
            how: 'Form 2307 credit claimed on Q1 Form 1701Q',
          },
          {
            label: 'Creditable Tax Withheld per BIR Form No. 2307 for This Quarter',
            amount: 10000,
            how: 'New Form 2307 certificates received for Apr–Jun 2025',
          },
          {
            label: 'Total Tax Credits / Payments',
            amount: 26000,
            how: '11,000 + 5,000 + 10,000 = 26,000',
          },
        ],
      },
      {
        title: 'Part II – Total Tax Payable',
        lines: [
          {
            label: 'Tax Due',
            amount: 56000,
            how: 'From Part V, Schedule II',
          },
          {
            label: 'Less: Total Tax Credits / Payments',
            amount: 26000,
            how: 'From Part V, Schedule III',
          },
          {
            label: 'Net Tax Payable',
            amount: 30000,
            how: '56,000 − 26,000 = 30,000',
          },
          {
            label: 'Add: Total Penalties',
            amount: 0,
          },
          {
            label: 'Total Amount Payable',
            amount: 30000,
            how: '30,000 + 0 = 30,000',
          },
        ],
      },
    ],
    result:
      'Liza e-files Q2 Form 1701Q and pays ₱30,000 on or before August 15, 2025.',
    mistakes: [
      'Filing a Q4 Form 1701Q — there is no Q4 return because Q4 operations are included in the annual return (1701A or 1701).',
      'Forgetting that 1701Q is cumulative: leaving out prior quarters’ income or prior quarters’ payments and 2307 credits gives the wrong payable.',
      'Claiming the ₱250,000 deduction when you are a mixed-income earner — mixed-income earners already use the ₱250,000 zero bracket on compensation income, so their business income under 8% gets ₱0 deduction.',
      'Missing the Q1 return deadline to elect the 8% rate; once Q1 passes without electing 8%, you stay on graduated rates for the entire year.',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'NIRC Sec. 74(A)-(B) (TRAIN); RR 8-2018; RR 4-2024',
  },

  {
    form: '1701',
    summary:
      'BIR Form 1701 is the annual income tax return for self-employed individuals and professionals using itemized deductions, mixed-income earners (both employed and in business), and taxable estates and trusts. File it via eBIRForms (or eFPS if mandated) on or before April 15 of the following year, then upload supporting documents (Form 2316, Form 2307, and Audited Financial Statements if annual gross sales exceed ₱3,000,000) via eAFS within 15 days. If tax payable exceeds ₱2,000, individuals may pay in two equal installments on April 15 and October 15.',
    prepare: [
      'BIR Form 2316 from your employer (for mixed-income earners).',
      'Books of accounts and annual income statement showing gross sales/receipts, cost of sales/services, and itemized operating expenses backed by invoices.',
      'Q1–Q3 Form 1701Q returns, payment receipts, and all BIR Form 2307 certificates (plus a validated SAWT DAT file).',
    ],
    scenario:
      'Mark Anthony Lim (TIN 678-901-234-00000, RDO 050 South Makati), single, is a mixed-income earner in 2025. From employment, he earned ₱650,000 gross compensation with ₱90,000 non-taxable/exempt compensation (₱560,000 taxable compensation) and ₱54,500 tax withheld per Form 2316. From his sole proprietorship hardware store (under graduated rates with Itemized Deductions), he had ₱2,400,000 gross sales, ₱1,400,000 cost of sales, and ₱560,000 ordinary allowable itemized deductions. He paid ₱60,000 in Q1–Q3 Form 1701Q and holds ₱20,000 in Form 2307 certificates (₱15,000 for Q1–Q3 and ₱5,000 for Q4).',
    parts: [
      {
        title: 'Header',
        lines: [
          {
            label: 'For the Year',
            value: '2025',
          },
          {
            label: 'Amended Return?',
            value: 'No',
          },
        ],
      },
      {
        title: 'Part I – Background Information on Taxpayer/Filer',
        lines: [
          {
            label: 'Taxpayer Identification Number (TIN)',
            value: '678-901-234-00000',
          },
          {
            label: 'RDO Code',
            value: '050',
          },
          {
            label: 'Taxpayer Type',
            value: 'Mixed Income Earner',
          },
          {
            label: 'Alphanumeric Tax Code (ATC)',
            value: 'II013 (Mixed Income – Compensation and Business)',
          },
          {
            label: "Taxpayer's Name",
            value: 'Lim, Mark Anthony Tan',
          },
          {
            label: 'Method of Deduction',
            value: 'Itemized Deductions',
          },
        ],
      },
      {
        title: 'Part V – Schedule 2 (Taxable Compensation Income)',
        lines: [
          {
            label: 'Gross Compensation Income',
            amount: 650000,
            how: 'Per BIR Form No. 2316',
          },
          {
            label: 'Less: Non-Taxable / Exempt Compensation',
            amount: 90000,
            how: '13th month pay and mandatory employee contributions per Form 2316',
          },
          {
            label: 'Taxable Compensation Income',
            amount: 560000,
            how: '650,000 − 90,000 = 560,000',
          },
        ],
      },
      {
        title: 'Part V – Schedule 3A (Computation of Income Tax – Graduated Rates)',
        lines: [
          {
            label: 'Sales/Revenues/Receipts/Fees',
            amount: 2400000,
          },
          {
            label: 'Less: Cost of Sales/Services',
            amount: 1400000,
          },
          {
            label: 'Gross Income from Operation',
            amount: 1000000,
            how: '2,400,000 − 1,400,000 = 1,000,000',
          },
          {
            label: 'Less: Ordinary Allowable Itemized Deductions',
            amount: 560000,
            how: 'Rent, salaries, utilities, and depreciation from Schedule 4',
          },
          {
            label: 'Net Income from Business',
            amount: 440000,
            how: '1,000,000 − 560,000 = 440,000',
          },
          {
            label: 'Add: Taxable Compensation Income',
            amount: 560000,
            how: 'Combined with business income because both use graduated rates',
          },
          {
            label: 'Total Taxable Income',
            amount: 1000000,
            how: '440,000 + 560,000 = 1,000,000',
          },
          {
            label: 'Tax Due (Graduated Rates)',
            amount: 152500,
            how: '102,500 + 25% × (1,000,000 − 800,000) = 102,500 + 50,000 = 152,500',
          },
        ],
      },
      {
        title: 'Part VII – Tax Credits / Payments',
        lines: [
          {
            label: 'Tax Withheld per BIR Form No. 2316',
            amount: 54500,
            how: 'Employer withholding on ₱560,000 taxable compensation',
          },
          {
            label: 'Tax Payments for the First Three (3) Quarters',
            amount: 60000,
            how: 'Cash tax paid on Q1–Q3 Form 1701Q',
          },
          {
            label: 'Creditable Tax Withheld for the First Three (3) Quarters',
            amount: 15000,
            how: 'Form 2307 credits claimed on Q1–Q3 Form 1701Q',
          },
          {
            label: 'Creditable Tax Withheld per BIR Form No. 2307 for the 4th Quarter',
            amount: 5000,
            how: 'New Form 2307 certificates received for Oct–Dec 2025',
          },
          {
            label: 'Total Tax Credits / Payments',
            amount: 134500,
            how: '54,500 + 60,000 + 15,000 + 5,000 = 134,500',
          },
        ],
      },
      {
        title: 'Part II – Total Tax Payable',
        lines: [
          {
            label: 'Tax Due',
            amount: 152500,
            how: 'From Part V, Schedule 3A',
          },
          {
            label: 'Less: Total Tax Credits / Payments',
            amount: 134500,
            how: 'From Part VII',
          },
          {
            label: 'Net Tax Payable',
            amount: 18000,
            how: '152,500 − 134,500 = 18,000',
          },
          {
            label: 'Add: Total Penalties',
            amount: 0,
          },
          {
            label: 'Total Amount Payable',
            amount: 18000,
            how: '18,000 + 0 = 18,000 (may also be split into two ₱9,000 installments on April 15 and October 15)',
          },
        ],
      },
    ],
    result:
      'Mark Anthony e-files Form 1701, pays ₱18,000 on or before April 15, 2026 (or two ₱9,000 installments), and uploads his Form 2316 and Form 2307 copies via eAFS within 15 days.',
    mistakes: [
      'Filing Form 1701A instead of Form 1701 — mixed-income earners and itemized-deduction filers must use Form 1701 (or Form 1701-MS if eligible).',
      'Computing graduated tax separately on compensation and on business income instead of consolidating both into one taxable income.',
      'Claiming itemized deductions without valid supporting invoices or receipts.',
      'Forgetting to upload Audited Financial Statements (AFS) via eAFS when annual gross sales exceed ₱3,000,000.',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'NIRC Secs. 24(A)(2)(a), 34, 51(C)(1) & 56(A)(2) (TRAIN); RR 8-2018; RR 4-2024',
  },

  {
    form: '1702Q',
    summary:
      'BIR Form 1702Q is the quarterly cumulative income tax return for domestic corporations, resident foreign corporations, and taxable partnerships. File it via eFPS or eBIRForms within 60 days after each of the first three quarters (May 30, August 29, and November 29 for calendar-year corporations); there is no Q4 return because the annual return covers Q4. Starting in the 4th year of operations, compare Regular Corporate Income Tax (RCIT: 25%, or 20% if net taxable income ≤ ₱5,000,000 and total assets ≤ ₱100,000,000 excluding land) against 2% Minimum Corporate Income Tax (MCIT) on cumulative gross income and pay whichever is higher.',
    prepare: [
      'Quarterly income statement showing sales/revenues, cost of sales/services, non-operating income, and deductions (itemized or 40% OSD of gross income).',
      'Previous quarter Form 1702Q return and payment receipts (since 1702Q is cumulative).',
      'BIR Form 2307 certificates from customers for the current and prior quarters, plus a validated SAWT DAT file.',
    ],
    scenario:
      'Bayanihan Hardware Corp. (TIN 789-012-345-00000, RDO 041 Mandaluyong), a domestic corporation incorporated in 2019 (subject to MCIT), uses the calendar year and Itemized Deductions. Its total assets excluding land are ₱45,000,000 (≤ ₱100,000,000) and cumulative net taxable income is under ₱5,000,000, so the 20% MSME rate applies. In Q1 2025, it had ₱1,200,000 gross income, ₱400,000 net taxable income, ₱80,000 tax due, ₱30,000 Form 2307 credits, and paid ₱50,000 cash. For Q2 2025 (due August 29, 2025): Q2 Sales ₱3,500,000, Cost of Sales ₱2,100,000, Itemized Deductions ₱900,000, and new Q2 Form 2307 credits ₱35,000.',
    parts: [
      {
        title: 'Header',
        lines: [
          {
            label: 'Calendar / Fiscal Year Ended',
            value: 'Calendar – 12/2025',
          },
          {
            label: 'Quarter',
            value: '2nd Quarter',
          },
          {
            label: 'Amended Return?',
            value: 'No',
          },
          {
            label: 'Alphanumeric Tax Code (ATC)',
            value: 'IC055 (Domestic Corporation – Regular)',
          },
        ],
      },
      {
        title: 'Part I – Background Information',
        lines: [
          {
            label: 'Taxpayer Identification Number (TIN)',
            value: '789-012-345-00000',
          },
          {
            label: 'RDO Code',
            value: '041',
          },
          {
            label: 'Registered Name',
            value: 'Bayanihan Hardware Corp.',
          },
          {
            label: 'Date of Incorporation',
            value: '03/15/2019',
          },
          {
            label: 'Method of Deductions',
            value: 'Itemized Deductions',
          },
        ],
      },
      {
        title: 'Part IV – Schedule 2 (Computation of Tax – Regular Rate)',
        lines: [
          {
            label: 'Sales/Receipts/Revenues/Fees',
            amount: 3500000,
          },
          {
            label: 'Less: Cost of Sales/Services',
            amount: 2100000,
          },
          {
            label: 'Gross Income from Operation',
            amount: 1400000,
            how: '3,500,000 − 2,100,000 = 1,400,000',
          },
          {
            label: 'Add: Non-Operating and Other Taxable Income',
            amount: 0,
          },
          {
            label: 'Total Gross Income (This Quarter)',
            amount: 1400000,
            how: '1,400,000 + 0 = 1,400,000',
          },
          {
            label: 'Less: Deductions',
            amount: 900000,
            how: 'Q2 allowable itemized deductions',
          },
          {
            label: 'Taxable Income This Quarter',
            amount: 500000,
            how: '1,400,000 − 900,000 = 500,000',
          },
          {
            label: 'Add: Taxable Income Previous Quarter(s)',
            amount: 400000,
            how: 'Q1 taxable income carried forward',
          },
          {
            label: 'Total Taxable Income To Date',
            amount: 900000,
            how: '500,000 + 400,000 = 900,000',
          },
          {
            label: 'Applicable Income Tax Rate',
            value: '20% (MSME: net taxable income ≤ ₱5M and total assets ≤ ₱100M excluding land)',
          },
          {
            label: 'Normal Income Tax (RCIT)',
            amount: 180000,
            how: '900,000 × 20% = 180,000',
          },
          {
            label: 'Minimum Corporate Income Tax (MCIT – 2% of Cumulative Gross Income)',
            amount: 52000,
            how: '(1,200,000 Q1 + 1,400,000 Q2) = 2,600,000 × 2% = 52,000',
          },
          {
            label: 'Income Tax Due (Higher of RCIT or MCIT)',
            amount: 180000,
            how: 'Higher of 180,000 (RCIT) and 52,000 (MCIT)',
          },
        ],
      },
      {
        title: 'Part IV – Schedule 4 (Tax Credits / Payments)',
        lines: [
          {
            label: "Prior Year's Excess Credits",
            amount: 0,
          },
          {
            label: 'Tax Payment(s) for the Previous Quarter(s)',
            amount: 50000,
            how: 'Cash tax paid on Q1 Form 1702Q',
          },
          {
            label: 'Creditable Tax Withheld for the Previous Quarter(s)',
            amount: 30000,
            how: 'Form 2307 credits claimed on Q1 Form 1702Q',
          },
          {
            label: 'Creditable Tax Withheld per BIR Form No. 2307 for This Quarter',
            amount: 35000,
            how: 'New Form 2307 certificates received for Apr–Jun 2025',
          },
          {
            label: 'Total Tax Credits / Payments',
            amount: 115000,
            how: '50,000 + 30,000 + 35,000 = 115,000',
          },
        ],
      },
      {
        title: 'Part II – Total Tax Payable',
        lines: [
          {
            label: 'Tax Due',
            amount: 180000,
            how: 'From Part IV, Schedule 2',
          },
          {
            label: 'Less: Total Tax Credits / Payments',
            amount: 115000,
            how: 'From Part IV, Schedule 4',
          },
          {
            label: 'Net Tax Payable',
            amount: 65000,
            how: '180,000 − 115,000 = 65,000',
          },
          {
            label: 'Add: Total Penalties',
            amount: 0,
          },
          {
            label: 'Total Amount Payable',
            amount: 65000,
            how: '65,000 + 0 = 65,000',
          },
        ],
      },
    ],
    result:
      'Bayanihan Hardware Corp. e-files Q2 Form 1702Q and pays ₱65,000 on or before August 29, 2025.',
    mistakes: [
      'Using individual quarterly deadlines (May 15, Aug 15, Nov 15) instead of the 60-day corporate rule (May 30, Aug 29, Nov 29 for calendar-year corporations).',
      'Forgetting to compare RCIT against 2% MCIT on cumulative gross income once the corporation reaches its 4th year of operations.',
      'Applying the 20% MSME rate without checking both conditions (net taxable income ≤ ₱5,000,000 AND total assets ≤ ₱100,000,000 excluding land).',
      'Computing corporate OSD on gross sales instead of gross income (corporate OSD is 40% of gross income, not gross sales).',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'NIRC Secs. 27(A), 27(E), 75 & 77(B) (CREATE); RR 5-2021; RR 4-2024',
  },

  {
    form: '1702-RT',
    summary:
      'BIR Form 1702-RT is the annual income tax return for domestic corporations, resident foreign corporations, and taxable partnerships subject only to the regular corporate income tax rate (25% or 20% MSME) or the 2% Minimum Corporate Income Tax (MCIT). File it electronically via eFPS or eBIRForms on or before the 15th day of the 4th month after taxable year-end (April 15 for calendar-year corporations), and upload Audited Financial Statements (if sales exceed ₱3,000,000), Form 2307 copies, and Form 1709 (if applicable) via eAFS within 15 days. Corporations with any exempt or preferential-rate income alongside regular income must file Form 1702-MX instead.',
    prepare: [
      'Audited Financial Statements (AFS) for the full taxable year (mandatory when annual gross sales exceed ₱3,000,000).',
      'Copies of Q1, Q2, and Q3 Form 1702Q returns and payment receipts.',
      'All BIR Form 2307 certificates for the full year (Q1–Q3 and Q4) and a validated SAWT DAT file.',
      'External auditor name, TIN, and BIR accreditation number (for Part VI when AFS is required).',
    ],
    scenario:
      'Pacific Logistics Inc. (TIN 890-123-456-00000, RDO 049 North Makati), a domestic corporation incorporated in 2018 (subject to MCIT), uses the calendar year and Itemized Deductions. Its total assets excluding land are ₱140,000,000 (above the ₱100,000,000 MSME cap), so the 25% regular rate applies. For calendar year 2025: Gross Revenues ₱30,000,000, Cost of Services ₱18,000,000, Non-Operating Income ₱500,000, and Ordinary Allowable Itemized Deductions ₱11,700,000. It paid ₱110,000 in Q1–Q3 Form 1702Q and received ₱100,000 in Form 2307 certificates (₱70,000 for Q1–Q3 and ₱30,000 for Q4).',
    parts: [
      {
        title: 'Header',
        lines: [
          {
            label: 'Calendar / Fiscal Year Ended',
            value: 'Calendar – 12/2025',
          },
          {
            label: 'Amended Return?',
            value: 'No',
          },
          {
            label: 'Short Period Return?',
            value: 'No',
          },
          {
            label: 'Alphanumeric Tax Code (ATC)',
            value: 'IC055 (Domestic Corporation – Regular)',
          },
        ],
      },
      {
        title: 'Part I – Background Information',
        lines: [
          {
            label: 'Taxpayer Identification Number (TIN)',
            value: '890-123-456-00000',
          },
          {
            label: 'RDO Code',
            value: '049',
          },
          {
            label: 'Registered Name',
            value: 'Pacific Logistics Inc.',
          },
          {
            label: 'Date of Incorporation',
            value: '06/01/2018',
          },
          {
            label: 'Method of Deductions',
            value: 'Itemized Deductions',
          },
        ],
      },
      {
        title: 'Part IV – Computation of Tax',
        lines: [
          {
            label: 'Sales/Revenues/Receipts/Fees',
            amount: 30000000,
          },
          {
            label: 'Less: Cost of Sales/Services',
            amount: 18000000,
          },
          {
            label: 'Gross Income from Operation',
            amount: 12000000,
            how: '30,000,000 − 18,000,000 = 12,000,000',
          },
          {
            label: 'Add: Non-Operating and Other Taxable Income',
            amount: 500000,
          },
          {
            label: 'Total Gross Income',
            amount: 12500000,
            how: '12,000,000 + 500,000 = 12,500,000',
          },
          {
            label: 'Less: Ordinary Allowable Itemized Deductions',
            amount: 11700000,
            how: 'Total operating expenses from Schedule 4',
          },
          {
            label: 'Net Taxable Income',
            amount: 800000,
            how: '12,500,000 − 11,700,000 = 800,000',
          },
          {
            label: 'Applicable Income Tax Rate',
            value: '25% (assets excluding land of ₱140M exceed the ₱100M MSME cap)',
          },
          {
            label: 'Income Tax (RCIT)',
            amount: 200000,
            how: '800,000 × 25% = 200,000',
          },
          {
            label: 'Minimum Corporate Income Tax (MCIT)',
            amount: 250000,
            how: '12,500,000 × 2% = 250,000 (applies starting in the 4th year of operations)',
          },
          {
            label: 'Total Income Tax Due (Higher of RCIT or MCIT)',
            amount: 250000,
            how: 'Higher of 200,000 (RCIT) and 250,000 (MCIT); ₱50,000 excess MCIT over RCIT can be carried over for 3 years',
          },
        ],
      },
      {
        title: 'Schedule 7 – Tax Credits / Payments',
        lines: [
          {
            label: "Prior Year's Excess Credits",
            amount: 0,
          },
          {
            label: 'Tax Payments for the First Three (3) Quarters',
            amount: 110000,
            how: 'Cash tax paid on Q1–Q3 Form 1702Q',
          },
          {
            label: 'Creditable Tax Withheld for the First Three (3) Quarters',
            amount: 70000,
            how: 'Form 2307 credits claimed on Q1–Q3 Form 1702Q',
          },
          {
            label: 'Creditable Tax Withheld per BIR Form No. 2307 for the 4th Quarter',
            amount: 30000,
            how: 'New Form 2307 certificates received for Oct–Dec 2025',
          },
          {
            label: 'Total Tax Credits / Payments',
            amount: 210000,
            how: '110,000 + 70,000 + 30,000 = 210,000',
          },
        ],
      },
      {
        title: 'Part II – Total Tax Payable',
        lines: [
          {
            label: 'Tax Due',
            amount: 250000,
            how: 'From Part IV (MCIT is higher than RCIT)',
          },
          {
            label: 'Less: Total Tax Credits / Payments',
            amount: 210000,
            how: 'From Schedule 7',
          },
          {
            label: 'Net Tax Payable',
            amount: 40000,
            how: '250,000 − 210,000 = 40,000',
          },
          {
            label: 'Add: Total Penalties',
            amount: 0,
          },
          {
            label: 'Total Amount Payable',
            amount: 40000,
            how: '40,000 + 0 = 40,000',
          },
        ],
      },
    ],
    result:
      'Pacific Logistics Inc. e-files Form 1702-RT, pays ₱40,000 on or before April 15, 2026, emails its SAWT DAT file, and uploads its AFS and Form 2307 copies via eAFS within 15 days.',
    mistakes: [
      'Applying the 20% MSME rate because net taxable income is ₱5,000,000 or less without checking that total assets (excluding land) are also ₱100,000,000 or less.',
      'Using the expired 1% MCIT rate instead of 2% (the temporary 1% CREATE rate ended on June 30, 2023).',
      'Filing Form 1702-RT when the corporation also has exempt or special-rate income — use Form 1702-MX instead.',
      'Forgetting to fill out Schedule 8 (Reconciliation of Net Income per Books Against Taxable Income) and Part VI (External Auditor details) when gross sales exceed ₱3,000,000.',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'NIRC Secs. 27(A), 27(E), 52(A) & 77(B) (CREATE/EOPT); RR 5-2021; RR 4-2024',
  },
];
