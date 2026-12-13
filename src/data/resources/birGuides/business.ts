import type { BirGuide } from './types';

/** Business tax (VAT, percentage), withholding and transfer tax forms. */
export const BUSINESS_GUIDES: BirGuide[] = [
  {
    form: '2550Q',
    summary:
      'Form 2550Q is the quarterly Value-Added Tax (VAT) return. VAT-registered businesses and taxpayers whose annual gross sales exceed ₱3,000,000 must file it within 25 days after each taxable quarter (April 25, July 25, October 25, and January 25). Monthly Form 2550M is optional and no longer required. Under the Ease of Paying Taxes (EOPT) Act, VAT is based on gross sales per invoice for both goods and services.',
    prepare: [
      'Sales journal and VAT invoices issued during the quarter (grouped into vatable, zero-rated, and exempt sales)',
      'Purchase journal and valid VAT invoices from suppliers for domestic purchases of goods and services',
      'Prior quarter Form 2550Q (for any excess input tax carried over)',
      'BIR Form 2307 certificates for creditable VAT withheld (e.g., 5% withheld by government buyers)',
      'Proof of any optional monthly Form 2550M VAT payments made during the quarter',
      'Summary List of Sales and Purchases (SLSP) DAT file ready for eSubmission by the 25th',
    ],
    scenario:
      'Solis Hardware & Supplies Corp. (TIN 214-356-789-00000, RDO 043 Pasig) is a VAT-registered corporation filing for Q2 2026 (April–June). In Q2, it issued VAT invoices for ₱1,500,000 to private buyers and ₱200,000 to a government office (both VAT-exclusive); the government office withheld 5% creditable VAT (₱10,000) and issued Form 2307. It carried over ₱15,000 excess input VAT from Q1, bought ₱900,000 of inventory goods and ₱150,000 of freight/repair services from VAT-registered domestic suppliers (all VAT-exclusive), and paid ₱20,000 via an optional April Form 2550M.',
    parts: [
      {
        title: 'Part I – Background Information',
        lines: [
          { label: 'Calendar / Fiscal Year', value: 'Calendar, Year Ended 12/2026' },
          { label: 'Quarter', value: '2nd Quarter (April–June)' },
          { label: 'Taxpayer Identification Number (TIN)', value: '214-356-789-00000' },
          { label: 'RDO Code', value: '043' },
          { label: "Taxpayer's Name", value: 'Solis Hardware & Supplies Corp.' },
        ],
      },
      {
        title: 'Part IV – Details of VAT Computation (Output Tax)',
        lines: [
          {
            item: '31',
            label: 'Vatable Sales (Column A – Exclusive of VAT)',
            amount: 1700000,
            how: '1,500,000 private + 200,000 government = 1,700,000',
          },
          {
            item: '31',
            label: 'Output Tax on Vatable Sales (Column B)',
            amount: 204000,
            how: '1,700,000 × 12% = 204,000',
          },
          { item: '32', label: 'Zero-Rated Sales', amount: 0 },
          { item: '33', label: 'Exempt Sales', amount: 0 },
          {
            label: 'Total Output Tax Due',
            amount: 204000,
            how: 'No output tax adjustments for the quarter',
          },
        ],
      },
      {
        title: 'Part IV – Details of VAT Computation (Input Tax)',
        lines: [
          {
            label: 'Input Tax Carried Over from Previous Quarter',
            amount: 15000,
            how: 'From Q1 2026 Form 2550Q excess input tax',
          },
          {
            item: '44',
            label: 'Domestic Purchases of Goods (Exclusive of VAT)',
            amount: 900000,
            how: 'Inventory purchases per VAT invoices',
          },
          {
            label: 'Input Tax on Domestic Purchases of Goods',
            amount: 108000,
            how: '900,000 × 12% = 108,000',
          },
          {
            label: 'Domestic Purchases of Services (Exclusive of VAT)',
            amount: 150000,
            how: 'Freight and repair services per VAT invoices',
          },
          {
            label: 'Input Tax on Domestic Purchases of Services',
            amount: 18000,
            how: '150,000 × 12% = 18,000',
          },
          {
            label: 'Total Allowable Input Tax',
            amount: 141000,
            how: '15,000 + 108,000 + 18,000 = 141,000',
          },
          {
            item: '61',
            label: 'Net VAT Payable / (Excess Input Tax)',
            amount: 63000,
            how: '204,000 − 141,000 = 63,000',
          },
        ],
      },
      {
        title: 'Part II – Total Tax Payable',
        lines: [
          {
            item: '15',
            label: 'Net VAT Payable / (Excess Input Tax) (from Part IV, Item 61)',
            amount: 63000,
          },
          {
            item: '16',
            label: 'Less: Creditable VAT Withheld (per Form 2307)',
            amount: 10000,
            how: '200,000 government sales × 5% = 10,000',
          },
          {
            item: '19',
            label: 'Less: Other Credits/Payments (Optional April 2550M)',
            amount: 20000,
            how: 'Optional monthly VAT paid for April 2026',
          },
          {
            item: '20',
            label: 'Total Tax Credits/Payments',
            amount: 30000,
            how: '10,000 + 20,000 = 30,000',
          },
          {
            item: '21',
            label: 'Tax Still Payable / (Excess Credits)',
            amount: 33000,
            how: '63,000 − 30,000 = 33,000',
          },
          { item: '25', label: 'Add: Total Penalties', amount: 0, how: 'Filed and paid on time' },
          {
            item: '26',
            label: 'Total Amount Payable',
            amount: 33000,
            how: '33,000 + 0 = 33,000',
          },
        ],
      },
    ],
    result: 'Pays ₱33,000 via eBIRForms/ePay and emails the Q2 SLSP DAT file on or before July 25, 2026.',
    mistakes: [
      'Entering VAT-inclusive invoice totals in the sales or purchases column instead of dividing by 1.12 to get the VAT-exclusive base.',
      'Claiming input VAT from non-VAT invoices or incomplete VAT invoices missing the buyer TIN and separate VAT breakdown.',
      'Forgetting to submit the quarterly SLSP via eSubmission and SAWT for Form 2307 credits by the 25th.',
      'Treating the 5% government VAT withholding as a final tax instead of a creditable VAT credit supported by Form 2307.',
    ],
    version: 'April 2024 (ENCS)',
    basis: 'NIRC Sec. 114(A) (TRAIN/EOPT); RR 3-2024; RMC 5-2023',
  },

  {
    form: '2551Q',
    summary:
      'Form 2551Q is the quarterly percentage tax return for non-VAT businesses. Non-VAT taxpayers under Section 116 (those with annual gross sales of ₱3,000,000 or less who did not choose the 8% income tax option) pay 3% of quarterly gross sales, while other sections cover carriers, franchises, banks, insurers, and amusement places. It is due within 25 days after each quarter (April 25, July 25, October 25, and January 25).',
    prepare: [
      'Sales journal and non-VAT invoices issued during the quarter',
      'Certificate of Registration (BIR Form 2303) to confirm your ATC (usually PT 010 for Sec. 116)',
      'BIR Form 2307 certificates for any creditable percentage tax withheld by government buyers',
      'Summary Alphalist of Withholding Taxes (SAWT) if claiming Form 2307 credits',
    ],
    scenario:
      'Marco Reyes, sole proprietor of Reyes Print & Copy Shop (TIN 312-445-678-00000, RDO 040 Cubao), is non-VAT registered and uses graduated income tax rates (he did not elect the 8% option). In Q1 2026 (January–March), his gross sales per non-VAT invoices were ₱450,000 (₱140,000 in January, ₱150,000 in February, and ₱160,000 in March). A government office bought ₱50,000 of printing services, withheld 3% percentage tax (₱1,500), and gave him Form 2307.',
    parts: [
      {
        title: 'Part I – Background Information',
        lines: [
          { label: 'Calendar / Fiscal Year', value: 'Calendar, Year Ended 12/2026' },
          { label: 'Quarter', value: '1st Quarter (January–March)' },
          { label: 'Taxpayer Identification Number (TIN)', value: '312-445-678-00000' },
          { label: 'RDO Code', value: '040' },
          { label: "Taxpayer's Name", value: 'Reyes, Marco (Reyes Print & Copy Shop)' },
          { label: 'Tax Rate Option', value: 'Graduated Income Tax Rate (not 8%)' },
        ],
      },
      {
        title: 'Schedule 1 – Computation of Tax (Page 2)',
        lines: [
          {
            label: 'Alphanumeric Tax Code (ATC)',
            value: 'PT 010 – Persons exempt from VAT under Sec. 116',
          },
          {
            label: 'Taxable Amount (Gross Sales for the Quarter)',
            amount: 450000,
            how: '140,000 + 150,000 + 160,000 = 450,000',
          },
          { label: 'Tax Rate', value: '3%' },
          {
            label: 'Tax Due',
            amount: 13500,
            how: '450,000 × 3% = 13,500',
          },
          { item: '7', label: 'Total Tax Due', amount: 13500 },
        ],
      },
      {
        title: 'Part II – Total Tax Payable (Page 1)',
        lines: [
          {
            item: '14',
            label: 'Total Tax Due (From Schedule 1 Item 7)',
            amount: 13500,
          },
          {
            label: 'Less: Creditable Percentage Tax Withheld per BIR Form No. 2307',
            amount: 1500,
            how: '50,000 government sales × 3% = 1,500',
          },
          { item: '19', label: 'Total Tax Credits/Payments', amount: 1500 },
          {
            label: 'Tax Payable / (Overpayment)',
            amount: 12000,
            how: '13,500 − 1,500 = 12,000',
          },
          { label: 'Add: Total Penalties', amount: 0, how: 'Filed and paid on time' },
          {
            label: 'Total Amount Payable',
            amount: 12000,
            how: '12,000 + 0 = 12,000',
          },
        ],
      },
    ],
    result: 'Pays ₱12,000 via eBIRForms/ePay on or before April 25, 2026 and submits SAWT for the ₱1,500 Form 2307 credit.',
    mistakes: [
      'Still using the expired 1% CREATE pandemic rate, which reverted to 3% on July 1, 2023.',
      'Filing Form 2551Q even after electing the 8% flat income tax rate on Q1 Form 1701Q (8% replaces both graduated income tax and Sec. 116 percentage tax).',
      'Deducting business expenses from gross sales before multiplying by 3%—percentage tax is on gross sales, not net income.',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'NIRC Secs. 116-125 & 128(A) (TRAIN/EOPT); RR 3-2024; RR 4-2024',
  },

  {
    form: '2307',
    summary:
      'Form 2307 is the Certificate of Creditable Tax Withheld at Source. The payor (withholding agent) prepares and gives it to the supplier or payee as proof that expanded withholding tax (EWT), creditable VAT, or creditable percentage tax was deducted. For EWT, the payor must issue it within 20 days after the end of the quarter (or upon request); the payee uses it to claim tax credits on their ITR, 2550Q, or 2551Q.',
    prepare: [
      'Payee details: registered name, TIN with branch code, and registered address with ZIP code',
      'Payor details: registered name, TIN with branch code, and registered address with ZIP code',
      'Invoices and disbursement vouchers showing monthly VAT-exclusive income payments to the payee',
      'Payee sworn declaration of gross receipts (for individual professionals to confirm 5% vs. 10% EWT)',
      'Correct Alphanumeric Tax Code (ATC) for each income payment type',
    ],
    scenario:
      'Solis Hardware & Supplies Corp. (TIN 214-356-789-00000, Pasig City, ZIP 1600) hired Atty. Carla Mendoza (TIN 418-229-510-00000, Makati City, ZIP 1200) for legal services in Q2 2026 (April 1 to June 30, 2026). Atty. Mendoza submitted a sworn declaration that her 2026 gross receipts will not exceed ₱3,000,000, so 5% EWT applies (ATC WI010). Solis Hardware paid her ₱40,000 in April, ₱50,000 in May, and ₱30,000 in June (all VAT-exclusive).',
    parts: [
      {
        title: 'Header – Period Covered',
        lines: [
          { item: '1', label: 'For the Period From', value: '04/01/2026' },
          { item: '1', label: 'For the Period To', value: '06/30/2026' },
        ],
      },
      {
        title: 'Part I – Payee Information',
        lines: [
          { item: '2', label: 'Taxpayer Identification Number (TIN)', value: '418-229-510-00000' },
          { item: '3', label: "Payee's Name", value: 'Mendoza, Carla R.' },
          { item: '4', label: 'Registered Address', value: 'Unit 804 Ayala Tower, Makati City' },
          { item: '4A', label: 'ZIP Code', value: '1200' },
        ],
      },
      {
        title: 'Part II – Payor Information',
        lines: [
          { item: '6', label: 'Taxpayer Identification Number (TIN)', value: '214-356-789-00000' },
          { item: '7', label: "Payor's Name", value: 'Solis Hardware & Supplies Corp.' },
          { item: '8', label: 'Registered Address', value: '120 Shaw Blvd., Pasig City' },
          { item: '8A', label: 'ZIP Code', value: '1600' },
        ],
      },
      {
        title: 'Part III – Details of Monthly Income Payments and Taxes Withheld',
        lines: [
          {
            label: 'Income Payments Subject to Expanded Withholding Tax',
            value: 'Professional / Talent Fees (Individual ≤ ₱3M gross receipts)',
          },
          { label: 'ATC', value: 'WI010' },
          { label: 'Amount of Income Payment – 1st Month of the Quarter (April)', amount: 40000 },
          { label: 'Amount of Income Payment – 2nd Month of the Quarter (May)', amount: 50000 },
          { label: 'Amount of Income Payment – 3rd Month of the Quarter (June)', amount: 30000 },
          {
            label: 'Total Income Payments for the Quarter',
            amount: 120000,
            how: '40,000 + 50,000 + 30,000 = 120,000',
          },
          {
            label: 'Tax Withheld for the Quarter',
            amount: 6000,
            how: '120,000 × 5% = 6,000',
          },
        ],
      },
    ],
    result: 'Solis Hardware signs and issues this Form 2307 (₱6,000 tax withheld) to Atty. Mendoza on or before July 20, 2026.',
    mistakes: [
      'Computing EWT on the VAT-inclusive invoice amount instead of the VAT-exclusive income payment.',
      'Using the wrong ATC or rate (e.g., applying 5% without a payee sworn declaration, when 10% is required by default).',
      'Leaving the payor signature blank—unsigned certificates can be disallowed as tax credits during a BIR audit.',
      'Claiming the same Form 2307 twice across quarterly and annual returns.',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'NIRC Sec. 58(B); RR 2-98 Sec. 2.58(B) (RR 11-2018); RR 6-2026',
  },

  {
    form: '0619-E',
    summary:
      'Form 0619-E is the monthly remittance form for Expanded Withholding Tax (EWT). Withholding agents file it only for the 1st and 2nd months of each quarter (never the 3rd month, which is remitted on quarterly Form 1601-EQ). Non-eFPS filers must file and pay by the 10th day of the following month; eFPS filers follow staggered industry dates (11th to 15th) and e-pay by the 15th.',
    prepare: [
      'Disbursement summary of all expenses subject to EWT for the month (rent, professional fees, contractors, supplier purchases)',
      'Withholding tax schedule showing VAT-exclusive bases, EWT rates, and total EWT withheld for the month',
      'BIR Form 2303 (COR) to confirm EWT registration (tax type WE)',
    ],
    scenario:
      'Solis Hardware & Supplies Corp. (TIN 214-356-789-00000, RDO 043 Pasig, non-eFPS filer via eBIRForms) is remitting its EWT for April 2026 (1st month of Q2). During April, it paid VAT-exclusive amounts of ₱100,000 office rent to a corporate lessor (5% = ₱5,000), ₱40,000 legal fees to Atty. Carla Mendoza (5% = ₱2,000), and ₱60,000 repair services to a corporate contractor (2% = ₱1,200).',
    parts: [
      {
        title: 'Part I – Background Information',
        lines: [
          { label: 'For the Month (MM/YYYY)', value: '04/2026' },
          { label: 'Due Date (MM/DD/YYYY)', value: '05/10/2026' },
          { label: 'Amended Form?', value: 'No' },
          { label: 'Any Taxes Withheld?', value: 'Yes' },
          { label: 'ATC / Tax Type Code', value: 'MC200 / WE' },
          { label: 'Taxpayer Identification Number (TIN)', value: '214-356-789-00000' },
          { label: 'RDO Code', value: '043' },
          { label: "Withholding Agent's Name", value: 'Solis Hardware & Supplies Corp.' },
          { label: 'Category of Withholding Agent', value: 'Private' },
        ],
      },
      {
        title: 'Part II – Tax Remittance',
        lines: [
          {
            item: '14',
            label: 'Amount of Remittance',
            amount: 8200,
            how: '(100,000 × 5%) + (40,000 × 5%) + (60,000 × 2%) = 5,000 + 2,000 + 1,200 = 8,200',
          },
          {
            item: '15',
            label: 'Less: Amount Remitted from Previously Filed Form',
            amount: 0,
            how: 'Original filing, not an amended form',
          },
          {
            item: '16',
            label: 'Net Amount of Remittance',
            amount: 8200,
            how: '8,200 − 0 = 8,200',
          },
          { item: '17D', label: 'Add: Total Penalties', amount: 0, how: 'Filed and paid on time' },
          {
            item: '18',
            label: 'Total Amount of Remittance',
            amount: 8200,
            how: '8,200 + 0 = 8,200',
          },
        ],
      },
    ],
    result: 'Remits ₱8,200 via eBIRForms/ePay on or before May 10, 2026 and credits this payment on Q2 Form 1601-EQ.',
    mistakes: [
      'Filing Form 0619-E for the 3rd month of a quarter (March, June, September, December)—the 3rd month is remitted through Form 1601-EQ instead.',
      'Skipping Form 0619-E when no EWT was withheld for the month; if EWT is on your COR, file a zero return ("Any Taxes Withheld? No").',
      'Losing the payment confirmation—you need the exact 1st- and 2nd-month remittance amounts when filling out Form 1601-EQ.',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'NIRC Sec. 58(A) (TRAIN); RR 11-2018; RR 26-2002',
  },

  {
    form: '1601-EQ',
    summary:
      'Form 1601-EQ is the quarterly remittance return for Expanded Withholding Tax (EWT). Every withholding agent required to deduct EWT must file it on or before the last day of the month after each quarter (April 30, July 31, October 31, and January 31), with no eFPS staggering. It totals all three months of the quarter by ATC, deducts the two monthly 0619-E remittances, and requires a validated Quarterly Alphalist of Payees (QAP) emailed via eSubmission.',
    prepare: [
      'Full-quarter EWT schedule grouped by Alphanumeric Tax Code (ATC)',
      'Filed Form 0619-E returns and payment proofs for the 1st and 2nd months of the quarter',
      'Validated QAP DAT file generated using the BIR Alphalist Data Entry and Validation Module',
    ],
    scenario:
      'Continuing Solis Hardware & Supplies Corp. (TIN 214-356-789-00000, RDO 043 Pasig) for Q2 2026 (April–June): total Q2 VAT-exclusive payments were ₱300,000 corporate office rent (₱100,000/month, WC100 at 5%), ₱120,000 legal fees to Atty. Carla Mendoza (Apr ₱40,000, May ₱50,000, Jun ₱30,000, WI010 at 5%), and ₱190,000 to a corporate contractor (Apr ₱60,000, May ₱80,000, Jun ₱50,000, WC120 at 2%). It already remitted ₱8,200 via April 0619-E and ₱9,100 via May 0619-E.',
    parts: [
      {
        title: 'Part I – Background Information',
        lines: [
          { label: 'Year', value: '2026' },
          { label: 'Quarter', value: '2nd Quarter (April–June)' },
          { label: 'Taxpayer Identification Number (TIN)', value: '214-356-789-00000' },
          { label: 'RDO Code', value: '043' },
          { label: "Withholding Agent's Name", value: 'Solis Hardware & Supplies Corp.' },
          { label: 'Category of Withholding Agent', value: 'Private' },
        ],
      },
      {
        title: 'Part II – Computation of Tax',
        lines: [
          {
            item: '13',
            label: 'ATC WC100 – Rentals (Corporate, 5% of ₱300,000)',
            amount: 15000,
            how: '300,000 × 5% = 15,000',
          },
          {
            item: '14',
            label: 'ATC WI010 – Professional Fees (Individual ≤ ₱3M, 5% of ₱120,000)',
            amount: 6000,
            how: '120,000 × 5% = 6,000',
          },
          {
            item: '15',
            label: 'ATC WC120 – Prime Contractors (Corporate, 2% of ₱190,000)',
            amount: 3800,
            how: '190,000 × 2% = 3,800',
          },
          {
            item: '19',
            label: 'Total Taxes Withheld for the Quarter',
            amount: 24800,
            how: '15,000 + 6,000 + 3,800 = 24,800',
          },
          {
            item: '20',
            label: 'Less: Remittances Made – 1st Month of the Quarter (April 0619-E)',
            amount: 8200,
            how: '5,000 + 2,000 + 1,200 = 8,200',
          },
          {
            item: '21',
            label: 'Less: Remittances Made – 2nd Month of the Quarter (May 0619-E)',
            amount: 9100,
            how: '(100,000 × 5%) + (50,000 × 5%) + (80,000 × 2%) = 5,000 + 2,500 + 1,600 = 9,100',
          },
          { item: '22', label: 'Less: Tax Remitted in Return Previously Filed', amount: 0 },
          { item: '23', label: 'Less: Over-remittance from Previous Quarter', amount: 0 },
          {
            item: '24',
            label: 'Total Remittances Made',
            amount: 17300,
            how: '8,200 + 9,100 = 17,300',
          },
          {
            item: '25',
            label: 'Tax Still Due / (Over-remittance)',
            amount: 7500,
            how: '24,800 − 17,300 = 7,500 (equals June EWT: 5,000 + 1,500 + 1,000)',
          },
          { item: '29', label: 'Add: Total Penalties', amount: 0, how: 'Filed and paid on time' },
          {
            item: '30',
            label: 'TOTAL AMOUNT STILL DUE',
            amount: 7500,
            how: '7,500 + 0 = 7,500',
          },
        ],
      },
    ],
    result:
      'Pays ₱7,500 via eBIRForms/ePay and emails the validated Q2 QAP DAT file to esubmission@bir.gov.ph on or before July 31, 2026.',
    mistakes: [
      'Entering only the 3rd month’s EWT in Items 13–18 instead of the full 3-month quarterly totals.',
      'Forgetting to submit the validated QAP DAT file via eSubmission—Form 1601-EQ is incomplete without it.',
      'Mismatching the QAP total against Item 19 ("Total Taxes Withheld for the Quarter") or the Form 2307s issued to payees.',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'NIRC Sec. 58(A) (TRAIN); RR 11-2018; RR 4-2024',
  },

  {
    form: '1601-C',
    summary:
      'Form 1601-C is the monthly remittance return for income taxes withheld on employee compensation. Every employer must file it monthly—even if all employees are minimum wage earners or have zero tax withheld. For non-eFPS filers, it is due on the 10th day of the following month (January 15 for December); eFPS filers follow staggered dates (11th to 15th) and e-pay by the 15th (January 20 for December).',
    prepare: [
      'Monthly payroll register showing basic pay, overtime, de minimis benefits, 13th-month/bonuses, and employee SSS/PhilHealth/Pag-IBIG shares',
      'List of Minimum Wage Earners (MWEs) and non-MWEs earning ₱250,000 or less per year',
      '2023+ BIR withholding tax table (annualised graduated rates) for computing each employee’s monthly tax',
    ],
    scenario:
      'Bayanihan Tech Solutions Inc. (TIN 510-234-890-00000, RDO 047 East Makati, non-eFPS) has three employees in March 2026: (1) Liza Dizon, an MWE with ₱16,000 statutory minimum wage, ₱1,500 OT, and ₱2,000 de minimis rice subsidy (gross ₱19,500; exempt); (2) Paolo Santos, junior staff with ₱22,000 basic pay, ₱2,000 rice subsidy, and ₱2,000 employee SSS/PhilHealth/Pag-IBIG (taxable ₱20,000/month or ₱240,000/year ≤ ₱250,000, so ₱0 tax); and (3) Elena Cruz, operations manager with ₱82,500 basic pay, ₱2,000 rice subsidy, and ₱2,500 employee mandatory contributions (taxable ₱80,000/month; annualised ₱960,000).',
    parts: [
      {
        title: 'Part I – Background Information',
        lines: [
          { label: 'For the Month (MM/YYYY)', value: '03/2026' },
          { label: 'Amended Return?', value: 'No' },
          { label: 'Any Taxes Withheld?', value: 'Yes' },
          { label: 'Taxpayer Identification Number (TIN)', value: '510-234-890-00000' },
          { label: 'RDO Code', value: '047' },
          { label: "Withholding Agent's Name", value: 'Bayanihan Tech Solutions Inc.' },
          { label: 'Category of Withholding Agent', value: 'Private' },
        ],
      },
      {
        title: 'Part II – Computation of Tax',
        lines: [
          {
            item: '14',
            label: 'Total Amount of Compensation',
            amount: 128000,
            how: '19,500 (Liza) + 24,000 (Paolo) + 84,500 (Elena) = 128,000',
          },
          {
            item: '15',
            label: 'Less: Statutory Minimum Wage for Minimum Wage Earners (MWEs)',
            amount: 16000,
            how: "Liza Dizon's statutory minimum wage",
          },
          {
            item: '16',
            label: 'Less: Holiday Pay, Overtime Pay, Night Shift Differential & Hazard Pay (MWEs)',
            amount: 1500,
            how: "Liza Dizon's MWE overtime pay",
          },
          {
            item: '17',
            label: 'Less: 13th Month Pay and Other Benefits (up to ₱90,000)',
            amount: 0,
            how: 'Paid in December',
          },
          {
            item: '18',
            label: 'Less: De Minimis Benefits',
            amount: 6000,
            how: '2,000 rice subsidy × 3 employees = 6,000',
          },
          {
            item: '19',
            label: "Less: SSS, GSIS, PHIC, HDMF Mandatory Contributions & Union Dues (Employee's share)",
            amount: 4500,
            how: '2,000 (Paolo) + 2,500 (Elena) = 4,500 (MWE pay is already fully excluded on Item 15)',
          },
          {
            item: '21',
            label: 'Total Non-Taxable Compensation',
            amount: 28000,
            how: '16,000 + 1,500 + 0 + 6,000 + 4,500 = 28,000',
          },
          {
            item: '22',
            label: 'Total Taxable Compensation',
            amount: 100000,
            how: '128,000 − 28,000 = 100,000',
          },
          {
            item: '23',
            label: 'Less: Taxable Compensation Not Subject to Withholding Tax (≤ ₱250,000/year)',
            amount: 20000,
            how: "Paolo Santos's ₱20,000 taxable pay (₱240,000/year ≤ ₱250,000 threshold)",
          },
          {
            item: '24',
            label: 'Net Taxable Compensation',
            amount: 80000,
            how: '100,000 − 20,000 = 80,000 (Elena Cruz)',
          },
          {
            item: '25',
            label: 'Total Taxes Withheld',
            amount: 11875,
            how: 'Annualised 960,000: 102,500 + (960,000 − 800,000) × 25% = 142,500 ÷ 12 = 11,875',
          },
          { item: '26', label: 'Add/(Less): Adjustment of Taxes Withheld from Previous Month/s', amount: 0 },
          { item: '27', label: 'Tax Required to be Withheld for Remittance', amount: 11875 },
          { item: '30', label: 'Less: Total Tax Remittances Made', amount: 0 },
          { item: '31', label: 'Tax Still Due / (Overremittance)', amount: 11875 },
          { item: '32D', label: 'Add: Total Penalties', amount: 0, how: 'Filed and paid on time' },
          { item: '33', label: 'Total Amount Still Due', amount: 11875, how: '11,875 + 0 = 11,875' },
        ],
      },
    ],
    result: 'Pays ₱11,875 via eBIRForms/ePay on or before April 10, 2026.',
    mistakes: [
      'Including the employer share of SSS, PhilHealth, and Pag-IBIG in Item 19—only the employee share is deductible.',
      'Forgetting to file a zero Form 1601-C when all staff are minimum wage earners or below the ₱250,000 annual threshold.',
      'Double-deducting an MWE’s mandatory contributions on Item 19 after already excluding their full statutory minimum wage on Item 15.',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'RR 2-98 Sec. 2.81 (RR 11-2018); RR 26-2002; RMC 2-2003',
  },

  {
    form: '2316',
    summary:
      'Form 2316 is the Certificate of Compensation Payment / Tax Withheld. Every employer must issue it to each employee on or before January 31 of the following year (or on the last wage payment if separated early). For an employee with only one employer during the year and the exact tax withheld, the signed Form 2316 serves as their income tax return (substituted filing), and the employer submits the signed BIR copy via eAFS or RDO by February 28.',
    prepare: [
      'Annual payroll summary for the employee covering January to December (or employment period)',
      'Employee TIN, registered address, date of birth, and statutory contribution totals',
      '2023+ annual graduated income tax table to verify that annual tax due equals total tax withheld',
      'Prior employer Form 2316, if the employee transferred during the calendar year',
    ],
    scenario:
      'Bayanihan Tech Solutions Inc. (TIN 510-234-890-00000) issues 2026 Form 2316 to Operations Manager Elena Cruz (TIN 612-889-341-00000), who worked solely for the company all year (01/01/2026 to 12/31/2026). For 2026, she earned ₱990,000 basic salary (12 × ₱82,500), ₱82,500 13th-month pay (exempt, within ₱90,000 cap), and ₱24,000 de minimis rice subsidy (12 × ₱2,000). Her employee SSS/PhilHealth/Pag-IBIG contributions totaled ₱30,000 (12 × ₱2,500), and ₱142,500 tax was withheld (12 × ₱11,875).',
    parts: [
      {
        title: 'Part I & II – Employee and Employer Information',
        lines: [
          { label: 'For the Year', value: '2026 (01/01/2026 to 12/31/2026)' },
          { label: 'Employee TIN & Name', value: '612-889-341-00000 – Cruz, Elena M.' },
          { label: 'Present Employer TIN & Name', value: '510-234-890-00000 – Bayanihan Tech Solutions Inc.' },
        ],
      },
      {
        title: 'Part IV-B – Details of Compensation Income (Present Employer)',
        lines: [
          {
            item: '34',
            label: 'Non-Taxable: 13th Month Pay and Other Benefits (≤ ₱90,000)',
            amount: 82500,
            how: '1 month basic pay; fully exempt since 82,500 ≤ 90,000',
          },
          {
            item: '35',
            label: 'Non-Taxable: De Minimis Benefits',
            amount: 24000,
            how: '2,000 rice subsidy × 12 months = 24,000',
          },
          {
            item: '36',
            label: 'Non-Taxable: SSS, GSIS, PHIC & Pag-IBIG Contributions (Employee share)',
            amount: 30000,
            how: '2,500 × 12 months = 30,000',
          },
          {
            item: '38',
            label: 'Total Non-Taxable/Exempt Compensation Income',
            amount: 136500,
            how: '82,500 + 24,000 + 30,000 = 136,500',
          },
          {
            item: '39',
            label: 'Taxable Regular: Basic Salary (net of employee mandatory contributions)',
            amount: 960000,
            how: '990,000 − 30,000 = 960,000',
          },
        ],
      },
      {
        title: 'Part IV-A – Summary',
        lines: [
          {
            label: 'Gross Compensation Income from Present Employer',
            amount: 1096500,
            how: '990,000 basic + 82,500 13th month + 24,000 rice subsidy = 1,096,500 (also 136,500 + 960,000)',
          },
          {
            label: 'Less: Total Non-Taxable/Exempt Compensation Income (from Item 38)',
            amount: 136500,
          },
          {
            label: 'Taxable Compensation Income from Present Employer',
            amount: 960000,
            how: '1,096,500 − 136,500 = 960,000',
          },
          { label: 'Add: Taxable Compensation Income from Previous Employer', amount: 0 },
          { label: 'Gross Taxable Compensation Income', amount: 960000 },
          {
            label: 'Tax Due (2023+ Graduated Table)',
            amount: 142500,
            how: '102,500 + (960,000 − 800,000) × 25% = 102,500 + 40,000 = 142,500',
          },
          {
            label: 'Amount of Taxes Withheld – Present Employer',
            amount: 142500,
            how: '11,875 × 12 months = 142,500',
          },
          {
            label: 'Total Amount of Taxes Withheld as Adjusted',
            amount: 142500,
            how: 'Matches Tax Due (142,500 = 142,500); qualifies for substituted filing',
          },
        ],
      },
    ],
    result:
      'Employer gives signed Form 2316 (₱142,500 tax due and withheld) to Elena Cruz by January 31, 2027 and uploads the countersigned BIR copy via eAFS by February 28, 2027.',
    mistakes: [
      'Treating an employee with two employers in the same year as qualified for substituted filing—they must file Form 1700 instead.',
      'Failing to have both the employer and employee sign the certificate (pandemic no-signature relief no longer applies).',
      'Taxing the entire 13th-month pay and bonuses instead of excluding the first ₱90,000.',
    ],
    version: 'September 2021 (ENCS)',
    basis: 'NIRC Secs. 51-A & 83(A); RR 11-2018; RMC 29-2024',
  },

  {
    form: '1604-C',
    summary:
      'Form 1604-C is the annual information return of income taxes withheld on compensation. Every employer required to withhold compensation tax must file it on or before January 31 of the following calendar year, with no tax payment attached. It summarizes all 12 monthly Form 1601-C remittances and must be paired with a validated Alphalist of Employees DAT file emailed to esubmission@bir.gov.ph.',
    prepare: [
      'All 12 filed monthly Form 1601-C returns with payment dates, bank/ePay codes, and reference numbers',
      'All employee Form 2316 certificates prepared for the calendar year',
      'Validated Alphalist of Employees DAT file (Schedule 1 for regular employees, Schedule 2 for MWEs) from the BIR Alphalist Module',
    ],
    scenario:
      'Bayanihan Tech Solutions Inc. (TIN 510-234-890-00000, RDO 047 East Makati) files its 2026 Form 1604-C. Its three employees stayed all year with steady payroll, so all 12 monthly Form 1601-C returns remitted ₱11,875 each (₱142,500 total) on time with zero adjustments or penalties. Its Alphalist reports two regular employees in Schedule 1 (Elena Cruz with ₱142,500 tax withheld; Paolo Santos with ₱0) and one MWE in Schedule 2 (Liza Dizon with ₱0).',
    parts: [
      {
        title: 'Part I – Background Information',
        lines: [
          { label: 'For the Year', value: '2026' },
          { label: 'Amended Return?', value: 'No' },
          { label: 'Taxpayer Identification Number (TIN)', value: '510-234-890-00000' },
          { label: 'RDO Code', value: '047' },
          { label: "Withholding Agent's Name", value: 'Bayanihan Tech Solutions Inc.' },
          { label: 'Category of Withholding Agent', value: 'Private' },
        ],
      },
      {
        title: 'Part II – Summary of Remittances per BIR Form No. 1601-C',
        lines: [
          {
            label: 'January 2026 (Remitted 02/10/2026)',
            amount: 11875,
            how: 'Per Jan 2026 Form 1601-C',
          },
          {
            label: 'February to November 2026 (10 monthly rows, remitted on each 10th)',
            amount: 118750,
            how: '11,875 × 10 months = 118,750',
          },
          {
            label: 'December 2026 (Remitted 01/15/2027)',
            amount: 11875,
            how: 'Per Dec 2026 Form 1601-C (non-eFPS Dec deadline is Jan 15)',
          },
          {
            label: 'Total Taxes Withheld (Jan–Dec)',
            amount: 142500,
            how: '11,875 × 12 months = 142,500',
          },
          { label: 'Total Adjustments & Penalties', amount: 0 },
          {
            label: 'Total Amount Remitted',
            amount: 142500,
            how: '142,500 + 0 = 142,500',
          },
        ],
      },
      {
        title: 'Part III – Alphabetical List of Employees (eSubmission DAT Attachment)',
        lines: [
          {
            label: 'Schedule 1 – Regular Employees (2 employees: Elena Cruz & Paolo Santos)',
            amount: 142500,
            how: '142,500 (Elena) + 0 (Paolo) = 142,500 total tax withheld',
          },
          {
            label: 'Schedule 2 – Minimum Wage Earners (1 employee: Liza Dizon)',
            amount: 0,
            how: 'Exempt MWE compensation; tax withheld is 0',
          },
          {
            label: 'Reconciled Alphalist Total Tax Withheld',
            amount: 142500,
            how: 'Matches Part II Total Amount Remitted (142,500 = 142,500)',
          },
        ],
      },
    ],
    result:
      'No payment is due; e-file Form 1604-C (₱142,500 reconciled remittances) and email the validated Alphalist DAT file to esubmission@bir.gov.ph on or before January 31, 2027.',
    mistakes: [
      'Submitting Form 1604-C without emailing the validated Alphalist DAT file to esubmission@bir.gov.ph—paper alphalists are rejected.',
      'Leaving unreconciled gaps between Part II total remittances and the sum of taxes withheld in the Alphalist and Form 2316s.',
      'Confusing the January 31 deadline of Form 1604-C with the March 1 deadline of Form 1604-E.',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'NIRC Sec. 83(B); RR 2-98 Sec. 2.83.2 (RR 11-2018); RR 1-2014',
  },

  {
    form: '1606',
    summary:
      'Form 1606 is the creditable withholding tax (CWT) remittance return for sales or transfers of real property classified as an ordinary asset (such as developer inventory or property used in business). The buyer (as withholding agent) files one return per property and pays on or before the 10th day of the month following deed notarization, with no eFPS staggering. The CWT rate is 1.5%, 3%, or 5% if the seller is habitually engaged in real estate (based on selling price), or 6% if not.',
    prepare: [
      'Notarized Deed of Absolute Sale (or Contract to Sell, for installment sales)',
      'Transfer Certificate of Title (TCT/CCT) and latest Tax Declaration for land and improvements',
      'BIR Zonal Value lookup for the property location',
      'Seller proof of DHSUD/HLURB registration (if claiming habitually-engaged 1.5%/3%/5% rates)',
      'ONETT Computation Sheet (OCS) processed via eONETT or the property RDO',
    ],
    scenario:
      'Verde Homes Development Corp. (TIN 715-602-334-00000), a DHSUD-registered developer habitually engaged in real estate, sold a house-and-lot inventory unit (ordinary asset) in Biñan, Laguna to buyer Dante Villanueva (TIN 822-419-505-00000, RDO 057). The Deed of Absolute Sale was notarized on May 18, 2026 for a gross selling price of ₱3,200,000. The BIR zonal value is ₱3,500,000 and the Tax Declaration FMV is ₱2,900,000.',
    parts: [
      {
        title: 'Part I – Background Information',
        lines: [
          { label: 'Date of Transaction (Notarization)', value: '05/18/2026' },
          { label: 'RDO Code (Property Location)', value: '057' },
          { label: 'ATC', value: 'WC155 (Corporate seller habitually engaged, > ₱2M, 5%)' },
          { label: 'Buyer / Withholding Agent TIN & Name', value: '822-419-505-00000 – Villanueva, Dante' },
          { label: 'Seller / Transferor TIN & Name', value: '715-602-334-00000 – Verde Homes Development Corp.' },
          { label: 'Classification of Property', value: 'Residential (Ordinary Asset – Inventory)' },
        ],
      },
      {
        title: 'Schedule of Property Valuation (Tax Base Comparison)',
        lines: [
          { label: 'Gross Selling Price (GSP)', amount: 3200000 },
          { label: 'BIR Zonal Value (Land + Improvement)', amount: 3500000 },
          { label: 'FMV per Tax Declaration (Assessor)', amount: 2900000 },
          {
            label: 'Highest Value (Taxable Base)',
            amount: 3500000,
            how: 'Highest of 3,200,000 (GSP), 3,500,000 (Zonal), and 2,900,000 (Tax Dec) = 3,500,000',
          },
        ],
      },
      {
        title: 'Part II – Computation of Tax',
        lines: [
          { item: '30', label: 'Taxable Base', amount: 3500000 },
          {
            item: '31',
            label: 'Tax Rate',
            value: '5% (Seller habitually engaged in real estate; price over ₱2,000,000)',
          },
          {
            item: '32',
            label: 'Withholding Tax Due',
            amount: 175000,
            how: '3,500,000 × 5% = 175,000',
          },
          { item: '33', label: 'Less: Tax Paid in Return Previously Filed', amount: 0 },
          { item: '34', label: 'Net Tax Due / (Overremittance)', amount: 175000 },
          { label: 'Add: Total Penalties', amount: 0, how: 'Filed and paid on time' },
          {
            item: '35',
            label: 'Total Amount Payable / Remitted',
            amount: 175000,
            how: '175,000 + 0 = 175,000',
          },
        ],
      },
    ],
    result:
      'Buyer remits ₱175,000 via eBIRForms/ePay on or before June 10, 2026 and secures the eCAR via eONETT (separate Form 2000-OT DST also applies).',
    mistakes: [
      'Filing Form 1706 (CGT) instead of Form 1606 for an ordinary asset—developer inventory and business-use realty are subject to CWT, not 6% CGT.',
      'Using the 5% habitually-engaged rate without DHSUD/HLURB proof; sellers not habitually engaged in real estate are subject to 6% CWT.',
      'Computing CWT on the contract price when the BIR zonal value or Tax Declaration FMV is higher.',
      'Combining multiple properties in one Form 1606—each property transfer requires its own return.',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'RR 2-98 Sec. 2.57.2(J) (RR 11-2018); RMO 12-2025; RMC 75-2026',
  },

  {
    form: '1706',
    summary:
      'Form 1706 is the Capital Gains Tax (CGT) return for sales, exchanges, or dispositions of Philippine real property held as a capital asset (not used in trade or business). The seller (individual, estate, trust, or domestic corporation) files and pays a flat 6% final tax within 30 days after deed notarization. The tax base is the highest of the gross selling price, BIR zonal value, or Fair Market Value per Tax Declaration.',
    prepare: [
      'Notarized Deed of Absolute Sale',
      'Transfer Certificate of Title (TCT/CCT) and latest Tax Declaration',
      'BIR Zonal Value for the property location',
      'TINs of both seller and buyer (register via Form 1904/ORUS if either has none)',
      'ONETT Computation Sheet (OCS) via eONETT or the property RDO',
    ],
    scenario:
      'Rosa Lim (TIN 914-773-208-00000, RDO 038 North Quezon City) sold a vacant residential lot in Quezon City held as a personal investment (capital asset, not her principal residence) to Gabriel Tan (TIN 925-331-412-00000). The Deed of Absolute Sale was notarized on June 8, 2026 for ₱4,000,000. The BIR zonal value is ₱4,500,000 and the Assessor’s FMV per Tax Declaration is ₱3,600,000.',
    parts: [
      {
        title: 'Part I – Background Information',
        lines: [
          { label: 'Date of Transaction (Notarization)', value: '06/08/2026' },
          { label: 'RDO Code (Property Location)', value: '038' },
          { label: 'Seller / Transferor TIN & Name', value: '914-773-208-00000 – Lim, Rosa' },
          { label: 'Buyer / Transferee TIN & Name', value: '925-331-412-00000 – Tan, Gabriel' },
          { label: 'Classification of Property', value: 'Residential Vacant Lot (Capital Asset)' },
          { label: 'Is the Property a Principal Residence?', value: 'No' },
        ],
      },
      {
        title: 'Part IV – Determination of Taxable Base',
        lines: [
          { label: 'Gross Selling Price (GSP)', amount: 4000000 },
          { label: 'BIR Zonal Value', amount: 4500000 },
          { label: 'Fair Market Value per Tax Declaration', amount: 3600000 },
          {
            label: 'Taxable Base (Whichever is Highest)',
            amount: 4500000,
            how: 'Highest of 4,000,000 (GSP), 4,500,000 (Zonal), and 3,600,000 (Tax Dec) = 4,500,000',
          },
        ],
      },
      {
        title: 'Part II – Computation of Tax',
        lines: [
          { item: '12', label: 'Taxable Base', amount: 4500000 },
          { item: '13', label: 'Applicable Tax Rate', value: '6%' },
          {
            item: '14',
            label: 'Tax Due',
            amount: 270000,
            how: '4,500,000 × 6% = 270,000',
          },
          { item: '15', label: 'Less: Tax Paid in Return Previously Filed', amount: 0 },
          { item: '16', label: 'Net Tax Due / (Overpayment)', amount: 270000 },
          { label: 'Add: Total Penalties', amount: 0, how: 'Filed and paid within 30 days' },
          {
            item: '17',
            label: 'Total Tax Payable',
            amount: 270000,
            how: '270,000 + 0 = 270,000',
          },
        ],
      },
    ],
    result:
      'Seller pays ₱270,000 via eBIRForms/ePay on or before July 8, 2026 (within 30 days of notarization) and processes the eCAR via eONETT.',
    mistakes: [
      'Subtracting the original purchase cost from the selling price—real property CGT is 6% of gross value (highest of GSP, zonal, or FMV), not net gain.',
      'Missing the 30-day deadline from deed notarization (which is different from the 5th-of-next-month deadline for DST Form 2000-OT).',
      'Claiming the principal residence exemption without filing a 30-day BIR notice, placing the 6% tax in escrow, and reinvesting within 18 months.',
    ],
    version: 'January 2018 (ENCS)',
    basis: 'NIRC Secs. 24(D)(1), 27(D)(5) & 51(C)(2)(b); RMO 12-2025; RMC 75-2026',
  },
];
