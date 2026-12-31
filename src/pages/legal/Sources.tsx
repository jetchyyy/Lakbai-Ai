import React from 'react';
import { Link } from 'react-router-dom';
import { BookMarked, Bot, Flag } from 'lucide-react';
import { LegalPage, Short, type LegalSection } from '../../components/legal/LegalPage';
import { DPO_EMAIL } from '../../lib/auth';

const SOURCES_UPDATED = 'December 29, 2026';
const site = (href: string, label: string) => <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>;

const sections: LegalSection[] = [
  {
    id: 'coverage',
    title: 'How we choose the topics',
    body: (
      <>
        <p>
          The CPALE topics follow the official syllabus, <strong>Board of Accountancy Resolution No. 30, Series of 2022</strong>, which
          covers board exams through 2028. A new syllabus, Resolution No. 20, Series of 2026, starts with the 2029 exams.
        </p>
        <p>
          The NLE (Nursing Licensure Examination) topics follow the <strong>Board of Nursing&rsquo;s Enhanced Tables of Specifications
          (BON Resolution No. 10, Series of 2025)</strong>, used from the November 2025 exam, and the PRC exam program for the five Nursing
          Practice papers.
        </p>
        <p>
          The LET (Licensure Examination for Teachers) topics follow the <strong>Board for Professional Teachers&rsquo; Enhanced Table
          of Specifications (BPT Resolution No. 11, Series of 2025)</strong> for General Education, Professional Education and the
          Secondary majors, with the test lengths, times and the passing rule (a 75% average with no test below 50%) as reported from
          PRC announcements. The PRC website could not be opened while we built this, so these details come from published summaries
          and may be updated.
        </p>
        <p>
          The Civil Engineering (CELE) topics follow the three subjects of the <strong>Board of Civil Engineering</strong>, with the
          item counts, times and weights in PRC&rsquo;s 2026 exam programs and Board Resolution No. 1, Series of 2026. We could not open
          the detailed Table of Specifications, so how the items are spread over the topics is our best estimate.
        </p>
        <p>
          The Electrical Engineering (REELE) and Master Electrician (RMELE) topics, item counts, times and weights follow the tables of
          specifications in Board Resolution No. 40, Series of 2024 of the <strong>Board of Electrical Engineering</strong>, and
          PRC&rsquo;s 2026 exam programs.
        </p>
        <p>
          The Mechanical Engineering (MELE) item counts follow the tables of specifications in Resolution No. 57, Series of 2013 of the{' '}
          <strong>Board of Mechanical Engineering</strong>, the newest we could find; times and weights follow PRC&rsquo;s August 2026 exam
          program. We grouped the board&rsquo;s many small topics into larger ones.
        </p>
        <p>
          The Pharmacist Licensure Exam (PhLE) six-module structure, weights, item counts and passing rule follow{' '}
          <strong>RA 10918 (Philippine Pharmacy Act, Sec. 17)</strong> and the <strong>Board of Pharmacy</strong> Tables of Specifications
          (Resolution No. 10, Series of 2013) as summarized in PRC exam announcements.
        </p>
        <p>
          The Psychometricians (PmLE) subjects, item counts and topic areas follow the <strong>Board of Psychology</strong>&rsquo;s
          {site('https://www.prc.gov.ph/sites/default/files/2023-02%20publishedPSYCHO.pdf', 'Resolution No. 02, Series of 2023')} and its{' '}
          {site('https://www.prc.gov.ph/sites/default/files/2023-02%20published%20Annex%20ABpsycho.pdf', 'Annex B table of specifications')}; exam times follow PRC&rsquo;s{' '}
          {site('https://www.prc.gov.ph/sites/default/files/Revised%20program%20psych%20Sept%202026.pdf', 'September 2026 exam program')}, the exam date its{' '}
          {site('https://www.prc.gov.ph/sites/default/files/2026-2270%20Schedule%20of%20Licensure%20Examinations%20for%20the%20Year%202027.pdf', '2027 schedule')}, and the
          passing rule {site('https://www.prc.gov.ph/sites/default/files/Psychology%20-%20Board%20Law_0.pdf', 'RA 10029, the Philippine Psychology Act of 2009')}. We are not
          affiliated with PRC, and we don&rsquo;t use questions from actual exams or real test items, scoring keys or norm tables.
        </p>
        <p>
          The Criminologist Licensure Exam (CLE) subjects, item counts and topics follow the <strong>Board of Criminology</strong>&rsquo;s
          Resolution No. 02, Series of 2024, as amended by {site('https://www.prc.gov.ph/sites/default/files/2025-06%20published%20Amendments%20To%20Board%20Resolution%20No.%2002%20(S.%202024)%20in%20the%20Subject%20Area%20of%20Criminology.pdf', 'Resolution No. 06, Series of 2025')}. We
          read the 2024 table from a review center&rsquo;s copy and matched its subjects and weights with PRC&rsquo;s{' '}
          {site('https://www.prc.gov.ph/sites/default/files/Crim%20Program%20of%20Exam%20August%202026.pdf', 'August 2026 exam program')}, which also gives the times. The passing rule is in the{' '}
          {site('https://www.prc.gov.ph/sites/default/files/2020-02%20published%20IRR.pdf', 'rules of RA 11131')}. We are not affiliated with PRC, the Board of Criminology or the PNP, and we don&rsquo;t use
          questions from actual exams.
        </p>
        <p>
          The Civil Service Exam subtests, number of items, time limits and passing rating follow the <strong>Civil Service Commission</strong>&rsquo;s
          Examinee&rsquo;s Guide for the pen and paper test (July 2026). The CSC does not publish how many items each subtest has, so that
          split is our estimate, and our questions have four choices while the CSC answer sheet has five. We are not affiliated with the
          CSC, and we don&rsquo;t use questions from actual exams.
        </p>
        <p>
          The NCLEX-RN topics follow the four Client Needs categories of the <strong>NCSBN NCLEX-RN Test Plan</strong>.
        </p>
        <p>
          For CTT, CTB, CB and CAT, we follow what the exam bodies and their training partners have published. Some of them don&rsquo;t
          publish a full syllabus, item count or passing score, so parts of those mock exams are our best estimate.
        </p>
      </>
    ),
  },
  {
    id: 'sources',
    title: 'Where the facts come from',
    body: (
      <>
        <p>These are the laws, standards and rules our content is based on.</p>
        <ul>
          <li><strong>FAR and AFAR:</strong> Philippine Financial Reporting Standards (PFRS and PAS), which follow the {site('https://www.ifrs.org', 'IFRS Standards')}; the Government Accounting Manual and circulars of the {site('https://www.coa.gov.ph', 'Commission on Audit')}; and US guidance (ASC 958) for not-for-profit topics.</li>
          <li><strong>Auditing:</strong> Philippine Standards on Auditing, the quality management standards (PSQM), the Code of Ethics, and RA 9298, the Accountancy Act.</li>
          <li><strong>Taxation:</strong> the National Internal Revenue Code and its amendments, such as TRAIN, CREATE, the Ease of Paying Taxes Act, CREATE MORE and CMEPA; the Local Government Code; and regulations and circulars from the {site('https://www.bir.gov.ph', 'Bureau of Internal Revenue')}.</li>
          <li><strong>RFBT:</strong> the Civil Code, the Revised Corporation Code and other business laws, read on {site('https://lawphil.net', 'Lawphil')}, the {site('https://www.officialgazette.gov.ph', 'Official Gazette')} and the {site('https://elibrary.judiciary.gov.ph', 'Supreme Court E-Library')}; plus rules from agencies such as the SEC, BSP, PDIC, AMLC and DOLE.</li>
          <li><strong>Management Services:</strong> standard cost accounting, finance and economics methods taught in accountancy programs.</li>
          <li><strong>CTT, CTB, CB and CAT:</strong> the Tax Code, BIR rules and bookkeeping standards, with exam details from PACTT, NIT, NIAT and ICB Philippines.</li>
          <li><strong>Nursing (NLE):</strong> RA 9173 (the Philippine Nursing Act); programs and issuances of the {site('https://doh.gov.ph', 'Department of Health')}, such as the immunization program, IMCI and essential newborn care; laws such as the Universal Health Care Act (RA 11223) and the Mental Health Act (RA 11036); {site('https://www.who.int', 'WHO')} guidelines; and standard nursing textbooks for medical-surgical, maternal and child, community health and psychiatric nursing. Where Philippine and foreign guidance differ, we follow the Philippine guidance.</li>
          <li><strong>NCLEX-RN:</strong> the {site('https://www.ncsbn.org', 'NCSBN')} NCLEX-RN Test Plan and US nursing practice standards, such as CDC isolation guidance, The Joint Commission safety goals and RN, LPN and UAP scope of practice.</li>
          <li><strong>Teachers (LET):</strong> RA 7836 (the Philippine Teachers Professionalization Act) and its amendment RA 9293; the Code of Ethics for Professional Teachers; education laws such as RA 9155, RA 10533 (K to 12), RA 10157, RA 10912 and RA 11476; DepEd orders and the K to 12 and MATATAG curricula from the {site('https://www.deped.gov.ph', 'Department of Education')}; CHED policies for teacher education programs from the {site('https://ched.gov.ph', 'Commission on Higher Education')}; TESDA training regulations for TLE and TVTEd; standard references on learning theories and teaching methods; and, for Filipino, the {site('https://kwf.gov.ph', 'Komisyon sa Wikang Filipino')} rules on spelling and grammar. Filipino items are written in Filipino.</li>
          <li><strong>Civil Engineering (CELE):</strong> standard engineering methods taught in civil engineering programs; the concrete and steel design rules of the National Structural Code of the Philippines (NSCP 2015), checked against the American ACI 318-14 and AISC 360 codes it is based on; ASTM test methods; and Philippine laws such as RA 11058 on construction safety. The drawings are our own, and a few pictures were made with AI.</li>
          <li><strong>Electrical Engineering and Master Electrician (REELE, RMELE):</strong> standard methods taught in electrical engineering programs; RA 7920 (the New Electrical Engineering Law), RA 11058, RA 11361 and the DOLE Occupational Safety and Health Standards; the Fire Code rules; and the Philippine Distribution and Grid Codes. <strong>We don&rsquo;t have a copy of the Philippine Electrical Code</strong>: questions on it use only rules that at least two public study or government sources agree on, in our own words. Check the current edition before you rely on a rule at work. The drawings are our own.</li>
          <li><strong>Mechanical Engineering (MELE):</strong> standard methods taught in mechanical engineering programs; steam properties computed with the {site('https://www.iapws.org', 'IAPWS')} equations and refrigerant values from the {site('https://webbook.nist.gov/chemistry/fluid/', 'NIST Chemistry WebBook')}; RA 8495 (the Philippine Mechanical Engineering Act of 1998), the DOLE Occupational Safety and Health Standards, and the National Building Code and Fire Code rules. <strong>We don&rsquo;t have a copy of the Philippine Mechanical Engineering Code</strong>: most code questions use those government rules instead, and a few use public review materials. Check the current code before you rely on a rule at work. The drawings are our own.</li>
          <li><strong>Pharmacy (PhLE):</strong> RA 10918 (the Philippine Pharmacy Act), RA 9165 (Comprehensive Dangerous Drugs Act), RA 6675 (Generics Act), RA 9711 (FDA Act), RA 9502 (Cheaper Medicines Act), RA 8203 (Special Law on Counterfeit Drugs), RA 8423 (TAMA), and FDA/DOH issuances, read on {site('https://lawphil.net', 'Lawphil')}; plus the Philippine National Formulary (PNF) and standard USP/BP compendial, pharmacognosy, pharmacology and pharmaceutical calculation references.</li>
          <li><strong>Psychometrician (PmLE):</strong> RA 10029 (the Philippine Psychology Act), RA 11036 (the Mental Health Act), RA 10173 (the Data Privacy Act) and the code of ethics for Philippine psychologists and psychometricians; plus standard references on developmental, abnormal, industrial-organizational psychology and psychological assessment. Diagnostic criteria are written in our own words.</li>
          <li><strong>Medical Technology (MTLE):</strong> RA 5527 (the Philippine Medical Technology Act of 1969, as amended by RA 6138, PD 498 and PD 1534), RA 4688 (Clinical Laboratory Act), RA 7719 (National Blood Services Act), RA 11166 (Philippine HIV and AIDS Policy Act), RA 9165, RA 9288, RA 7170, RA 10173 and PRB Res. No. 72, s. 2022 (Code of Ethics), read on {site('https://lawphil.net', 'Lawphil')} and {site('https://www.prc.gov.ph', 'PRC')}; plus standard clinical chemistry, microbiology, parasitology, clinical microscopy, hematology, blood banking and histopathology references. The microscopy and blood bank drawings are our own.</li>
          <li><strong>Civil Service Exam:</strong> the 1987 Constitution, RA 6713 (Code of Conduct and Ethical Standards), human rights and environmental laws, read on {site('https://lawphil.net', 'Lawphil')}, and the Universal Declaration of Human Rights; the spelling and grammar guides of the Komisyon sa Wikang Filipino; and standard alphabetical filing rules, which we list in the explanations because offices differ. The drawings and charts are our own, and the charts use made-up figures.</li>
          <li><strong>Driver&rsquo;s License (LTO exam):</strong> RA 4136 (Land Transportation and Traffic Code), RA 10930 and its rules, RA 8750 (seat belts), RA 10054 (motorcycle helmets), RA 10586 (drunk and drugged driving), RA 10666 (children on motorcycles), RA 10913 (distracted driving) and RA 11229 (child restraint), read on {site('https://lawphil.net', 'Lawphil')}; the road sign standards of the DPWH. Most sign pictures are public domain drawings from {site('https://commons.wikimedia.org', 'Wikimedia Commons')}, and some we drew ourselves. The LTO does not publish its question bank or the exact number of items per topic, so our topic mix is an estimate. We are not affiliated with the LTO, and we don&rsquo;t use its questions.</li>
        </ul>
        <p>
          When we couldn&rsquo;t open an official document, we used summaries from accounting firms, law firms and news reports. This
          happens most often with rules from 2025 and 2026.
        </p>
      </>
    ),
  },
  {
    id: 'writing',
    title: 'How the questions are written',
    body: (
      <>
        <Short>We use AI tools to research, write and check our content. Our team directs the work and decides what to publish.</Short>
        <ol>
          <li><strong>Research.</strong> AI tools study the syllabus and look up the current laws and standards for each topic.</li>
          <li><strong>Write.</strong> They draft each question with an answer, an explanation and a reference.</li>
          <li><strong>Check.</strong> A separate AI review looks for wrong answers, math errors and outdated rules. We fix what it finds.</li>
          <li><strong>Test.</strong> Automatic checks catch problems such as broken answer keys before an update goes live.</li>
        </ol>
        <p>The flashcards, games and study resources are made in a similar way.</p>
      </>
    ),
  },
  {
    id: 'limits',
    title: 'What to keep in mind',
    body: (
      <ul>
        <li><strong>Mistakes can still happen.</strong> AI can be wrong, and a licensed CPA, lawyer, nurse, teacher or engineer has not reviewed every item.</li>
        <li><strong>Laws and standards change.</strong> If Lakbai AI and the official text disagree, follow the official text.</li>
        <li><strong>These are practice questions.</strong> They are not official PRC questions, and we can&rsquo;t promise that similar ones will appear on your exam.</li>
        <li><strong>Lakbai AI is independent.</strong> We are not connected with or endorsed by the PRC, the Board of Accountancy, the Board of Nursing, the Board for Professional Teachers, NCSBN or the other exam bodies named here. NCLEX®, NCLEX-RN® and Next Generation NCLEX® are registered trademarks of the National Council of State Boards of Nursing, Inc. (NCSBN).</li>
        <li><strong>Lakbai AI is for studying.</strong> Please don&rsquo;t use it as tax, legal, accounting, medical or engineering design advice. In real patient care, follow your hospital&rsquo;s protocols and a doctor&rsquo;s orders.</li>
        <li><strong>Lab values vary.</strong> Normal ranges differ a little between laboratories and textbooks. We use commonly taught adult ranges.</li>
      </ul>
    ),
  },
  {
    id: 'check',
    title: 'Check a source or report a mistake',
    body: (
      <>
        <p>
          Every question has a reference, such as a law, a standard, a guideline or the method used. You&rsquo;ll see it with the question
          in quizzes and practice.
        </p>
        <p>
          Found something wrong? Answer the question, then tap <strong>Report a problem</strong> under it. Our team reviews the reports and corrects
          mistakes. You can also email <a href={`mailto:${DPO_EMAIL}`}>{DPO_EMAIL}</a>.
        </p>
      </>
    ),
  },
  {
    id: 'suggestions',
    title: 'Send us your suggestions',
    body: (
      <p>
        Have a recommendation or suggestion, like a topic to add or a better source? Feel free to send it. If you have an account, use{' '}
        <Link to="/feedback">Send feedback</Link>, or email <a href={`mailto:${DPO_EMAIL}`}>{DPO_EMAIL}</a>. Many of our study
        resources started as suggestions from users.
      </p>
    ),
  },
];

/** Public page: where the content comes from and how it is made. */
const Sources: React.FC = () => (
  <LegalPage
    eyebrow="About our content"
    title="Our sources"
    intro="Where Lakbai AI's facts come from, how the questions are written, and what to do if you find a mistake."
    updated={SOURCES_UPDATED}
    cards={[
      { icon: BookMarked, title: 'Based on the official syllabus', text: 'CPALE: BOA Res. No. 30, s. 2022. NLE: BON Res. No. 10, s. 2025. LET: BPT Res. No. 11, s. 2025.' },
      { icon: Bot, title: 'Written with AI tools', text: 'Each question has a reference and goes through a separate AI check.' },
      { icon: Flag, title: 'Corrected with your help', text: 'Tap "Report a problem" on a question and our team will look into it.' },
    ]}
    sections={sections}
  />
);

export default Sources;
