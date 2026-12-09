import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Flame, Zap, Sun, Moon, BookOpen, Gamepad2, Sparkles,
  Trophy, CheckCircle2, XCircle, ArrowRight, RotateCcw,
  Plus, Upload, Download, Star, Layers, Play, Lightbulb,
  Target, Volume2, Square, RefreshCw, AlertTriangle,
  ShieldCheck, Trash2, Check
} from 'lucide-react';

// ============================================================================
// ICAN FOUNDATION PAPERS & PRE-LOADED CURRICULUM DATA
// ============================================================================
const PAPERS = [
  {
    id: 'blaw',
    name: 'Business Law',
    short: 'Business Law',
    accent: 'emerald',
    pillBg: 'bg-emerald-600 text-white',
    softBadge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    borderAccent: 'border-emerald-500',
  },
  {
    id: 'macc',
    name: 'Management Accounting',
    short: 'Mgmt Accounting',
    accent: 'sky',
    pillBg: 'bg-sky-600 text-white',
    softBadge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
    borderAccent: 'border-sky-500',
  },
  {
    id: 'facc',
    name: 'Financial Accounting',
    short: 'Fin Accounting',
    accent: 'amber',
    pillBg: 'bg-amber-600 text-white',
    softBadge: 'bg-amber-500/15 text-amber-800 dark:text-amber-300',
    borderAccent: 'border-amber-500',
  },
  {
    id: 'benv',
    name: 'Business Environment',
    short: 'Bus Environment',
    accent: 'violet',
    pillBg: 'bg-violet-600 text-white',
    softBadge: 'bg-violet-500/15 text-violet-700 dark:text-violet-300',
    borderAccent: 'border-violet-500',
  },
];

const INITIAL_LESSONS = [
  {
    id: 'blaw-ch1-1',
    paperId: 'blaw',
    unit: 'Chapter 1 • Nigerian Legal System',
    title: 'Sources & History of Nigerian Law',
    subtitle: 'Ordinance 3 (1863), SOGA 1900 Cutoff & Primary vs. Secondary Sources',
    xpReward: 50,
    tips: [
      {
        heading: 'Primary vs. Secondary Sources of Nigerian Law',
        body: 'Primary sources carry binding legal authority in Nigerian courts. Secondary sources help interpret the law when primary rules are unclear.',
        bullets: [
          '5 Primary Sources: (1) Received English Law, (2) Nigerian Legislation, (3) Customary Law, (4) Judicial Precedents (Case Law), and (5) International Law (Treaties, Conventions & Protocols).',
          'Inside Received English Law: Common Law of England, Doctrines of Equity, and Statutes of General Application (SOGA).',
          'Secondary / Subsidiary Sources: Law reports, law textbooks, and learned works.',
        ],
        trap: 'Examiner Trap: Do not list Common Law, Equity, and SOGA as three separate primary sources alongside Nigerian Legislation—they are sub-parts grouped under Received English Law.',
      },
      {
        heading: 'Critical Historical Dates & Statutes',
        body: 'ICAN examiners test exact years and statutory boundaries to verify historical authority.',
        bullets: [
          'Ordinance 3 of 1863: First introduced English law into the then Lagos Colony (later extended to the whole of Nigeria).',
          '1 January 1900: Cutoff date for Statutes of General Application (SOGA) in force in England (e.g., Sale of Goods Act 1893, Partnership Act 1890, Wills Act 1837, Infant Reliefs Act 1874, Bills of Exchange Act 1882).',
          '1900 – 1 October 1960: Period when English Parliament made laws extending specifically to Nigeria (e.g., Copyright Act 1911, Criminal Code, Penal Code, Independence Act 1960).',
          'Local Statute Rule: Where a local Nigerian statute exists on a subject, SOGA ceases to apply.',
        ],
        trap: 'Examiner Trap: Do not confuse SOGA (pre-1900 general English statutes) with laws made by the English Parliament specifically for Nigeria between 1900 and 1 October 1960.',
      },
    ],
    flashcards: [
      { id: 'fc-bl-1', paperId: 'blaw', front: 'Which legislation first introduced English law into the Lagos Colony, and in what year?', back: 'Ordinance 3 of 1863 (later extended to the whole of Nigeria).' },
      { id: 'fc-bl-2', paperId: 'blaw', front: 'What is the cutoff date for Statutes of General Application (SOGA)?', back: 'In force in England on or before 1 January 1900.' },
      { id: 'fc-bl-3', paperId: 'blaw', front: 'Does a Statute of General Application (SOGA) apply when a local Nigerian statute exists on the same subject?', back: 'No. Local Nigerian legislation overrides SOGA.' },
      { id: 'fc-bl-4', paperId: 'blaw', front: 'Name the 5 Primary Sources of Nigerian Law.', back: '1. Received English Law\n2. Nigerian Legislation\n3. Customary Law\n4. Judicial Precedents (Case Law)\n5. International Law' },
      { id: 'fc-bl-5', paperId: 'blaw', front: 'Give 3 examples of English Parliament laws made specifically for Nigeria (1900–1960).', back: 'Criminal Code, Penal Code, Independence Act 1960, and Copyright Act 1911.' },
    ],
    pairs: [
      { id: 'p-bl-1', left: 'Ordinance 3 of 1863', right: 'Introduced English law to Lagos Colony' },
      { id: 'p-bl-2', left: '1 January 1900', right: 'Cutoff date for SOGA in England' },
      { id: 'p-bl-3', left: 'Sale of Goods Act 1893', right: 'Statute of General Application (SOGA)' },
      { id: 'p-bl-4', left: 'Independence Act 1960', right: 'English law extending to Nigeria (1900–1960)' },
      { id: 'p-bl-5', left: 'Law Reports & Textbooks', right: 'Secondary / Subsidiary Sources' },
    ],
    tileBuilders: [
      {
        id: 'tb-bl-1',
        prompt: 'Complete the historical milestone rule:',
        sentenceParts: ['English law was first introduced into the Lagos Colony by', '___', 'in the year', '___', '.'],
        answers: ['Ordinance 3', '1863'],
        distractors: ['Decree 1', '1900', '1960', 'SOGA'],
        explanation: 'Ordinance 3 of 1863 first introduced English law into the Lagos Colony.',
      },
      {
        id: 'tb-bl-2',
        prompt: 'Build the SOGA applicability rule:',
        sentenceParts: ['Statutes of General Application were in force on or before', '___', 'and do not apply where a', '___', 'exists.'],
        answers: ['1 January 1900', 'local Nigerian statute'],
        distractors: ['1 October 1960', 'law textbook', '1615', 'royal charter'],
        explanation: 'SOGA cutoff is 1 January 1900, and local Nigerian statutes supersede SOGA.',
      },
    ],
    questions: [
      {
        id: 'q-bl-1',
        paperId: 'blaw',
        type: 'mcq',
        question: 'English law was first introduced into the then Lagos Colony by which legislation?',
        options: ['Ordinance 3 of 1863', 'Supreme Court Ordinance 1914', 'Interpretation Act 1964', 'Independence Act 1960'],
        answerIndex: 0,
        explanation: 'Ordinance 3 of 1863 introduced English law into the Lagos Colony before later extension to all of Nigeria.',
      },
      {
        id: 'q-bl-2',
        paperId: 'blaw',
        type: 'mcq',
        question: 'Which of the following is a SECONDARY source of Nigerian law rather than a primary source?',
        options: ['Customary Law', 'Judicial Precedent', 'Law Reports and Textbooks', 'International Treaties'],
        answerIndex: 2,
        explanation: 'Law reports, textbooks, and learned works are secondary/subsidiary sources; the other three are primary sources.',
      },
      {
        id: 'q-bl-3',
        paperId: 'blaw',
        type: 'trap',
        statement: 'The Criminal Code and Independence Act 1960 are classified as Statutes of General Application (SOGA) in force in England before 1 January 1900.',
        isTrap: true,
        explanation: 'Examiner Trap! Both statutes were passed by the English Parliament specifically extending to Nigeria between 1900 and 1 October 1960—not pre-1900 SOGA.',
      },
      {
        id: 'q-bl-4',
        paperId: 'blaw',
        type: 'trap',
        statement: 'Where a valid local Nigerian statute governs a commercial subject, an English Statute of General Application (SOGA) on that same subject ceases to apply.',
        isTrap: false,
        explanation: 'Solid Rule! Local Nigerian legislation always overrides Statutes of General Application.',
      },
    ],
  },
  {
    id: 'blaw-ch1-2',
    paperId: 'blaw',
    unit: 'Chapter 1 • Nigerian Legal System',
    title: 'Equity, Remedies & The 12 Maxims',
    subtitle: "Earl of Oxford's Case (1615), Mareva, Anton Piller & NCDFEDEDSDIFA",
    xpReward: 60,
    tips: [
      {
        heading: 'Origin of Equity & Key Equitable Remedies',
        body: 'Common law courts were rigid, overly technical over writs, and limited mainly to monetary damages. Equity emerged in the Court of Chancery to administer fairness.',
        bullets: [
          "Earl of Oxford's Case (1615): Established that where Common Law and Equity conflict, Equity prevails.",
          'Specific Performance: Orders a party to carry out a contract as agreed.',
          'Rescission: Cancels a contract and restores parties as far as possible to their pre-contract position.',
          'Rectification: Corrects a written document so that it reflects the true intentions of the parties.',
        ],
        trap: 'Examiner Trap: Do not confuse Rescission (cancelling a contract back to pre-contract state) with Rectification (fixing a drafting/typing mistake in a written agreement).',
      },
      {
        heading: 'Injunctions & The 12 Maxims Mnemonic',
        body: 'Use the mnemonic N-C-D-F-E-D-E-S-D-I-F-A to recall all 12 maxims in exact order.',
        bullets: [
          'Mareva Injunction (Freezing Order): Restrains a party from removing assets from the court’s jurisdiction before trial.',
          'Anton Piller Order (Search Order): Allows a claimant to search the defendant’s premises and remove documents or evidence.',
          '12 Maxims (N-C-D-F-E-D-E-S-D-I-F-A): (a) Equity will not suffer a wrong to be without a remedy, (b) He who comes to equity must come with clean hands, (c) He who seeks equity must do equity, (d) Where the equities are equal, the first in time prevails, (e) Equity follows the law, (f) Delay defeats equity (equity aids the vigilant and not the indolent), (g) Equality is equity, (h) Equity looks at the intent (substance) not the form, (i) Equity looks on that as done which ought to be done, (j) Equity imputes an intention to fulfil an obligation, (k) Where the equities are equal, the first in time prevails, (l) Equity acts in personam.',
        ],
        trap: 'Examiner Trap: Quote the exact textbook wording of maxims in theory questions (e.g., "Where the equities are equal, the law prevails" or "He who seeks equity must do equity").',
      },
    ],
    flashcards: [
      { id: 'fc-bl-6', paperId: 'blaw', front: 'Which case and year decided that Equity prevails over Common Law in a conflict?', back: "Earl of Oxford's case (1615)." },
      { id: 'fc-bl-7', paperId: 'blaw', front: 'What is a Mareva Injunction (Freezing Order)?', back: 'An equitable order restraining a party from moving assets out of the court’s jurisdiction before the case is tried.' },
      { id: 'fc-bl-8', paperId: 'blaw', front: 'What is an Anton Piller Order (Search Order)?', back: 'An equitable order permitting a claimant to search the defendant’s premises and seize documents or materials that prove the case.' },
      { id: 'fc-bl-9', paperId: 'blaw', front: 'Distinguish Specific Performance, Rescission, and Rectification.', back: 'Specific Performance compels contract execution; Rescission restores parties to pre-contract positions; Rectification corrects a written document to reflect true intent.' },
      { id: 'fc-bl-10', paperId: 'blaw', front: 'Which maxim bars a claimant who delayed unreasonably before seeking equitable relief?', back: 'Delay defeats equity, or equity aids the vigilant and not the indolent.' },
    ],
    pairs: [
      { id: 'p-bl-6', left: "Earl of Oxford's Case (1615)", right: 'Equity prevails over Common Law' },
      { id: 'p-bl-7', left: 'Mareva Injunction', right: 'Freezing order over assets' },
      { id: 'p-bl-8', left: 'Anton Piller Order', right: 'Search & seizure order for evidence' },
      { id: 'p-bl-9', left: 'Rectification', right: 'Correcting a written error to match intent' },
      { id: 'p-bl-10', left: 'Rescission', right: 'Restoring parties to pre-contract position' },
    ],
    tileBuilders: [
      {
        id: 'tb-bl-3',
        prompt: 'Complete the Maxim of Equity:',
        sentenceParts: ['He who comes to', '___', 'must come with', '___', '.'],
        answers: ['equity', 'clean hands'],
        distractors: ['common law', 'damages', 'a writ', 'statute'],
        explanation: '"He who comes to equity must come with clean hands" bars relief to a claimant guilty of misconduct.',
      },
      {
        id: 'tb-bl-4',
        prompt: 'Match the modern equitable order names:',
        sentenceParts: ['A freezing order is a', '___', ', while a search order is an', '___', '.'],
        answers: ['Mareva Injunction', 'Anton Piller Order'],
        distractors: ['Specific Performance', 'Rescission', 'Certiorari', 'Mandamus'],
        explanation: 'Mareva Injunction = Freezing order; Anton Piller Order = Search order.',
      },
    ],
    questions: [
      {
        id: 'q-bl-5',
        paperId: 'blaw',
        type: 'mcq',
        question: 'In which landmark case and year was it decided that Equity prevails where Common Law and Equity conflict?',
        options: ['Donoghue v. Stevenson (1932)', "Earl of Oxford's Case (1615)", 'Salomon v. Salomon (1897)', 'Carlill v. Carbolic Smoke Ball (1893)'],
        answerIndex: 1,
        explanation: "Earl of Oxford's case (1615) established the supremacy of equity over common law in cases of conflict.",
      },
      {
        id: 'q-bl-6',
        paperId: 'blaw',
        type: 'mcq',
        question: 'Two parties agree on a contract price of ₦8,000,000, but a typing mistake on the final signed document reads ₦800,000. Which equitable remedy applies?',
        options: ['Rescission', 'Rectification', 'Mareva Injunction', 'Anton Piller Order'],
        answerIndex: 1,
        explanation: 'Rectification corrects a written document so that it reflects the parties’ true prior intentions.',
      },
      {
        id: 'q-bl-7',
        paperId: 'blaw',
        type: 'trap',
        statement: 'Common law courts routinely granted specific performance and injunctions alongside monetary damages.',
        isTrap: true,
        explanation: 'Examiner Trap! Common law courts were restricted primarily to monetary damages; specific performance and injunctions were created by Equity.',
      },
    ],
  },
  {
    id: 'macc-ch1-1',
    paperId: 'macc',
    unit: 'Chapter 1 • Nature & Purposes',
    title: 'Data, Information & Management Purpose',
    subtitle: 'Qualities of Good Information, Financial vs. Non-Financial Data & Planning/Control',
    xpReward: 50,
    tips: [
      {
        heading: 'Data vs. Information & Qualities of Good Information',
        body: 'Data are raw, unprocessed facts and figures. Information is data processed into a meaningful form for planning, control, and decision-making.',
        bullets: [
          'Reliability & Accuracy: Free from material bias or error and derived from authoritative sources.',
          'Relevance & Completeness: Directly useful for the specific decision without drowning the user in irrelevant detail.',
          'Timeliness: Communicated early enough to influence the decision.',
          'Cost-Effectiveness: The benefit obtained from using the information must exceed the cost of collecting and processing it.',
          'Understandability: Presented clearly so the recipient can act on it.',
        ],
        trap: 'Examiner Trap: Even 100% accurate information fails the test of "good information" if it arrives after the decision deadline (lacks Timeliness) or costs more to produce than the value it generates (lacks Cost-effectiveness).',
      },
      {
        heading: 'Financial vs. Non-Financial Data & Core Purposes',
        body: 'Management accounting supports internal managers across three core functions: Planning, Control, and Decision-Making.',
        bullets: [
          'Financial Information: Expressed in monetary terms (e.g., unit production cost, departmental budget, contribution margin).',
          'Non-Financial Information: Quantitative or qualitative operational metrics (e.g., machine downtime hours, defect rates, customer satisfaction scores, staff turnover).',
          'Internal Focus: Unlike Financial Accounting, Management Accounting has no statutory IFRS format requirements and looks forward (budgets/forecasts) as well as backward.',
        ],
        trap: 'Examiner Trap: Never claim Management Accounting uses only financial data—modern ICAN questions emphasize non-financial performance indicators alongside costs.',
      },
    ],
    flashcards: [
      { id: 'fc-ma-1', paperId: 'macc', front: 'Distinguish between Data and Information.', back: 'Data are raw, unprocessed facts/figures; Information is data processed and given context so it is meaningful for decision-making.' },
      { id: 'fc-ma-2', paperId: 'macc', front: 'Explain "Cost-effectiveness" as a quality of good information.', back: 'The value or benefit derived from using the information must outweigh the cost of gathering and processing it.' },
      { id: 'fc-ma-3', paperId: 'macc', front: 'Give 3 examples of non-financial information used in Management Accounting.', back: 'Defect rates, machine downtime hours, delivery lead times, customer satisfaction ratings, and employee turnover.' },
      { id: 'fc-ma-4', paperId: 'macc', front: 'What are the three primary purposes of Management Accounting?', back: 'Planning, Control, and Decision-making.' },
    ],
    pairs: [
      { id: 'p-ma-1', left: 'Raw, unorganized facts', right: 'Data' },
      { id: 'p-ma-2', left: 'Processed data for decisions', right: 'Information' },
      { id: 'p-ma-3', left: 'Benefit > Collection Cost', right: 'Cost-effectiveness' },
      { id: 'p-ma-4', left: 'Arrives before decision deadline', right: 'Timeliness' },
      { id: 'p-ma-5', left: 'Defect % & Machine Downtime', right: 'Non-financial information' },
    ],
    tileBuilders: [
      {
        id: 'tb-ma-1',
        prompt: 'Complete the quality rule for good information:',
        sentenceParts: ['Information is only cost-effective when its', '___', 'exceeds the', '___', 'of producing it.'],
        answers: ['benefit', 'cost'],
        distractors: ['volume', 'tax', 'audit fee', 'history'],
        explanation: 'Cost-effectiveness requires that the decision value (benefit) exceeds the collection/processing cost.',
      },
    ],
    questions: [
      {
        id: 'q-ma-1',
        paperId: 'macc',
        type: 'mcq',
        question: 'A highly accurate production variance report reaches the factory manager two days after weekly shift schedules were locked in. Which quality of good information was breached?',
        options: ['Reliability', 'Timeliness', 'Completeness', 'Cost-effectiveness'],
        answerIndex: 1,
        explanation: 'Timeliness requires information to reach the decision-maker before the decision is made.',
      },
      {
        id: 'q-ma-2',
        paperId: 'macc',
        type: 'trap',
        statement: 'Management Accounting reports must strictly comply with statutory IFRS presentation formats just like published Financial Statements.',
        isTrap: true,
        explanation: 'Examiner Trap! Management Accounting is for internal management use and is NOT bound by statutory IFRS formats.',
      },
      {
        id: 'q-ma-3',
        paperId: 'macc',
        type: 'trap',
        statement: 'Management Accounting incorporates both monetary figures and non-financial metrics such as reject rates and machine hours.',
        isTrap: false,
        explanation: 'Solid Rule! Both financial and non-financial data are essential for internal planning, control, and decision-making.',
      },
    ],
  },
  {
    id: 'facc-ch1-1',
    paperId: 'facc',
    unit: 'Chapter 1 • Accounting Concepts & Double Entry',
    title: 'Accounting Concepts & Conventions',
    subtitle: 'Going Concern, Accruals, Prudence, Consistency & Double Entry Basics',
    xpReward: 50,
    tips: [
      {
        heading: 'Core Accounting Concepts & Conventions',
        body: 'Accounting concepts provide consistent rules for preparing reliable financial statements.',
        bullets: [
          'Going Concern: Assumes the business will continue operating for the foreseeable future with no intention or need to liquidate.',
          'Accruals (Matching) Concept: Revenues and expenses are recognized in the period they are earned or incurred, not when cash is received or paid.',
          'Prudence (Conservatism): Exercise caution under uncertainty so assets/income are not overstated and liabilities/expenses are not understated.',
          'Consistency: Similar items should be treated the same way from one accounting period to the next.',
          'Business Entity Concept: The business is treated as separate from its owner for accounting records.',
        ],
        trap: 'Examiner Trap: Prudence does NOT allow creating hidden reserves or deliberately understating profit—it simply prevents overstating uncertain gains.',
      },
      {
        heading: 'Double Entry & The Accounting Equation (DEAD CLIC)',
        body: 'Every transaction has two equal and opposite bookkeeping entries.',
        bullets: [
          'Accounting Equation: Assets = Capital + Liabilities.',
          'DEAD CLIC: Debit increases Expenses, Assets, Drawings | Credit increases Liabilities, Income, Capital.',
        ],
        trap: 'Examiner Trap: Owner’s Drawings reduce Capital on the Statement of Financial Position—never record Drawings as an expense in Profit or Loss!',
      },
    ],
    flashcards: [
      { id: 'fc-fa-1', paperId: 'facc', front: 'Explain the Accruals (Matching) Concept.', back: 'Income and expenses are recorded in the accounting period to which they relate, regardless of when cash changes hands.' },
      { id: 'fc-fa-2', paperId: 'facc', front: 'What is the Going Concern assumption?', back: 'The assumption that an entity will continue in operational existence for the foreseeable future without liquidating or curtailing operations.' },
      { id: 'fc-fa-3', paperId: 'facc', front: 'State the Business Entity Concept.', back: 'For accounting purposes, a business is distinct and separate from its owner(s), so personal transactions are excluded from business expenses.' },
      { id: 'fc-fa-4', paperId: 'facc', front: 'What does DEAD CLIC stand for in double-entry bookkeeping?', back: 'Debit: Expenses, Assets, Drawings | Credit: Liabilities, Income, Capital.' },
    ],
    pairs: [
      { id: 'p-fa-1', left: 'Accruals Concept', right: 'Recognize income/expense when earned/incurred' },
      { id: 'p-fa-2', left: 'Going Concern', right: 'Business continues for foreseeable future' },
      { id: 'p-fa-3', left: 'Prudence', right: 'Do not overstate assets/income under uncertainty' },
      { id: 'p-fa-4', left: 'Business Entity', right: 'Owner’s personal affairs kept separate' },
    ],
    tileBuilders: [
      {
        id: 'tb-fa-1',
        prompt: 'Complete the fundamental Accounting Equation:',
        sentenceParts: ['Assets =', '___', '+', '___', '.'],
        answers: ['Capital', 'Liabilities'],
        distractors: ['Drawings', 'Expenses', 'Revenue', 'Cash'],
        explanation: 'Assets = Capital + Liabilities.',
      },
    ],
    questions: [
      {
        id: 'q-fa-1',
        paperId: 'facc',
        type: 'mcq',
        question: 'Electricity used in December 2025 is paid in January 2026, yet recorded as a 2025 expense. Which concept requires this?',
        options: ['Consistency', 'Accruals (Matching)', 'Business Entity', 'Materiality'],
        answerIndex: 1,
        explanation: 'The Accruals concept matches expenses to the period in which the benefit was consumed, regardless of payment date.',
      },
      {
        id: 'q-fa-2',
        paperId: 'facc',
        type: 'trap',
        statement: 'When a sole trader withdraws cash for personal use, the bookkeeper should debit Drawings and credit Cash/Bank rather than recording an expense.',
        isTrap: false,
        explanation: 'Solid Rule! Under the Business Entity concept, personal withdrawals are debited to Drawings, not business expenses.',
      },
    ],
  },
  {
    id: 'benv-ch1-1',
    paperId: 'benv',
    unit: 'Chapter 1 • Business Organizations & Stakeholders',
    title: 'Business Structures & Stakeholder Mapping',
    subtitle: 'Sole Proprietorship, Partnership, Limited Company & Internal vs. External Stakeholders',
    xpReward: 50,
    tips: [
      {
        heading: 'Types of Business Organizations in Nigeria (CAMA 2020)',
        body: 'Businesses operate under distinct legal structures regulated by the Corporate Affairs Commission (CAC).',
        bullets: [
          'Sole Proprietorship: Owned by one person; simple to set up, unlimited personal liability, no separate legal personality.',
          'Partnership: 2 to 20 persons carrying on business in common with a view to profit (exceptions exist for registered accountants/lawyers).',
          'Limited Liability Company (Ltd / Plc): Separate legal personality from owners (Salomon v. Salomon); shareholders’ liability is limited to unpaid shares.',
        ],
        trap: 'Examiner Trap: Only an incorporated company (Ltd/Plc) enjoys separate legal personality—a sole trader or general partnership does not.',
      },
      {
        heading: 'Internal, Connected & External Stakeholders',
        body: 'Stakeholders are individuals or groups who affect or are affected by an organization’s actions.',
        bullets: [
          'Internal Stakeholders: Employees, managers, and executive directors inside the organization.',
          'Connected Stakeholders: Shareholders, customers, suppliers, and lenders/banks.',
          'External Stakeholders: Government/FIRS, regulatory agencies (CAC, CBN), local communities, and pressure groups.',
        ],
        trap: 'Examiner Trap: Do not confuse shareholders with internal managers—in corporate governance, shareholders are connected/external owners while executive managers are internal.',
      },
    ],
    flashcards: [
      { id: 'fc-be-1', paperId: 'benv', front: 'Compare liability in a Sole Proprietorship vs. a Limited Liability Company.', back: 'A sole proprietor has unlimited personal liability; a company shareholder’s liability is limited to any amount unpaid on their shares.' },
      { id: 'fc-be-2', paperId: 'benv', front: 'Give 3 examples of Internal Stakeholders.', back: 'Employees, operational supervisors, and executive managers/directors.' },
      { id: 'fc-be-3', paperId: 'benv', front: 'Give 3 examples of External Stakeholders.', back: 'Government/tax authorities (FIRS), regulators (CBN, CAC), local communities, and environmental groups.' },
    ],
    pairs: [
      { id: 'p-be-1', left: 'Sole Proprietorship', right: 'Unlimited personal liability' },
      { id: 'p-be-2', left: 'Limited Company (Ltd / Plc)', right: 'Separate legal personality' },
      { id: 'p-be-3', left: 'Employees & Managers', right: 'Internal Stakeholders' },
      { id: 'p-be-4', left: 'FIRS, CAC & Local Community', right: 'External Stakeholders' },
    ],
    tileBuilders: [
      {
        id: 'tb-be-1',
        prompt: 'Complete the corporate legal status rule:',
        sentenceParts: ['An incorporated limited company possesses', '___', 'personality separate from its', '___', '.'],
        answers: ['separate legal', 'shareholders'],
        distractors: ['unlimited', 'creditors', 'temporary', 'informal'],
        explanation: 'Incorporation creates a distinct legal person separate from its shareholders.',
      },
    ],
    questions: [
      {
        id: 'q-be-1',
        paperId: 'benv',
        type: 'mcq',
        question: 'Which group is classified as an INTERNAL stakeholder of a manufacturing company?',
        options: ['Federal Inland Revenue Service (FIRS)', 'Factory employees and supervisors', 'Commercial bank lenders', 'Local community residents'],
        answerIndex: 1,
        explanation: 'Employees and managers operate directly inside the organization as internal stakeholders.',
      },
      {
        id: 'q-be-2',
        paperId: 'benv',
        type: 'trap',
        statement: 'A sole proprietorship enjoys separate legal personality, meaning the owner’s personal house cannot be used to settle business debts.',
        isTrap: true,
        explanation: 'Examiner Trap! A sole proprietorship has NO separate legal personality; the owner faces unlimited personal liability.',
      },
    ],
  },
];

// ============================================================================
// RANK PROGRESSION HELPER
// ============================================================================
const RANKS = [
  { minXp: 0, title: 'Foundation Starter' },
  { minXp: 150, title: 'Ledger Explorer' },
  { minXp: 350, title: 'Statute Scholar' },
  { minXp: 650, title: 'Chartered Challenger' },
  { minXp: 1000, title: 'ICAN Exam Ready' },
];

function getRank(xp) {
  let current = RANKS[0];
  let next = RANKS[1];
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  return { current, next };
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  // Light / Dark Mode Theme State (persisted)
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('ican_quest_theme_v2');
      if (savedTheme !== null) return savedTheme === 'dark';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ican_quest_theme_v2', darkMode ? 'dark' : 'light');
    } catch {}
  }, [darkMode]);

  // Persistent User Progress State (Unlimited Study — No Hearts Lockout)
  const [stats, setStats] = useState(() => {
    try {
      const saved = localStorage.getItem('ican_quest_stats_v2');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      xp: 80,
      streak: 3,
      totalAnswered: 10,
      totalCorrect: 9,
      lastStudyDate: new Date().toDateString(),
      completedLessons: {},
      highScoreMatch: 0,
      highScoreTrap: 0,
    };
  });

  const [lessons, setLessons] = useState(() => {
    try {
      const saved = localStorage.getItem('ican_quest_lessons_v2');
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_LESSONS;
  });

  const [srsData, setSrsData] = useState(() => {
    try {
      const saved = localStorage.getItem('ican_quest_srs_v2');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [missedQuestions, setMissedQuestions] = useState(() => {
    try {
      const saved = localStorage.getItem('ican_quest_missed_v2');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [gapLogs, setGapLogs] = useState(() => {
    try {
      const saved = localStorage.getItem('ican_quest_gaps_v2');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: 'gap-init-1',
        paperId: 'blaw',
        topic: 'Nigerian Legal System Dates',
        note: 'Ordinance 3 was 1863 (not 1900), Earl of Oxford was 1615, and SOGA cutoff is 1 Jan 1900.',
        date: 'Today',
      },
    ];
  });

  // Navigation & Active Modals
  const [activeTab, setActiveTab] = useState('learn'); // 'learn' | 'studio' | 'games' | 'cards' | 'vault'
  const [selectedPaper, setSelectedPaper] = useState('blaw');
  const [activeTipLesson, setActiveTipLesson] = useState(null);
  const [activeSessionLesson, setActiveSessionLesson] = useState(null);
  const [toast, setToast] = useState(null);
  const [speakingId, setSpeakingId] = useState(null);

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ican_quest_stats_v2', JSON.stringify(stats));
    } catch {}
  }, [stats]);

  useEffect(() => {
    try {
      localStorage.setItem('ican_quest_lessons_v2', JSON.stringify(lessons));
    } catch {}
  }, [lessons]);

  useEffect(() => {
    try {
      localStorage.setItem('ican_quest_srs_v2', JSON.stringify(srsData));
    } catch {}
  }, [srsData]);

  useEffect(() => {
    try {
      localStorage.setItem('ican_quest_missed_v2', JSON.stringify(missedQuestions));
    } catch {}
  }, [missedQuestions]);

  useEffect(() => {
    try {
      localStorage.setItem('ican_quest_gaps_v2', JSON.stringify(gapLogs));
    } catch {}
  }, [gapLogs]);

  // Stop speech when unmounting or closing modal
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [activeTipLesson, activeTab]);

  const speakText = (text, id) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      showToast('Read-aloud is not supported in this browser.', 'error');
      return;
    }
    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.98;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const awardProgress = (xpGain, answeredDelta = 0, correctDelta = 0) => {
    const today = new Date().toDateString();
    setStats((prev) => {
      const isNewDay = prev.lastStudyDate !== today;
      return {
        ...prev,
        xp: prev.xp + xpGain,
        streak: isNewDay ? prev.streak + 1 : Math.max(1, prev.streak),
        totalAnswered: (prev.totalAnswered || 0) + answeredDelta,
        totalCorrect: (prev.totalCorrect || 0) + correctDelta,
        lastStudyDate: today,
      };
    });
  };

  const recordMissedQuestion = (q) => {
    setMissedQuestions((prev) => {
      if (prev.some((item) => item.id === q.id)) return prev;
      return [q, ...prev];
    });
  };

  const resolveMissedQuestion = (qId) => {
    setMissedQuestions((prev) => prev.filter((item) => item.id !== qId));
  };

  // Aggregated Pools
  const allFlashcards = useMemo(
    () =>
      lessons.flatMap((l) =>
        (l.flashcards || []).map((fc) => ({
          ...fc,
          lessonTitle: l.title,
          paperId: fc.paperId || l.paperId,
        }))
      ),
    [lessons]
  );

  const allQuestions = useMemo(
    () =>
      lessons.flatMap((l) =>
        (l.questions || []).map((q) => ({
          ...q,
          lessonTitle: l.title,
          paperId: q.paperId || l.paperId,
        }))
      ),
    [lessons]
  );

  const allPairs = useMemo(
    () =>
      lessons.flatMap((l) =>
        (l.pairs || []).map((p) => ({
          ...p,
          paperId: l.paperId,
        }))
      ),
    [lessons]
  );

  const accuracyPct =
    stats.totalAnswered > 0
      ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
      : 100;
  const rankInfo = getRank(stats.xp);
  const currentPaperObj = PAPERS.find((p) => p.id === selectedPaper) || PAPERS[0];
  const paperLessons = lessons.filter((l) => l.paperId === selectedPaper);

  // Active Lesson Runner Fullscreen View
  if (activeSessionLesson) {
    return (
      <div className={darkMode ? 'dark' : ''}>
        <LessonRunner
          lesson={activeSessionLesson}
          darkMode={darkMode}
          onRecordAnswer={(isCorrect, questionObj) => {
            awardProgress(isCorrect ? 10 : 2, 1, isCorrect ? 1 : 0);
            if (!isCorrect && questionObj) recordMissedQuestion(questionObj);
          }}
          onComplete={(bonusXp) => {
            awardProgress(bonusXp, 0, 0);
            setStats((prev) => ({
              ...prev,
              completedLessons: {
                ...prev.completedLessons,
                [activeSessionLesson.id]: Math.min(
                  3,
                  (prev.completedLessons[activeSessionLesson.id] || 0) + 1
                ),
              },
            }));
            showToast(`Lesson Completed! +${bonusXp} Bonus XP`);
            setActiveSessionLesson(null);
          }}
          onExit={() => setActiveSessionLesson(null)}
        />
      </div>
    );
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200 flex flex-col">
        {/* CALM, CLEAN TOP HEADER & NAVIGATION */}
        <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white font-black text-base flex items-center justify-center shadow-xs">
                IQ
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                    ICAN<span className="text-violet-600 dark:text-violet-300">Quest</span>
                  </span>
                  <span className="hidden sm:inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {rankInfo.current.title}
                  </span>
                </div>
              </div>
            </div>

            {/* Clean Metrics & Theme Toggle (No Hearts Lockout!) */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div
                title="Daily Study Streak"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400 text-xs sm:text-sm font-bold"
              >
                <Flame className="w-4 h-4 fill-current" />
                <span>{stats.streak}d</span>
              </div>

              <div
                title="Total XP Earned"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs sm:text-sm font-bold"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>{stats.xp} XP</span>
              </div>

              <div
                title="Unlimited Practice Accuracy"
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-bold"
              >
                <Target className="w-4 h-4" />
                <span>{accuracyPct}%</span>
              </div>

              {/* Light / Dark Mode Toggle */}
              <button
                type="button"
                onClick={() => setDarkMode((d) => !d)}
                aria-label="Toggle Light or Dark Mode"
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* 5 Clean Navigation Tabs */}
          <div className="max-w-5xl mx-auto px-4 flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: 'learn', label: 'Learn', icon: BookOpen },
              { id: 'studio', label: 'AI Studio', icon: Sparkles },
              { id: 'games', label: 'Games', icon: Gamepad2 },
              { id: 'cards', label: 'Flashcards', icon: Layers, count: allFlashcards.length },
              {
                id: 'vault',
                label: 'Vault',
                icon: Trophy,
                count: missedQuestions.length > 0 ? missedQuestions.length : null,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-400'
                      : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                  {tab.count !== null && tab.count !== undefined && (
                    <span className="text-[11px] px-1.5 py-0.2 rounded-full bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </header>

        {/* SUBTLE FEEDBACK TOAST */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50">
            <div
              className={`px-4 py-3 rounded-2xl text-sm font-bold shadow-lg flex items-center gap-2 ${
                toast.type === 'error'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-900 dark:bg-emerald-600 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toast.msg}</span>
            </div>
          </div>
        )}

        {/* SPACIOUS MAIN WORKSPACE */}
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-7">
          {/* ================================================================
              TAB 1: LEARN PATH (DUOLINGO + LINGODEER)
          ================================================================ */}
          {activeTab === 'learn' && (
            <div className="space-y-7">
              {/* 4 ICAN Foundation Subject Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {PAPERS.map((paper) => {
                  const active = paper.id === selectedPaper;
                  const chapterCount = lessons.filter((l) => l.paperId === paper.id).length;
                  return (
                    <button
                      key={paper.id}
                      onClick={() => setSelectedPaper(paper.id)}
                      className={`p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                        active
                          ? `${paper.pillBg} border-transparent shadow-xs`
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="font-bold text-sm">{paper.short}</div>
                      <div
                        className={`text-xs mt-0.5 ${
                          active ? 'text-white/85' : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {chapterCount} {chapterCount === 1 ? 'Lesson' : 'Lessons'}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Clean Subject Header */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${currentPaperObj.softBadge}`}>
                      ICAN Foundation • Unlimited Practice
                    </span>
                  </div>
                  <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
                    {currentPaperObj.name}
                  </h1>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Review LingoDeer-style <strong>Concept Notes</strong> first, then practice at your own pace with zero heart limits.
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab('studio')}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  Generate Lesson from Notes
                </button>
              </div>

              {/* Vertical Chapter Path */}
              <div className="max-w-2xl mx-auto space-y-4">
                {paperLessons.map((lesson, index) => {
                  const mastery = stats.completedLessons[lesson.id] || 0;
                  return (
                    <div
                      key={lesson.id}
                      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 transition hover:border-slate-300 dark:hover:border-slate-700"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          {/* Clean Step Indicator */}
                          <div
                            className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center shrink-0 font-extrabold text-sm ${
                              mastery > 0
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {mastery > 0 ? (
                              <>
                                <Star className="w-4 h-4 fill-current" />
                                <span className="text-[10px] mt-0.5">Lv {mastery}</span>
                              </>
                            ) : (
                              <span>0{index + 1}</span>
                            )}
                          </div>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                                {lesson.unit}
                              </span>
                              {lesson.isCustom && (
                                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-700 dark:text-violet-300">
                                  AI Generated
                                </span>
                              )}
                            </div>
                            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                              {lesson.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                              {lesson.subtitle}
                            </p>
                          </div>
                        </div>

                        <span className="text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-lg shrink-0">
                          +{lesson.xpReward} XP
                        </span>
                      </div>

                      {/* Two Clear Action Buttons */}
                      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-2.5">
                        <button
                          onClick={() => setActiveTipLesson(lesson)}
                          className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                        >
                          <Lightbulb className="w-4 h-4 text-amber-500" />
                          Concept Notes
                        </button>

                        <button
                          onClick={() => setActiveSessionLesson(lesson)}
                          className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                        >
                          <Play className="w-4 h-4 fill-current" />
                          {mastery > 0 ? 'Practice Again' : 'Start Drill'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================
              TAB 2: AI LESSON STUDIO
          ================================================================ */}
          {activeTab === 'studio' && (
            <AIStudioView
              onLessonCreated={(newLesson) => {
                setLessons((prev) => [newLesson, ...prev]);
                setSelectedPaper(newLesson.paperId);
                awardProgress(30, 0, 0);
                showToast(`Added "${newLesson.title}" (+30 XP)`);
                setActiveTab('learn');
              }}
            />
          )}

          {/* ================================================================
              TAB 3: CALM MINI-GAMES (MATCH MADNESS + SPOT-THE-TRAP BLITZ)
          ================================================================ */}
          {activeTab === 'games' && (
            <GamesView
              allPairs={allPairs}
              allQuestions={allQuestions}
              highScoreMatch={stats.highScoreMatch}
              highScoreTrap={stats.highScoreTrap}
              onRecordMiss={recordMissedQuestion}
              onFinishGame={(type, score, xpGain) => {
                awardProgress(xpGain, 0, 0);
                setStats((prev) => ({
                  ...prev,
                  highScoreMatch:
                    type === 'match' ? Math.max(prev.highScoreMatch, score) : prev.highScoreMatch,
                  highScoreTrap:
                    type === 'trap' ? Math.max(prev.highScoreTrap, score) : prev.highScoreTrap,
                }));
                showToast(`Session finished! Score: ${score} (+${xpGain} XP)`);
              }}
            />
          )}

          {/* ================================================================
              TAB 4: SMART FLASHCARDS WITH READ-ALOUD
          ================================================================ */}
          {activeTab === 'cards' && (
            <FlashcardsView
              cards={allFlashcards}
              srsData={srsData}
              speakingId={speakingId}
              onSpeak={speakText}
              onRateCard={(cardId, rating) => {
                const now = Date.now();
                const current = srsData[cardId] || { intervalDays: 0, reps: 0 };
                let nextDays = 1;
                let xpGain = 5;
                if (rating === 'again') {
                  nextDays = 0;
                  xpGain = 2;
                } else if (rating === 'hard') {
                  nextDays = 1;
                  xpGain = 5;
                } else if (rating === 'good') {
                  nextDays = Math.max(2, (current.intervalDays || 1) * 2);
                  xpGain = 8;
                } else if (rating === 'easy') {
                  nextDays = Math.max(4, (current.intervalDays || 2) * 3);
                  xpGain = 12;
                }
                setSrsData((prev) => ({
                  ...prev,
                  [cardId]: {
                    intervalDays: nextDays,
                    reps: current.reps + 1,
                    nextReview: now + nextDays * 24 * 60 * 60 * 1000,
                    lastRating: rating,
                  },
                }));
                awardProgress(xpGain, 0, 0);
              }}
              onGoToStudio={() => setActiveTab('studio')}
            />
          )}

          {/* ================================================================
              TAB 5: EXAM VAULT (CHEAT SHEETS, MISSED QUESTIONS, BRAIN DUMP & BACKUP)
          ================================================================ */}
          {activeTab === 'vault' && (
            <VaultView
              missedQuestions={missedQuestions}
              gapLogs={gapLogs}
              stats={stats}
              lessons={lessons}
              srsData={srsData}
              onAddGapLog={(entry) => {
                setGapLogs((prev) => [entry, ...prev]);
                awardProgress(15, 0, 0);
                showToast('Saved to Gap Log (+15 XP)');
              }}
              onDeleteGapLog={(id) => setGapLogs((prev) => prev.filter((g) => g.id !== id))}
              onResolveMiss={resolveMissedQuestion}
              onRecordMiss={recordMissedQuestion}
              onCompleteReview={(xp) => {
                awardProgress(xp, 0, 0);
                showToast(`Mistake Review Complete (+${xp} XP)`);
              }}
              onImportBackup={(data) => {
                if (data.stats) setStats(data.stats);
                if (data.lessons) setLessons(data.lessons);
                if (data.srsData) setSrsData(data.srsData);
                if (data.missedQuestions) setMissedQuestions(data.missedQuestions);
                if (data.gapLogs) setGapLogs(data.gapLogs);
                showToast('Study backup restored successfully!');
              }}
            />
          )}
        </main>

        {/* LINGODEER-STYLE CONCEPT NOTES MODAL WITH READ-ALOUD */}
        {activeTipLesson && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 max-w-2xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
              <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                    Concept & Examiner Trap Notes
                  </span>
                  <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                    {activeTipLesson.title}
                  </h3>
                </div>
                <button
                  onClick={() => {
                    if (window.speechSynthesis) window.speechSynthesis.cancel();
                    setSpeakingId(null);
                    setActiveTipLesson(null);
                  }}
                  className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-5">
                {(!activeTipLesson.tips || activeTipLesson.tips.length === 0) && (
                  <div className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 p-5 text-sm text-amber-900 dark:text-amber-100">
                    <strong>Concept notes are missing for this lesson.</strong>
                    <p className="mt-1">This lesson did not receive teaching notes. Please generate it again from your study material.</p>
                  </div>
                )}
                {(activeTipLesson.tips || []).map((tip, idx) => {
                  const audioId = `${activeTipLesson.id}-tip-${idx}`;
                  const fullReadText = `${tip.heading}. ${tip.body}. ${(tip.bullets || []).join('. ')}. ${tip.trap || ''}`;
                  const isSpeaking = speakingId === audioId;

                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-5 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                          {idx + 1}. {tip.heading}
                        </h4>
                        <button
                          type="button"
                          onClick={() => speakText(fullReadText, audioId)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 shrink-0 transition cursor-pointer ${
                            isSpeaking
                              ? 'bg-emerald-600 text-white'
                              : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {isSpeaking ? (
                            <>
                              <Square className="w-3 h-3 fill-current" /> Stop
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" /> Listen
                            </>
                          )}
                        </button>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {tip.body}
                      </p>

                      {tip.bullets && tip.bullets.length > 0 && (
                        <ul className="space-y-2">
                          {tip.bullets.map((b, bIdx) => (
                            <li
                              key={bIdx}
                              className="text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2.5"
                            >
                              <span className="text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">
                                •
                              </span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {tip.trap && (
                        <div className="mt-2 rounded-xl bg-amber-500/10 border border-amber-500/25 p-3.5 flex items-start gap-2.5">
                          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                          <p className="text-xs font-semibold text-amber-900 dark:text-amber-200 leading-relaxed">
                            {tip.trap}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
                <button
                  onClick={() => setActiveTipLesson(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const target = activeTipLesson;
                    setActiveTipLesson(null);
                    setActiveSessionLesson(target);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold flex items-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Start Drill
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// UNLIMITED LESSON PLAYER (OBJECTIVE + TILE BUILDER + SPOT-THE-TRAP)
// ============================================================================
function LessonRunner({ lesson, onRecordAnswer, onComplete, onExit }) {
  const steps = useMemo(() => {
    const list = [];
    // Present teaching notes before asking the learner to practise.
    (lesson.tips || []).forEach((tip, index) => {
      list.push({ kind: 'lesson', data: tip, lessonIndex: index });
    });
    (lesson.tileBuilders || []).forEach((tb) => {
      const bank = [...tb.answers, ...(tb.distractors || [])].sort(() => Math.random() - 0.5);
      list.push({ kind: 'tile', data: tb, shuffledBank: bank });
    });
    (lesson.questions || []).forEach((q) => {
      list.push({ kind: q.type === 'trap' ? 'trap' : 'mcq', data: q });
    });
    return list;
  }, [lesson]);

  const [stepIdx, setStepIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [selectedTiles, setSelectedTiles] = useState([]);
  const [status, setStatus] = useState('idle'); // 'idle' | 'correct' | 'wrong'
  const [combo, setCombo] = useState(0);

  const currentStep = steps[stepIdx];
  const progressPct = ((stepIdx + (status !== 'idle' ? 1 : 0)) / Math.max(1, steps.length)) * 100;

  if (!currentStep) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] dark:bg-slate-950 text-slate-900 dark:text-white flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 max-w-md w-full text-center space-y-4">
          <BookOpen className="w-12 h-12 text-violet-500 mx-auto" />
          <h2 className="text-2xl font-extrabold">No lesson content yet</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">This lesson has no notes or practice questions to display. Open Concept Notes or create the lesson again with study material.</p>
          <button onClick={onExit} className="w-full py-3 rounded-xl bg-violet-600 text-white font-bold cursor-pointer">Back to Lessons</button>
        </div>
      </div>
    );
  }

  const handleCheck = () => {
    if (status !== 'idle') return;
    let isCorrect = false;

    if (currentStep.kind === 'mcq') {
      isCorrect = selectedOption === currentStep.data.answerIndex;
      onRecordAnswer(isCorrect, currentStep.data);
    } else if (currentStep.kind === 'trap') {
      isCorrect = selectedOption === currentStep.data.isTrap;
      onRecordAnswer(isCorrect, currentStep.data);
    } else if (currentStep.kind === 'tile') {
      const expected = currentStep.data.answers;
      isCorrect =
        selectedTiles.length === expected.length &&
        expected.every((ans, idx) => selectedTiles[idx] === ans);
      onRecordAnswer(isCorrect, null);
    }

    if (isCorrect) {
      setStatus('correct');
      setCombo((c) => c + 1);
    } else {
      setStatus('wrong');
      setCombo(0);
    }
  };

  const handleNext = () => {
    if (stepIdx + 1 >= steps.length) {
      onComplete(lesson.xpReward);
    } else {
      setStepIdx((i) => i + 1);
      setSelectedOption(null);
      setSelectedTiles([]);
      setStatus('idle');
    }
  };

  const canCheck =
    currentStep.kind === 'tile'
      ? selectedTiles.length === currentStep.data.answers.length
      : selectedOption !== null;

  return (
    <div className="min-h-screen bg-[#FAF9F6] dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col">
      {/* Top Progress Bar */}
      <div className="max-w-2xl w-full mx-auto px-4 pt-6 pb-3 flex items-center gap-4">
        <button
          onClick={onExit}
          className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 font-bold text-lg p-1 cursor-pointer"
          title="Exit Drill"
        >
          ✕
        </button>
        <div className="flex-1 h-2.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-600 rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg">
          {combo > 1 ? `🔥 ${combo}x Streak` : 'Unlimited Mode'}
        </div>
      </div>

      {/* Main Question Area */}
      <div className="flex-1 max-w-2xl w-full mx-auto px-4 py-6 flex flex-col justify-center">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
          {currentStep.kind === 'lesson' ? 'Lesson Notes • Section ' + (currentStep.lessonIndex + 1) : currentStep.kind === 'tile' ? 'Tile Builder' : currentStep.kind === 'trap' ? 'Spot the Examiner Trap' : 'ICAN Objective Question'}
        </span>

        {currentStep.kind === 'lesson' && (
          <div className="bg-white dark:bg-slate-900 border border-violet-200 dark:border-violet-800 rounded-3xl p-6 space-y-4 shadow-sm">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{currentStep.data.heading}</h2>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed mt-2">{currentStep.data.body}</p>
            </div>
            {currentStep.data.bullets?.length > 0 && (
              <ul className="space-y-3">
                {currentStep.data.bullets.map((bullet, index) => (
                  <li key={index} className="flex gap-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed"><span className="text-violet-600 dark:text-violet-300 font-black">•</span><span>{bullet}</span></li>
                ))}
              </ul>
            )}
            {currentStep.data.trap && (
              <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-4">
                <div className="text-xs font-extrabold text-amber-800 dark:text-amber-200 mb-1">EXAMINER TIP</div>
                <p className="text-sm text-amber-900 dark:text-amber-100 leading-relaxed">{currentStep.data.trap}</p>
              </div>
            )}
          </div>
        )}

        {/* TILE BUILDER */}
        {currentStep.kind === 'tile' && (
          <div className="space-y-6">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {currentStep.data.prompt}
            </h2>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 text-lg font-semibold leading-loose flex flex-wrap items-center gap-2">
              {(() => {
                let blankIndex = 0;
                return currentStep.data.sentenceParts.map((part, idx) => {
                  if (part === '___') {
                    const currentBlank = blankIndex++;
                    const filledWord = selectedTiles[currentBlank];
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={status !== 'idle'}
                        onClick={() => {
                          if (filledWord) {
                            setSelectedTiles((prev) => prev.filter((_, i) => i !== currentBlank));
                          }
                        }}
                        className={`min-w-[115px] px-3.5 py-1 rounded-xl border font-bold text-sm transition cursor-pointer ${
                          filledWord
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-slate-50 dark:bg-slate-800 border-dashed border-slate-400 dark:border-slate-600 text-slate-400'
                        }`}
                      >
                        {filledWord || `Blank ${currentBlank + 1}`}
                      </button>
                    );
                  }
                  return <span key={idx}>{part}</span>;
                });
              })()}
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {currentStep.shuffledBank.map((word, idx) => {
                const isUsed = selectedTiles.includes(word);
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isUsed || status !== 'idle'}
                    onClick={() => {
                      if (selectedTiles.length < currentStep.data.answers.length) {
                        setSelectedTiles((prev) => [...prev, word]);
                      }
                    }}
                    className={`px-4 py-2 rounded-xl border font-bold text-sm transition cursor-pointer ${
                      isUsed
                        ? 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-300 dark:text-slate-700'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* MULTIPLE CHOICE */}
        {currentStep.kind === 'mcq' && (
          <div className="space-y-5">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
              {currentStep.data.question}
            </h2>
            <div className="space-y-2.5">
              {currentStep.data.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={status !== 'idle'}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full text-left p-4 rounded-2xl border font-semibold text-sm sm:text-base flex items-center gap-3.5 transition cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500/10 border-emerald-600 text-slate-900 dark:text-white'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg border flex items-center justify-center font-bold text-xs shrink-0 ${
                        isSelected
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-300 dark:border-slate-700 text-slate-500'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* SPOT THE EXAMINER TRAP */}
        {currentStep.kind === 'trap' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6">
              <p className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed">
                “{currentStep.data.statement}”
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3.5">
              {[
                { label: 'Solid Rule', val: false, icon: ShieldCheck },
                { label: 'Examiner Trap', val: true, icon: AlertTriangle },
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = selectedOption === item.val;
                return (
                  <button
                    key={item.label}
                    type="button"
                    disabled={status !== 'idle'}
                    onClick={() => setSelectedOption(item.val)}
                    className={`p-4 rounded-2xl border font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Explanation & Continue Bar */}
      <div
        className={`border-t p-5 transition-colors ${
          status === 'correct'
            ? 'bg-emerald-500/10 border-emerald-500/30'
            : status === 'wrong'
            ? 'bg-rose-500/10 border-rose-500/30'
            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
        }`}
      >
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {currentStep.kind === 'lesson' ? (
            <>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-300">Read this section, then continue • {stepIdx + 1} of {steps.length}</span>
              <button onClick={handleNext} className="w-full sm:w-auto px-7 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition cursor-pointer">
                {stepIdx + 1 >= steps.length ? 'Start Practice' : 'Continue'} <ArrowRight className="w-4 h-4 inline" />
              </button>
            </>
          ) : status === 'idle' ? (
            <>
              <span className="text-xs font-semibold text-slate-400">Question {Math.max(1, stepIdx + 1 - (lesson.tips || []).length)} of {Math.max(1, steps.length - (lesson.tips || []).length)}</span>
              <button disabled={!canCheck} onClick={handleCheck} className="w-full sm:w-auto px-7 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold text-sm transition cursor-pointer">Check Answer</button>
            </>
          ) : (
            <>
              <div className="flex items-start gap-3">
                {status === 'correct' ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <div
                    className={`font-extrabold text-base ${
                      status === 'correct'
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    {status === 'correct' ? 'Correct!' : 'Not quite — review this rule:'}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                    {currentStep.data.explanation}
                  </p>
                </div>
              </div>
              <button
                onClick={handleNext}
                className={`w-full sm:w-auto px-7 py-3 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 shrink-0 cursor-pointer ${
                  status === 'correct' ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-rose-600 hover:bg-rose-500'
                }`}
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// AI LESSON STUDIO ("PASTE NOTES / PAST QUESTIONS -> COMPLETE LESSON")
// ============================================================================
function AIStudioView({ onLessonCreated }) {
  const [paperId, setPaperId] = useState('blaw');
  const [unitName, setUnitName] = useState('Chapter 2 • Law of Contract');
  const [lessonTitle, setLessonTitle] = useState('');
  const [rawMaterial, setRawMaterial] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = ev.target?.result;
      if (typeof content === 'string') {
        setRawMaterial((prev) => (prev ? prev + '\n\n' + content : content));
        if (!lessonTitle) {
          setLessonTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '));
        }
      }
    };
    reader.readAsText(file);
  };

  const loadSampleMaterial = () => {
    setPaperId('blaw');
    setUnitName('Chapter 2 • Law of Contract');
    setLessonTitle('Offer, Invitation to Treat & Acceptance');
    setRawMaterial(
      `An offer is a definite promise to be bound on specific terms once accepted. It differs from an Invitation to Treat, which merely invites another party to make an offer.
Examples of Invitation to Treat:
1. Display of goods on shop shelves or windows (Pharmaceutical Society of GB v Boots Cash Chemists 1953; Fisher v Bell 1961).
2. Advertisements of bilateral contracts (Partridge v Crittenden 1968), whereas unilateral reward advertisements are offers (Carlill v Carbolic Smoke Ball Co 1893).
3. Auctioneer's request for bids (Payne v Cave 1789) - the bid is the offer, and the fall of the hammer is acceptance.
Acceptance must be unconditional and communicated to the offeror. Silence cannot constitute acceptance (Felthouse v Bindley 1862). Under the Postal Rule (Adams v Lindsell 1818), acceptance by post takes effect the moment a properly stamped and addressed letter is posted.`
    );
  };

  const buildLocalFallback = (text, title, unit, pId) => {
    const lines = text
      .split(/\n+|\.\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 20);
    const idBase = `custom-${Date.now()}`;

    return {
      id: idBase,
      paperId: pId,
      unit: unit || 'Custom Study Chapter',
      title: title || 'Custom ICAN Lesson',
      subtitle: 'Auto-generated from your uploaded study notes',
      xpReward: 65,
      isCustom: true,
      tips: [
        {
          heading: `Key Summary: ${title || 'Study Notes'}`,
          body: 'Structured highlights extracted from your notes:',
          bullets: lines.slice(0, 5),
          trap: 'Examiner Trap: Pay close attention to exact statutory dates, exceptions, and case names in your notes.',
        },
      ],
      flashcards: lines.slice(0, 5).map((s, i) => ({
        id: `${idBase}-fc-${i}`,
        paperId: pId,
        front: `Recall Concept #${i + 1}: Explain the rule concerning "${s.split(' ').slice(0, 5).join(' ')}..."`,
        back: s,
      })),
      pairs: lines.slice(0, 5).map((s, i) => {
        const words = s.split(' ');
        const mid = Math.min(4, Math.floor(words.length / 2));
        return {
          id: `${idBase}-p-${i}`,
          left: words.slice(0, mid).join(' '),
          right: words.slice(mid).join(' '),
        };
      }),
      tileBuilders: [],
      questions: lines.slice(0, 4).map((s, i) => ({
        id: `${idBase}-q-${i}`,
        paperId: pId,
        type: 'trap',
        statement: s,
        isTrap: false,
        explanation: `Verified directly from your study notes: "${s}"`,
      })),
    };
  };

  const handleGenerate = async () => {
    if (!rawMaterial.trim()) {
      setErrorMsg('Paste your study pack notes, handout text, or past questions first.');
      return;
    }
    setErrorMsg('');
    setIsGenerating(true);

    const finalTitle = lessonTitle.trim() || 'Custom ICAN Topic';
    const finalUnit = unitName.trim() || 'Custom Unit';
    const paperName = PAPERS.find((p) => p.id === paperId)?.name || 'ICAN Foundation';

    const systemPrompt = `You are an expert Nigerian ICAN Foundation tutor. Convert the user's raw study notes or past questions into a clean, structured Duolingo + LingoDeer style lesson for ${paperName}. Highlight exact Nigerian statutes, cases, dates, accounting concepts, and ICAN examiner traps.`;

    const userPrompt = `Convert this material into a complete lesson titled "${finalTitle}" under "${finalUnit}". Do not return empty arrays. Create at least 2 detailed teaching-note sections in tips, at least 4 useful flashcards, at least 4 matching pairs, and at least 4 practice questions. Include clear explanations and base every item on the supplied material. If the notes are short, create fewer items only when necessary, but always provide at least one teaching-note section and one practice question.

MATERIAL:
${rawMaterial.slice(0, 12000)}`;

    const payload = {
      contents: [{ parts: [{ text: userPrompt }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            subtitle: { type: 'STRING' },
            tips: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  heading: { type: 'STRING' },
                  body: { type: 'STRING' },
                  bullets: { type: 'ARRAY', items: { type: 'STRING' } },
                  trap: { type: 'STRING' },
                },
                required: ['heading', 'body', 'bullets', 'trap'],
              },
            },
            flashcards: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  front: { type: 'STRING' },
                  back: { type: 'STRING' },
                },
                required: ['front', 'back'],
              },
            },
            pairs: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  left: { type: 'STRING' },
                  right: { type: 'STRING' },
                },
                required: ['left', 'right'],
              },
            },
            tileBuilders: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  prompt: { type: 'STRING' },
                  sentenceParts: {
                    type: 'ARRAY',
                    items: { type: 'STRING' },
                  },
                  answers: {
                    type: 'ARRAY',
                    items: { type: 'STRING' },
                  },
                  distractors: {
                    type: 'ARRAY',
                    items: { type: 'STRING' },
                  },
                  explanation: { type: 'STRING' },
                },
                required: ['prompt', 'sentenceParts', 'answers', 'distractors', 'explanation'],
              },
            },
            questions: {
              type: 'ARRAY',
              items: {
                type: 'OBJECT',
                properties: {
                  question: { type: 'STRING' },
                  options: { type: 'ARRAY', items: { type: 'STRING' } },
                  answerIndex: { type: 'INTEGER' },
                  explanation: { type: 'STRING' },
                },
                required: ['question', 'options', 'answerIndex', 'explanation'],
              },
            },
          },
          required: ['subtitle', 'tips', 'flashcards', 'pairs', 'tileBuilders', 'questions'],
        },
      },
    };

    try {
      // The browser calls our Netlify Function. The Gemini API key stays server-side.
      const response = await fetch('/.netlify/functions/generate-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ payload }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result?.error || 'The AI service could not generate this lesson.');
      }
      const rawJsonText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawJsonText) throw new Error('Empty JSON');

      const parsed = JSON.parse(rawJsonText);
      const idBase = `ai-${Date.now()}`;

      onLessonCreated({
        id: idBase,
        paperId,
        unit: finalUnit,
        title: finalTitle,
        subtitle: parsed.subtitle || 'AI-Generated ICAN Lesson',
        xpReward: 70,
        isCustom: true,
        tips: parsed.tips || [],
        flashcards: (parsed.flashcards || []).map((fc, i) => ({
          id: `${idBase}-fc-${i}`,
          paperId,
          front: fc.front,
          back: fc.back,
        })),
        pairs: (parsed.pairs || []).map((p, i) => ({
          id: `${idBase}-p-${i}`,
          left: p.left,
          right: p.right,
        })),
        tileBuilders: (parsed.tileBuilders || []).map((tb, i) => ({
          id: `${idBase}-tb-${i}`,
          ...tb,
        })),
        questions: (parsed.questions || []).map((q, i) => ({
          id: `${idBase}-q-${i}`,
          paperId,
          type: 'mcq',
          question: q.question,
          options: q.options,
          answerIndex: q.answerIndex,
          explanation: q.explanation,
        })),
      });
    } catch (error) {
      // Keep a useful local fallback, but clearly tell the learner it was not AI-generated.
      onLessonCreated(buildLocalFallback(rawMaterial, finalTitle, finalUnit, paperId));
      setErrorMsg(`${error?.message || 'The AI connection is unavailable.'} A basic local revision set was created instead; it is not an AI-generated lesson.`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-violet-500/15 text-violet-700 dark:text-violet-300">
          Automatic Study Builder
        </span>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
          AI Lesson Studio
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Paste your ICAN notes, study pack paragraphs, or past questions below to create AI-generated revision notes, flashcards, matching pairs, and exam drills. A secure Gemini connection is required for AI generation.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
              ICAN Paper
            </label>
            <select
              value={paperId}
              onChange={(e) => setPaperId(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold focus:outline-none focus:border-emerald-500"
            >
              {PAPERS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
              Chapter / Unit
            </label>
            <input
              type="text"
              value={unitName}
              onChange={(e) => setUnitName(e.target.value)}
              placeholder="e.g., Chapter 2 • Law of Contract"
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
              Lesson Title
            </label>
            <input
              type="text"
              value={lessonTitle}
              onChange={(e) => setLessonTitle(e.target.value)}
              placeholder="e.g., Offer & Acceptance"
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Study Notes or Past Questions
          </span>
          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,.csv"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" /> Upload .TXT / .MD
            </button>
            <button
              type="button"
              onClick={loadSampleMaterial}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
            >
              Load Sample Contract Notes
            </button>
          </div>
        </div>

        <textarea
          rows={7}
          value={rawMaterial}
          onChange={(e) => setRawMaterial(e.target.value)}
          placeholder="Paste your ICAN textbook paragraphs, summary notes, or past exam questions here..."
          className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 focus:bg-white dark:focus:bg-slate-800 text-sm leading-relaxed focus:outline-none focus:border-emerald-500"
        />

        {errorMsg && (
          <div className="text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-500/10 px-4 py-2.5 rounded-xl">
            {errorMsg}
          </div>
        )}

        <button
          disabled={isGenerating}
          onClick={handleGenerate}
          className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition cursor-pointer"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Generating Concept Notes, Cards & Drills...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Generate Complete Lesson
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// CALM MINI-GAMES (MATCH MADNESS + SPOT-THE-TRAP BLITZ)
// ============================================================================
function GamesView({
  allPairs,
  allQuestions,
  highScoreMatch,
  highScoreTrap,
  onRecordMiss,
  onFinishGame,
}) {
  const [activeGame, setActiveGame] = useState(null); // null | 'match' | 'trap'
  const [paperFilter, setPaperFilter] = useState('all');
  const [timedMatch, setTimedMatch] = useState(false); // Calm untimed default, toggleable 60s

  if (activeGame === 'match') {
    const filtered =
      paperFilter === 'all' ? allPairs : allPairs.filter((p) => p.paperId === paperFilter);
    const pool = filtered.length >= 4 ? filtered : allPairs;
    return (
      <MatchMadnessGame
        pairsPool={pool}
        timed={timedMatch}
        onExit={() => setActiveGame(null)}
        onComplete={(score, xp) => {
          onFinishGame('match', score, xp);
          setActiveGame(null);
        }}
      />
    );
  }

  if (activeGame === 'trap') {
    const trapOnly = allQuestions.filter((q) => q.type === 'trap');
    const filtered =
      paperFilter === 'all' ? trapOnly : trapOnly.filter((q) => q.paperId === paperFilter);
    const pool = filtered.length >= 3 ? filtered : trapOnly;
    return (
      <SpotTheTrapGame
        questionsPool={pool}
        onRecordMiss={onRecordMiss}
        onExit={() => setActiveGame(null)}
        onComplete={(score, xp) => {
          onFinishGame('trap', score, xp);
          setActiveGame(null);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Focused Study Games
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Build fast recall on dates, maxims, and examiner traps without distracting clutter.
        </p>

        {/* Subject Filter */}
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <button
            onClick={() => setPaperFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
              paperFilter === 'all'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            All Subjects
          </button>
          {PAPERS.map((p) => (
            <button
              key={p.id}
              onClick={() => setPaperFilter(p.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                paperFilter === p.id
                  ? `${p.pillBg} border-transparent`
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {p.short}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Game 1: Match Madness */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-sky-500/15 text-sky-700 dark:text-sky-300">
                Pairing Drill
              </span>
              <span className="text-xs font-bold text-slate-400">Best: {highScoreMatch}</span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-3">
              Match Madness
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Pair legal dates to statutes, maxims to meanings, and accounting terms to definitions.
            </p>

            {/* Calm vs Timed Toggle */}
            <label className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={timedMatch}
                onChange={(e) => setTimedMatch(e.target.checked)}
                className="accent-emerald-600 w-4 h-4"
              />
              Enable 60-second countdown timer
            </label>
          </div>

          <button
            onClick={() => setActiveGame('match')}
            className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            Start Match Madness
          </button>
        </div>

        {/* Game 2: Spot the Examiner Trap */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300">
                Examiner Trick Detector
              </span>
              <span className="text-xs font-bold text-slate-400">Best: {highScoreTrap}</span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white mt-3">
              Spot-the-Trap Challenge
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Read an ICAN-style statement and decide whether it is a <strong>Solid Rule</strong> or an <strong>Examiner Trap</strong>.
            </p>
          </div>

          <button
            onClick={() => setActiveGame('trap')}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            Start Trap Challenge
          </button>
        </div>
      </div>
    </div>
  );
}

// Match Madness Sub-Game
function MatchMadnessGame({ pairsPool, timed, onExit, onComplete }) {
  const [timeLeft, setTimeLeft] = useState(60);
  const [roundsDone, setRoundsDone] = useState(0);
  const [score, setScore] = useState(0);
  const [roundPairs, setRoundPairs] = useState([]);
  const [leftItems, setLeftItems] = useState([]);
  const [rightItems, setRightItems] = useState([]);
  const [selectedLeft, setSelectedLeft] = useState(null);
  const [selectedRight, setSelectedRight] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [wrongFlash, setWrongFlash] = useState(false);

  const loadRound = () => {
    const picked = [...pairsPool].sort(() => Math.random() - 0.5).slice(0, 5);
    setRoundPairs(picked);
    setLeftItems([...picked].sort(() => Math.random() - 0.5));
    setRightItems([...picked].sort(() => Math.random() - 0.5));
    setMatchedIds([]);
    setSelectedLeft(null);
    setSelectedRight(null);
  };

  useEffect(() => {
    loadRound();
  }, []);

  useEffect(() => {
    if (!timed || timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [timed, timeLeft]);

  useEffect(() => {
    if (selectedLeft && selectedRight) {
      if (selectedLeft === selectedRight) {
        const nextMatched = [...matchedIds, selectedLeft];
        setMatchedIds(nextMatched);
        setScore((s) => s + 100);
        setSelectedLeft(null);
        setSelectedRight(null);
        if (nextMatched.length === roundPairs.length) {
          setRoundsDone((r) => r + 1);
          if (!timed && roundsDone + 1 >= 2) {
            // In untimed mode, complete cleanly after 2 full boards
            setTimeout(() => {
              onComplete(score + 100, 45);
            }, 400);
          } else {
            setTimeout(loadRound, 350);
          }
        }
      } else {
        setWrongFlash(true);
        setTimeout(() => {
          setSelectedLeft(null);
          setSelectedRight(null);
          setWrongFlash(false);
        }, 350);
      }
    }
  }, [selectedLeft, selectedRight]);

  if (timed && timeLeft <= 0) {
    const xp = Math.max(25, Math.min(75, Math.round(score / 25)));
    return (
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4 max-w-md mx-auto">
        <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
        <h3 className="text-2xl font-extrabold">Time’s Up!</h3>
        <p className="text-sm text-slate-500">Final Score: {score} pts</p>
        <button
          onClick={() => onComplete(score, xp)}
          className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold cursor-pointer"
        >
          Claim +{xp} XP
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <button onClick={onExit} className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer">
          ← Back
        </button>
        <div className="flex items-center gap-3 text-xs font-bold">
          <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
            Score: {score}
          </span>
          {timed ? (
            <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              ⏱ {timeLeft}s
            </span>
          ) : (
            <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              Board {roundsDone + 1} of 2
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        <div className="space-y-2.5">
          {leftItems.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedLeft === item.id;
            return (
              <button
                key={item.id}
                disabled={isMatched}
                onClick={() => setSelectedLeft(item.id)}
                className={`w-full p-3.5 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  isMatched
                    ? 'opacity-35 border-emerald-500/30 bg-emerald-500/5'
                    : isSelected
                    ? wrongFlash
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-sky-600 text-white border-sky-600'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-sky-500'
                }`}
              >
                {item.left}
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {rightItems.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedRight === item.id;
            return (
              <button
                key={item.id}
                disabled={isMatched}
                onClick={() => setSelectedRight(item.id)}
                className={`w-full p-3.5 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  isMatched
                    ? 'opacity-35 border-emerald-500/30 bg-emerald-500/5'
                    : isSelected
                    ? wrongFlash
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-sky-600 text-white border-sky-600'
                    : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-sky-500'
                }`}
              >
                {item.right}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Spot-the-Trap Sub-Game
function SpotTheTrapGame({ questionsPool, onRecordMiss, onExit, onComplete }) {
  const deck = useMemo(
    () => [...questionsPool].sort(() => Math.random() - 0.5).slice(0, 6),
    [questionsPool]
  );
  const [idx, setIdx] = useState(0);
  const [choice, setChoice] = useState(null);
  const [score, setScore] = useState(0);

  const q = deck[idx];
  if (!q) {
    return (
      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4">
        <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
        <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">No trap questions available</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">Add or select a subject with examiner-trap questions, then try this challenge again.</p>
        <button onClick={onExit} className="px-5 py-2.5 rounded-xl bg-violet-600 text-white font-bold">Back to Games</button>
      </div>
    );
  }

  const isCorrect = choice === q.isTrap;

  const handleSelect = (val) => {
    if (choice !== null) return;
    setChoice(val);
    if (val === q.isTrap) {
      setScore((s) => s + 100);
    } else {
      onRecordMiss(q);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= deck.length) {
      onComplete(score, Math.max(25, Math.round(score / 12)));
    } else {
      setIdx((i) => i + 1);
      setChoice(null);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <button onClick={onExit} className="text-xs font-bold text-slate-500 cursor-pointer">
          ← Back
        </button>
        <span className="text-xs font-bold text-slate-500">
          Statement {idx + 1} of {deck.length} • Score: {score}
        </span>
      </div>

      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
        <p className="text-base sm:text-lg font-bold leading-relaxed text-slate-900 dark:text-slate-100">“{q.statement}”</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          disabled={choice !== null}
          onClick={() => handleSelect(false)}
          className={`p-4 rounded-2xl border font-bold text-sm flex items-center justify-center gap-2 cursor-pointer ${
            choice === false
              ? 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100'
          }`}
        >
          <ShieldCheck className="w-4 h-4" /> Solid Rule
        </button>
        <button
          disabled={choice !== null}
          onClick={() => handleSelect(true)}
          className={`p-4 rounded-2xl border font-bold text-sm flex items-center justify-center gap-2 cursor-pointer ${
            choice === true
              ? 'bg-amber-600 text-white border-amber-600'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100'
          }`}
        >
          <AlertTriangle className="w-4 h-4" /> Examiner Trap
        </button>
      </div>

      {choice !== null && (
        <div
          className={`p-4 rounded-2xl border ${
            isCorrect
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
          }`}
        >
          <div className="font-extrabold text-sm">
            {isCorrect ? 'Spot on!' : 'Caught by the examiner trap!'}
          </div>
          <p className="text-xs sm:text-sm mt-1">{q.explanation}</p>
          <div className="mt-3 flex justify-end">
            <button
              onClick={handleNext}
              className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold cursor-pointer"
            >
              {idx + 1 >= deck.length ? 'Finish' : 'Next →'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// SMART SPACED-REPETITION FLASHCARDS WITH AUDIO
// ============================================================================
function FlashcardsView({ cards, srsData, speakingId, onSpeak, onRateCard, onGoToStudio }) {
  const [filterPaper, setFilterPaper] = useState('all');
  const [onlyDue, setOnlyDue] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [index, setIndex] = useState(0);

  const now = Date.now();
  const filteredCards = useMemo(() => {
    return cards.filter((c) => {
      if (filterPaper !== 'all' && c.paperId !== filterPaper) return false;
      if (onlyDue) {
        const meta = srsData[c.id];
        if (meta && meta.nextReview > now) return false;
      }
      return true;
    });
  }, [cards, filterPaper, onlyDue, srsData, now]);

  const currentCard = filteredCards[index % Math.max(1, filteredCards.length)];

  const handleRate = (rating) => {
    if (!currentCard) return;
    onRateCard(currentCard.id, rating);
    setFlipped(false);
    setIndex((i) => i + 1);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => {
              setFilterPaper('all');
              setIndex(0);
              setFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
              filterPaper === 'all'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            All ({cards.length})
          </button>
          {PAPERS.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setFilterPaper(p.id);
                setIndex(0);
                setFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                filterPaper === p.id
                  ? `${p.pillBg} border-transparent`
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {p.short}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={onlyDue}
            onChange={(e) => {
              setOnlyDue(e.target.checked);
              setIndex(0);
              setFlipped(false);
            }}
            className="accent-emerald-600 w-4 h-4"
          />
          Due Only
        </label>
      </div>

      {!currentCard ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
          <h3 className="text-lg font-extrabold">All Due Cards Reviewed!</h3>
          <p className="text-sm text-slate-500">
            Uncheck "Due Only" to browse all cards or add more in AI Studio.
          </p>
          <button
            onClick={onGoToStudio}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
          >
            Go to AI Studio
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
            <span>
              Card {(index % filteredCards.length) + 1} of {filteredCards.length} •{' '}
              {currentCard.lessonTitle}
            </span>
            <button
              type="button"
              onClick={() =>
                onSpeak(
                  flipped ? currentCard.back : currentCard.front,
                  `${currentCard.id}-${flipped ? 'b' : 'f'}`
                )
              }
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-500 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              {speakingId === `${currentCard.id}-${flipped ? 'b' : 'f'}` ? 'Playing...' : 'Listen'}
            </button>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className={`min-h-[250px] rounded-3xl border p-8 flex flex-col items-center justify-center text-center cursor-pointer transition select-none ${
              flipped
                ? 'bg-emerald-500/10 border-emerald-500/40'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
              {flipped ? 'Answer' : 'Prompt • Tap to Flip'}
            </span>
            <p className="text-lg sm:text-xl font-bold whitespace-pre-line leading-relaxed">
              {flipped ? currentCard.back : currentCard.front}
            </p>
          </div>

          {flipped ? (
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'again', label: 'Again', sub: 'Now', cls: 'bg-rose-600 text-white' },
                { id: 'hard', label: 'Hard', sub: '1 day', cls: 'bg-amber-600 text-white' },
                { id: 'good', label: 'Good', sub: '2+ days', cls: 'bg-sky-600 text-white' },
                { id: 'easy', label: 'Easy', sub: '4+ days', cls: 'bg-emerald-600 text-white' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => handleRate(btn.id)}
                  className={`py-2.5 px-2 rounded-xl font-bold text-xs flex flex-col items-center cursor-pointer ${btn.cls}`}
                >
                  <span>{btn.label}</span>
                  <span className="text-[10px] opacity-80 font-normal">{btn.sub}</span>
                </button>
              ))}
            </div>
          ) : (
            <button
              onClick={() => setFlipped(true)}
              className="w-full py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm cursor-pointer"
            >
              Flip Card
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// EXAM VAULT (CHEAT SHEETS, MISSED QUESTIONS, BRAIN DUMP & JSON BACKUP)
// ============================================================================
function VaultView({
  missedQuestions,
  gapLogs,
  stats,
  lessons,
  srsData,
  onAddGapLog,
  onDeleteGapLog,
  onResolveMiss,
  onRecordMiss,
  onCompleteReview,
  onImportBackup,
}) {
  const [subTab, setSubTab] = useState('cheatsheet'); // 'cheatsheet' | 'mistakes' | 'braindump' | 'backup'
  const [reviewingMistakes, setReviewingMistakes] = useState(false);
  const [brainText, setBrainText] = useState('');
  const [brainPaper, setBrainPaper] = useState('blaw');
  const [brainTopic, setBrainTopic] = useState('');
  const [gapNote, setGapNote] = useState('');
  const [timerSec, setTimerSec] = useState(180);
  const [timerRunning, setTimerRunning] = useState(false);
  const importRef = useRef(null);

  useEffect(() => {
    if (!timerRunning || timerSec <= 0) return;
    const id = setInterval(() => setTimerSec((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [timerRunning, timerSec]);

  const handleExportBackup = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      stats,
      lessons,
      srsData,
      missedQuestions,
      gapLogs,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ICANQuest-Backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target?.result);
        onImportBackup(parsed);
      } catch {}
    };
    reader.readAsText(file);
  };

  if (reviewingMistakes && missedQuestions.length > 0) {
    return (
      <MistakeReviewRunner
        questions={missedQuestions}
        onResolveMiss={onResolveMiss}
        onRecordMiss={onRecordMiss}
        onExit={() => setReviewingMistakes(false)}
        onComplete={(xp) => {
          onCompleteReview(xp);
          setReviewingMistakes(false);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Clean Sub-Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'cheatsheet', label: 'Cheat Sheets & Mnemonics' },
          { id: 'mistakes', label: `Missed Questions (${missedQuestions.length})` },
          { id: 'braindump', label: 'Closed-Book Brain Dump' },
          { id: 'backup', label: 'Backup & Restore' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setSubTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
              subTab === t.id
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. CHEAT SHEETS */}
      {subTab === 'cheatsheet' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/15 px-2.5 py-0.5 rounded-full">
              Business Law Milestones
            </span>
            <h3 className="text-lg font-extrabold">Key Historical Dates</h3>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <strong className="text-slate-900 dark:text-white">1615:</strong> <em>Earl of Oxford’s Case</em> — Equity prevails over Common Law.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">1863:</strong> <em>Ordinance 3 of 1863</em> — First introduced English law into Lagos Colony.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">1 Jan 1900:</strong> Cutoff date for Statutes of General Application (SOGA).
              </li>
              <li>
                <strong className="text-slate-900 dark:text-white">1900 – 1 Oct 1960:</strong> English Parliament laws made specifically for Nigeria (Criminal Code, Penal Code, Independence Act 1960).
              </li>
            </ul>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-3">
            <span className="text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-500/15 px-2.5 py-0.5 rounded-full">
              12 Maxims Mnemonic
            </span>
            <h3 className="text-lg font-extrabold">N-C-D-F-E-D-E-S-D-I-F-A</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 italic">
              “New Clients Demand Fairness; Every Decision Ensures Solid Dealings, Increasing Future Assurance.”
            </p>
            <div className="grid grid-cols-2 gap-1.5 text-xs text-slate-700 dark:text-slate-300 pt-1">
              <span>• <strong>N</strong>o wrong without remedy</span>
              <span>• <strong>C</strong>lean hands</span>
              <span>• <strong>D</strong>o equity</span>
              <span>• <strong>F</strong>irst in time prevails</span>
              <span>• <strong>E</strong>quity follows the law</span>
              <span>• <strong>D</strong>elay defeats equity</span>
              <span>• <strong>E</strong>quality is equity</span>
              <span>• <strong>S</strong>ubstance over form</span>
              <span>• <strong>D</strong>one what ought to be done</span>
              <span>• <strong>I</strong>ntention imputed</span>
              <span>• <strong>F</strong>irst in time (equal equities)</span>
              <span>• <strong>A</strong>cts in personam</span>
            </div>
          </div>
        </div>
      )}

      {/* 2. MISSED QUESTIONS BANK */}
      {subTab === 'mistakes' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h3 className="text-lg font-extrabold">Missed-Questions Review</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Any question you miss during drills is automatically collected here until you answer it correctly.
          </p>
          {missedQuestions.length === 0 ? (
            <div className="py-6 text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              No missed questions right now—your record is spotless!
            </div>
          ) : (
            <button
              onClick={() => setReviewingMistakes(true)}
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm cursor-pointer"
            >
              Retry {missedQuestions.length} Missed Questions
            </button>
          )}
        </div>
      )}

      {/* 3. CLOSED-BOOK BRAIN DUMP & GAP LOG */}
      {subTab === 'braindump' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold">3-Minute Closed-Book Brain Dump</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Write everything you remember on a chapter before checking your notes, then log what you missed.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                  ⏱ {Math.floor(timerSec / 60)}:{String(timerSec % 60).padStart(2, '0')}
                </span>
                <button
                  onClick={() => setTimerRunning((r) => !r)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                >
                  {timerRunning ? 'Pause' : 'Start'}
                </button>
                <button
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerSec(180);
                  }}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <textarea
              rows={4}
              value={brainText}
              onChange={(e) => setBrainText(e.target.value)}
              placeholder="Recall dates, maxims, accounting rules, or definitions from memory..."
              className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm focus:outline-none focus:border-emerald-500"
            />

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="text-xs font-bold text-slate-500">Log Any Gaps You Forgot:</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <select
                  value={brainPaper}
                  onChange={(e) => setBrainPaper(e.target.value)}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                >
                  {PAPERS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={brainTopic}
                  onChange={(e) => setBrainTopic(e.target.value)}
                  placeholder="Topic (e.g., SOGA Dates)"
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                />
                <input
                  type="text"
                  value={gapNote}
                  onChange={(e) => setGapNote(e.target.value)}
                  placeholder="What I forgot to review..."
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                />
              </div>
              <button
                disabled={!gapNote.trim()}
                onClick={() => {
                  onAddGapLog({
                    id: `gap-${Date.now()}`,
                    paperId: brainPaper,
                    topic: brainTopic.trim() || 'Study Note',
                    note: gapNote.trim(),
                    date: new Date().toLocaleDateString(),
                  });
                  setGapNote('');
                  setBrainTopic('');
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Save to Gap Log
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {gapLogs.map((g) => (
              <div
                key={g.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex items-start justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-bold text-slate-400">
                    {PAPERS.find((p) => p.id === g.paperId)?.short} • {g.topic} • {g.date}
                  </div>
                  <p className="text-sm mt-1">{g.note}</p>
                </div>
                <button
                  onClick={() => onDeleteGapLog(g.id)}
                  className="text-slate-400 hover:text-rose-500 p-1 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. JSON BACKUP & RESTORE */}
      {subTab === 'backup' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4 max-w-xl">
          <h3 className="text-lg font-extrabold">Export & Restore Study Data</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Download a JSON backup of all your AI-generated lessons, flashcards, XP, and gap logs so you can restore them on any device.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              onClick={handleExportBackup}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" /> Download Backup (.json)
            </button>

            <input
              ref={importRef}
              type="file"
              accept=".json"
              onChange={handleImportFile}
              className="hidden"
            />
            <button
              onClick={() => importRef.current?.click()}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer"
            >
              <Upload className="w-4 h-4" /> Import Backup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Missed Questions Review Runner
function MistakeReviewRunner({ questions, onResolveMiss, onRecordMiss, onExit, onComplete }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [fixedCount, setFixedCount] = useState(0);

  const q = questions[idx];
  if (!q) return null;

  const isCorrect = q.type === 'trap' ? selected === q.isTrap : selected === q.answerIndex;

  const handleCheck = () => {
    setChecked(true);
    if (isCorrect) {
      setFixedCount((c) => c + 1);
      onResolveMiss(q.id);
    } else {
      onRecordMiss(q);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= questions.length) {
      onComplete(fixedCount * 15 + 15);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
      setChecked(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <button onClick={onExit} className="text-xs font-bold text-slate-500 cursor-pointer">
          ← Exit Review
        </button>
        <span className="text-xs font-bold text-slate-500">
          Review {idx + 1} of {questions.length}
        </span>
      </div>

      {q.type === 'trap' ? (
        <div className="space-y-4">
          <p className="text-base font-bold">“{q.statement}”</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Solid Rule', val: false },
              { label: 'Examiner Trap', val: true },
            ].map((opt) => (
              <button
                key={opt.label}
                disabled={checked}
                onClick={() => setSelected(opt.val)}
                className={`p-3.5 rounded-xl border font-bold text-sm cursor-pointer ${
                  selected === opt.val
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-base font-bold">{q.question}</p>
          <div className="space-y-2">
            {q.options.map((opt, i) => (
              <button
                key={i}
                disabled={checked}
                onClick={() => setSelected(i)}
                className={`w-full text-left p-3.5 rounded-xl border text-sm font-semibold cursor-pointer ${
                  selected === i
                    ? 'bg-emerald-500/10 border-emerald-600'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                {String.fromCharCode(65 + i)}. {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {checked && (
        <div
          className={`p-4 rounded-2xl border text-xs sm:text-sm ${
            isCorrect
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
          }`}
        >
          <div className="font-bold">{isCorrect ? 'Cleared from Missed Bank!' : 'Still tricky — review explanation:'}</div>
          <p className="mt-1">{q.explanation}</p>
        </div>
      )}

      <div className="flex justify-end">
        {!checked ? (
          <button
            disabled={selected === null}
            onClick={handleCheck}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 disabled:opacity-40 text-white font-bold text-sm cursor-pointer"
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-sm cursor-pointer"
          >
            {idx + 1 >= questions.length ? 'Finish Review' : 'Next →'}
          </button>
        )}
      </div>
    </div>
  );
}