import { AppState, CategoryName, ComputedStats, LanguageCode, ModuleId } from '../types';

export const STORE_KEY = 'financial_bot_shark_v1';

export const CATEGORIES: CategoryName[] = [
  'Food',
  'Rent',
  'Transport',
  'Bills',
  'Shopping',
  'Education',
  'Entertainment',
  'Health',
];

export const CAT_KN: Record<CategoryName, string> = {
  Food: 'ಆಹಾರ',
  Rent: 'ಬಾಡಿಗೆ',
  Transport: 'ಪ್ರಯಾಣ',
  Bills: 'ಬಿಲ್‌ಗಳು',
  Shopping: 'ಶಾಪಿಂಗ್',
  Education: 'ಶಿಕ್ಷಣ',
  Entertainment: 'ಮನರಂಜನೆ',
  Health: 'ಆರೋಗ್ಯ',
};

export const CHART_COLORS = [
  '#000000',
  '#B2FCE3',
  '#4F635D',
  '#9AB0A9',
  '#D0D9D7',
  '#D92D4E',
  '#2A3330',
  '#70847E',
];

export const MODULE_TITLES: Record<ModuleId, string> = {
  dashboard: '01 / DASHBOARD',
  chatbot: '02 / AI CHATBOT',
  budget: '03 / BUDGET PLANNER',
  expenses: '04 / EXPENSE TRACKER',
  savings: '05 / SAVINGS & GOALS',
  education: '06 / EDUCATION HUB',
};

export const OFFICIAL_PORTALS = [
  { name: 'RBI Kehta Hai', desc: 'Fraud awareness & safety', url: 'https://rbikehtahai.rbi.org.in/' },
  { name: 'SEBI Investor', desc: 'Mutual funds & SIP guides', url: 'https://investor.sebi.gov.in/' },
  { name: 'Income Tax India', desc: 'e-Filing & tax slabs', url: 'https://www.incometax.gov.in/' },
  { name: 'NPCI UPI', desc: 'Digital payments & UPI', url: 'https://www.npci.org.in/' },
  { name: 'DigiLocker', desc: 'Secure financial documents', url: 'https://www.digilocker.gov.in/' },
  { name: 'EPFO Portal', desc: 'Provident fund & passbook', url: 'https://www.epfindia.gov.in/' },
  { name: 'Jan Suraksha', desc: 'Govt insurance schemes', url: 'https://jansuraksha.gov.in/' },
  { name: 'PFRDA / NPS', desc: 'National Pension System', url: 'https://www.pfrda.org.in/' },
];

export const EDU_LESSONS = [
  {
    cat: 'Budgeting',
    enT: '50/30/20 Budget Rule',
    knT: '50/30/20 ಬಜೆಟ್ ನಿಯಮ',
    enS: 'Split income into Needs (50%), Wants (30%), and Savings (20%) immediately after getting paid.',
    knS: 'ಆದಾಯ ಬಂದ ತಕ್ಷಣ 50% ಅಗತ್ಯಗಳಿಗೆ, 30% ಆಸೆಗಳಿಗೆ ಮತ್ತು 20% ಉಳಿತಾಯಕ್ಕೆ ಹಂಚಿ.',
    enTip: ['Track fixed bills first', 'Automate 20% savings on day 1', 'Review wants every Sunday'],
    knTip: ['ಮೊದಲು ಸ್ಥಿರ ಬಿಲ್‌ಗಳನ್ನು ದಾಖಲಿಸಿ', 'ಮೊದಲ ದಿನವೇ 20% ಉಳಿತಾಯ ಮಾಡಿ', 'ಪ್ರತಿ ವಾರ ಆಸೆಗಳ ಖರ್ಚು ಪರಿಶೀಲಿಸಿ'],
  },
  {
    cat: 'Saving',
    enT: 'Emergency Fund Setup',
    knT: 'ತುರ್ತು ನಿಧಿ ಯೋಜನೆ',
    enS: 'Build 3–6 months of essential expenses in a liquid savings account before risky investing.',
    knS: 'ಅಪಾಯಕಾರಿ ಹೂಡಿಕೆಗೆ ಮುನ್ನ 3–6 ತಿಂಗಳ ಅಗತ್ಯ ಖರ್ಚುಗಳ ತುರ್ತು ನಿಧಿ ರಚಿಸಿ.',
    enTip: ['Calculate essential monthly cost', 'Multiply by 6 for full safety', 'Keep separate from daily UPI'],
    knTip: ['ಮಾಸಿಕ ಅಗತ್ಯ ಖರ್ಚು ಲೆಕ್ಕ ಹಾಕಿ', '6 ರಿಂದ ಗುಣಿಸಿ ಗುರಿ ಇಡಿ', 'ದೈನಂದಿನ UPI ಖಾತೆಯಿಂದ ಪ್ರತ್ಯೇಕವಾಗಿಡಿ'],
  },
  {
    cat: 'Investing',
    enT: 'SIP & Compounding',
    knT: 'SIP ಮತ್ತು ಚಕ್ರಬಡ್ಡಿ',
    enS: 'Invest a fixed sum monthly into diversified index funds to benefit from rupee-cost averaging.',
    knS: 'ಪ್ರತಿ ತಿಂಗಳು ನಿಗದಿತ ಮೊತ್ತವನ್ನು ಹೂಡಿಕೆ ಮಾಡಿ ಚಕ್ರಬಡ್ಡಿಯ ಲಾಭ ಪಡೆಯಿರಿ.',
    enTip: ['Start small, stay consistent', 'Use Rule of 72 (72 ÷ rate)', 'Think in 5–10 year horizons'],
    knTip: ['ಸಣ್ಣ ಮೊತ್ತದಿಂದ ಸ್ಥಿರವಾಗಿ ಪ್ರಾರಂಭಿಸಿ', '72 ರ ನಿಯಮ ಬಳಸಿ', '5–10 ವರ್ಷಗಳ ಗುರಿ ಇರಲಿ'],
  },
  {
    cat: 'Credit & Tax',
    enT: 'Income Tax & 80C Basics',
    knT: 'ಆದಾಯ ತೆರಿಗೆ & 80C',
    enS: 'Understand the New vs Old tax regime and common deductions like PPF, ELSS, and EPF.',
    knS: 'ಹೊಸ ಮತ್ತು ಹಳೆಯ ತೆರಿಗೆ ಪದ್ಧತಿ ಹಾಗೂ PPF, ELSS, EPF ಕಡಿತಗಳನ್ನು ತಿಳಿಯಿರಿ.',
    enTip: ['Check annual TDS statement', 'Keep digital proofs in DigiLocker', 'File ITR before July 31'],
    knTip: ['ವಾರ್ಷಿಕ TDS ಪರಿಶೀಲಿಸಿ', 'DigiLocker ನಲ್ಲಿ ದಾಖಲೆ ಉಳಿಸಿ', 'ಜುಲೈ 31 ರೊಳಗೆ ITR ಸಲ್ಲಿಸಿ'],
  },
  {
    cat: 'Safety',
    enT: 'UPI & Scam Protection',
    knT: 'UPI ಮತ್ತು ವಂಚನೆ ತಡೆ',
    enS: 'Remember: a UPI PIN is only required to SEND money, never to receive a refund or prize.',
    knS: 'ನೆನಪಿಡಿ: ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ UPI PIN ಬೇಕು, ಪಡೆಯಲು ಎಂದಿಗೂ ಬೇಡ.',
    enTip: ['Never share OTP or PIN', 'Verify QR receiver name', 'Call 1930 for cyber fraud'],
    knTip: ['OTP / PIN ಯಾರಿಗೂ ನೀಡಬೇಡಿ', 'QR ಹೆಸರನ್ನು ಪರಿಶೀಲಿಸಿ', 'ವಂಚನೆಗೆ 1930 ಗೆ ಕರೆ ಮಾಡಿ'],
  },
  {
    cat: 'Saving',
    enT: 'High-Yield Short Goals',
    knT: 'ಅಲ್ಪಾವಧಿ ಉಳಿತಾಯ ಗುರಿಗಳು',
    enS: 'Match 1–2 year goals like a laptop or certification to Recurring Deposits (RD) or FDs.',
    knS: 'ಲ್ಯಾಪ್‌ಟಾಪ್ ಅಥವಾ ಕೋರ್ಸ್‌ಗಳಂತಹ ಅಲ್ಪಾವಧಿ ಗುರಿಗಳಿಗೆ RD ಅಥವಾ FD ಬಳಸಿ.',
    enTip: ['Avoid equity for < 2 yr goals', 'Split goals into milestones', 'Automate monthly deposits'],
    knTip: ['2 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಗುರಿಗೆ RD/FD ಬಳಸಿ', 'ಗುರಿಗಳನ್ನು ಸಣ್ಣ ಹಂತಗಳಾಗಿ ವಿಭಜಿಸಿ', 'ಮಾಸಿಕ ಜಮಾವಣೆ ಸ್ವಯಂಚಾಲಿತಗೊಳಿಸಿ'],
  },
];

export const SUGGESTED_QUESTIONS: Record<LanguageCode, string[]> = {
  en: [
    'Summarize my budget health',
    'Apply 50/30/20 rule',
    'How to save ₹10,000/month?',
    'Emergency fund target',
    'SIP vs FD comparison',
    'Tips to reduce Food spend',
  ],
  kn: [
    'ನನ್ನ ಬಜೆಟ್ ಸಾರಾಂಶ ನೀಡಿ',
    '50/30/20 ನಿಯಮ ಅನ್ವಯಿಸಿ',
    '₹10,000 ಉಳಿಸುವುದು ಹೇಗೆ?',
    'ತುರ್ತು ನಿಧಿ ಗುರಿ ಎಷ್ಟು?',
    'SIP ಮತ್ತು FD ಹೋಲಿಕೆ',
    'ಆಹಾರದ ಖರ್ಚು ಕಡಿಮೆ ಮಾಡಿ',
  ],
};

export const I18N = {
  en: {
    navSectionModules: 'Core Modules',
    navSectionSystem: 'Documentation',
    navDashboard: 'Dashboard',
    navChatbot: 'AI Chatbot',
    navBudget: 'Budget Planner',
    navExpenses: 'Expense Tracker',
    navSavings: 'Savings & Goals',
    navEducation: 'Education Hub',
    navArch: 'Architecture & API',
    ctaExpense: 'Expense',
    mh01: '01 / OVERVIEW',
    mh02: '02 / AI CHATBOT',
    mh03: '03 / BUDGET PLANNER',
    mh04: '04 / EXPENSE TRACKER',
    mh05: '05 / SAVINGS & GOALS',
    mh06: '06 / EDUCATION',
    heroTitle1: 'Control Your',
    heroSticker: 'Finances',
    heroTitle2: 'With AI Clarity.',
    btnAskBot: 'Ask AI Bot',
    btnAdjustBudget: 'Adjust Budget',
    cardHealth: 'Financial Health',
    cardHealthSub: 'Live ratio of budget, savings & spend',
    cardRemaining: 'Remaining Budget',
    cardBudget: 'Monthly Budget',
    incomeLbl: 'Income',
    cardExpenses: 'Total Expenses',
    savingsRateLbl: 'Net Savings Rate',
    chartBarTitle: 'Budget vs Actual Spend',
    currencyTag: 'INR (₹)',
    chartDoughnutTitle: 'Category Split',
    recentTxTitle: 'Recent Transactions',
    viewAllBtn: 'View All →',
    goalsTitle: 'Savings Goals',
    manageBtn: 'Manage →',
    colDesc: 'Description',
    colCat: 'Category',
    colDate: 'Date',
    colAmt: 'Amount',
    colMode: 'Mode',
    colActions: 'Actions',
    chatTitle: 'FINANCIAL BOT AI',
    chatSub: 'Bilingual English & Kannada · Voice Ready (en-IN / kn-IN)',
    btnClear: 'Clear',
    btnSend: 'Send',
    liveSnapTitle: 'Live Financial Snapshot',
    quickPromptsTitle: 'Quick Topic Prompts',
    voiceNote:
      'Switch EN | ಕನ್ನಡ anytime in the top bar. Voice input automatically adapts between Indian English (en-IN) and Kannada (kn-IN).',
    budgetInputsTitle: 'Income & Monthly Cap',
    btnAiOptimize: 'AI Optimize Budget',
    lblMonthlyIncome: 'Monthly Income (₹)',
    lblPlannedCap: 'Planned Budget Cap (₹)',
    btnSaveBudget: 'Save Income & Cap',
    tunerTitle: '50/30/20 Allocation Tuner',
    lblNeeds: 'Needs',
    lblWants: 'Wants',
    lblSavings: 'Savings & Investments',
    catCapsTitle: 'Category Spending Caps',
    btnSaveCaps: 'Save Category Caps',
    addExpTitle: 'Add / Edit Expense',
    btnAddExp: '+ Add Expense',
    btnUpdateExp: 'Update Expense',
    btnCancel: 'Cancel',
    btnExportCsv: 'Export CSV',
    calcTitle: 'Calculator',
    lblMonthlyInv: 'Monthly Investment',
    lblLumpInv: 'Initial Investment',
    lblReturn: 'Expected Return (% p.a.)',
    lblDuration: 'Duration (Years)',
    lblInvested: 'Total Invested',
    lblReturns: 'Estimated Returns',
    lblMaturity: 'Maturity Value',
    growthChartTitle: 'Area Growth Projection',
    goalsManagerTitle: 'Saved Goals Manager',
    btnAddGoal: '+ Add Goal',
    officialPortalsTitle: 'Verified Official Indian Financial Portals',
  },
  kn: {
    navSectionModules: 'ಮುಖ್ಯ ವಿಭಾಗಗಳು',
    navSectionSystem: 'ದಾಖಲೆಗಳು',
    navDashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    navChatbot: 'AI ಚಾಟ್‌ಬಾಟ್',
    navBudget: 'ಬಜೆಟ್ ಯೋಜನೆ',
    navExpenses: 'ಖರ್ಚು ದಾಖಲೆ',
    navSavings: 'ಉಳಿತಾಯ & ಗುರಿಗಳು',
    navEducation: 'ಶಿಕ್ಷಣ ಕೇಂದ್ರ',
    navArch: 'ವಿನ್ಯಾಸ & API',
    ctaExpense: 'ಖರ್ಚು',
    mh01: '01 / ಅವಲೋಕನ',
    mh02: '02 / AI ಚಾಟ್‌ಬಾಟ್',
    mh03: '03 / ಬಜೆಟ್ ಯೋಜನೆ',
    mh04: '04 / ಖರ್ಚು ದಾಖಲೆ',
    mh05: '05 / ಉಳಿತಾಯ & ಗುರಿಗಳು',
    mh06: '06 / ಶಿಕ್ಷಣ',
    heroTitle1: 'ನಿಮ್ಮ',
    heroSticker: 'ಹಣಕಾಸು',
    heroTitle2: 'AI ಸ್ಪಷ್ಟತೆಯೊಂದಿಗೆ ನಿರ್ವಹಿಸಿ.',
    btnAskBot: 'AI ಬಾಟ್‌ಗೆ ಕೇಳಿ',
    btnAdjustBudget: 'ಬಜೆಟ್ ಹೊಂದಿಸಿ',
    cardHealth: 'ಹಣಕಾಸು ಆರೋಗ್ಯ',
    cardHealthSub: 'ಬಜೆಟ್, ಉಳಿತಾಯ ಮತ್ತು ಖರ್ಚು ಅನುಪಾತ',
    cardRemaining: 'ಉಳಿದ ಬಜೆಟ್',
    cardBudget: 'ಮಾಸಿಕ ಬಜೆಟ್',
    incomeLbl: 'ಆದಾಯ',
    cardExpenses: 'ಒಟ್ಟು ಖರ್ಚು',
    savingsRateLbl: 'ನಿವ್ವಳ ಉಳಿತಾಯ ದರ',
    chartBarTitle: 'ಬಜೆಟ್ ಮತ್ತು ನಿಜವಾದ ಖರ್ಚು',
    currencyTag: 'INR (₹)',
    chartDoughnutTitle: 'ವರ್ಗವಾರು ಹಂಚಿಕೆ',
    recentTxTitle: 'ಇತ್ತೀಚಿನ ವಹಿವಾಟುಗಳು',
    viewAllBtn: 'ಎಲ್ಲವನ್ನು ನೋಡಿ →',
    goalsTitle: 'ಉಳಿತಾಯ ಗುರಿಗಳು',
    manageBtn: 'ನಿರ್ವಹಿಸಿ →',
    colDesc: 'ವಿವರಣೆ',
    colCat: 'ವರ್ಗ',
    colDate: 'ದಿನಾಂಕ',
    colAmt: 'ಮೊತ್ತ',
    colMode: 'ವಿಧಾನ',
    colActions: 'ಕ್ರಿಯೆಗಳು',
    chatTitle: 'ಫೈನಾನ್ಷಿಯಲ್ ಬಾಟ್ AI',
    chatSub: 'ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ · ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಸಿದ್ಧ (en-IN / kn-IN)',
    btnClear: 'ಅಳಿಸಿ',
    btnSend: 'ಕಳುಹಿಸಿ',
    liveSnapTitle: 'ನೇರ ಹಣಕಾಸು ಚಿತ್ರಣ',
    quickPromptsTitle: 'ತ್ವರಿತ ವಿಷಯಗಳು',
    voiceNote:
      'ಮೇಲಿನ ಬಾರ್‌ನಲ್ಲಿ ಯಾವಾಗ ಬೇಕಾದರೂ EN | ಕನ್ನಡ ಬದಲಾಯಿಸಿ. ಧ್ವನಿ ಇನ್‌ಪುಟ್ ತಾನಾಗಿಯೇ ಬದಲಾಗುತ್ತದೆ.',
    budgetInputsTitle: 'ಆದಾಯ & ಮಾಸಿಕ ಮಿತಿ',
    btnAiOptimize: 'AI ಬಜೆಟ್ ಸಲಹೆ',
    lblMonthlyIncome: 'ಮಾಸಿಕ ಆದಾಯ (₹)',
    lblPlannedCap: 'ಯೋಜಿತ ಬಜೆಟ್ ಮಿತಿ (₹)',
    btnSaveBudget: 'ಆದಾಯ & ಮಿತಿ ಉಳಿಸಿ',
    tunerTitle: '50/30/20 ಹಂಚಿಕೆ ಟ್ಯೂನರ್',
    lblNeeds: 'ಅಗತ್ಯಗಳು',
    lblWants: 'ಆಸೆಗಳು',
    lblSavings: 'ಉಳಿತಾಯ & ಹೂಡಿಕೆ',
    catCapsTitle: 'ವರ್ಗವಾರು ಖರ್ಚು ಮಿತಿಗಳು',
    btnSaveCaps: 'ಮಿತಿಗಳನ್ನು ಉಳಿಸಿ',
    addExpTitle: 'ಖರ್ಚು ಸೇರಿಸಿ / ತಿದ್ದುಪಡಿ',
    btnAddExp: '+ ಖರ್ಚು ಸೇರಿಸಿ',
    btnUpdateExp: 'ಖರ್ಚು ನವೀಕರಿಸಿ',
    btnCancel: 'ರದ್ದು',
    btnExportCsv: 'CSV ಡೌನ್‌ಲೋಡ್',
    calcTitle: 'ಕ್ಯಾಲ್ಕುಲೇಟರ್',
    lblMonthlyInv: 'ಮಾಸಿಕ ಹೂಡಿಕೆ',
    lblLumpInv: 'ಆರಂಭಿಕ ಹೂಡಿಕೆ',
    lblReturn: 'ಅಂದಾಜು ಲಾಭ (% ವಾರ್ಷಿಕ)',
    lblDuration: 'ಅವಧಿ (ವರ್ಷಗಳು)',
    lblInvested: 'ಒಟ್ಟು ಹೂಡಿಕೆ',
    lblReturns: 'ಅಂದಾಜು ಲಾಭ',
    lblMaturity: 'ಒಟ್ಟು ಮೌಲ್ಯ',
    growthChartTitle: 'ಬೆಳವಣಿಗೆಯ ನಕ್ಷೆ',
    goalsManagerTitle: 'ಉಳಿತಾಯ ಗುರಿಗಳ ನಿರ್ವಹಣೆ',
    btnAddGoal: '+ ಗುರಿ ಸೇರಿಸಿ',
    officialPortalsTitle: 'ಅಧಿಕೃತ ಭಾರತೀಯ ಹಣಕಾಸು ಪೋರ್ಟಲ್‌ಗಳು',
  },
} as const;

export function formatInr(v: number): string {
  return '₹' + Math.round(Number(v) || 0).toLocaleString('en-IN');
}

export function getCatLabel(c: CategoryName, lang: LanguageCode): string {
  return lang === 'kn' ? CAT_KN[c] || c : c;
}

export function createDefaultState(): AppState {
  const d = (n: number) => {
    const x = new Date();
    x.setDate(x.getDate() - n);
    return x.toISOString().split('T')[0];
  };
  return {
    theme: 'editorial',
    lang: 'en',
    income: 65000,
    plannedBudget: 42000,
    caps: {
      Food: 8000,
      Rent: 14000,
      Transport: 4000,
      Bills: 4500,
      Shopping: 4500,
      Education: 3500,
      Entertainment: 2000,
      Health: 1500,
    },
    expenses: [
      { id: 'e1', desc: 'Apartment Rent', amount: 12500, category: 'Rent', date: d(1), mode: 'Net Banking' },
      { id: 'e2', desc: 'Grocery & Fresh Mart', amount: 4850, category: 'Food', date: d(2), mode: 'UPI' },
      { id: 'e3', desc: 'BESCOM Electricity Bill', amount: 2100, category: 'Bills', date: d(3), mode: 'UPI' },
      { id: 'e4', desc: 'Metro & Bus Pass', amount: 1450, category: 'Transport', date: d(4), mode: 'Card' },
      { id: 'e5', desc: 'BCS515B Reference Books', amount: 1950, category: 'Education', date: d(5), mode: 'Card' },
      { id: 'e6', desc: 'Weekend Dining', amount: 1650, category: 'Food', date: d(7), mode: 'UPI' },
      { id: 'e7', desc: 'Broadband Fiber', amount: 999, category: 'Bills', date: d(8), mode: 'UPI' },
      { id: 'e8', desc: 'Scooter Fuel', amount: 1350, category: 'Transport', date: d(9), mode: 'Cash' },
      { id: 'e9', desc: 'Pharmacy & Vitamins', amount: 801, category: 'Health', date: d(11), mode: 'Cash' },
      { id: 'e10', desc: 'Formal Apparel', amount: 2200, category: 'Shopping', date: d(12), mode: 'Card' },
    ],
    goals: [
      { id: 'g1', name: 'Emergency Fund', target: 150000, saved: 48000 },
      { id: 'g2', name: 'Laptop Upgrade', target: 75000, saved: 26000 },
      { id: 'g3', name: 'AI Certification', target: 30000, saved: 12500 },
    ],
    chat: [
      {
        role: 'bot',
        mode: 'SMART ENGINE',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: 'Hello **Nidhishree**! I am **FINANCIAL BOT**, synced live with your ₹65,000 income and ₹29,850 expenses. Ask me anything in **English or Kannada**, use voice input, or click a suggested chip below.',
        link: { label: 'Open Budget →', mod: 'budget' },
      },
    ],
  };
}

export function computeStats(state: AppState): ComputedStats {
  const spent = state.expenses.reduce((s, e) => s + Number(e.amount), 0);
  const remaining = state.plannedBudget - spent;
  const netSavings = state.income - spent;
  const savingsRate = state.income > 0 ? Math.round((netSavings / state.income) * 100) : 0;
  const util = state.plannedBudget > 0 ? Math.round((spent / state.plannedBudget) * 100) : 0;

  const byCat = {} as Record<CategoryName, number>;
  CATEGORIES.forEach((c) => {
    byCat[c] = 0;
  });
  state.expenses.forEach((e) => {
    byCat[e.category] = (byCat[e.category] || 0) + Number(e.amount);
  });

  const sorted = (Object.entries(byCat) as [CategoryName, number][]).sort((a, b) => b[1] - a[1]);
  const topCat: [CategoryName, number] = sorted[0] || ['Food', 0];

  const score = Math.max(
    15,
    Math.min(
      99,
      Math.round(
        savingsRate * 0.85 +
          (util <= 85 ? 36 : util <= 100 ? 18 : 4) +
          Math.min(18, Object.values(byCat).filter((v) => v > 0).length * 2.5)
      )
    )
  );

  return { spent, remaining, netSavings, savingsRate, util, byCat, topCat, score };
}

export function getOfflineSmartReply(query: string, state: AppState, s: ComputedStats): string {
  const l = query.toLowerCase();
  if (state.lang === 'kn') {
    if (l.includes('50/30')) {
      return `ನಿಮ್ಮ **${formatInr(state.income)}** ಆದಾಯಕ್ಕೆ **50/30/20**:\n• **ಅಗತ್ಯಗಳು (50%):** ${formatInr(state.income * 0.5)}\n• **ಆಸೆಗಳು (30%):** ${formatInr(state.income * 0.3)}\n• **ಉಳಿತಾಯ (20%):** ${formatInr(state.income * 0.2)}`;
    }
    if (l.includes('ತುರ್ತು')) {
      return `ನಿಮ್ಮ ಮಾಸಿಕ ಖರ್ಚು **${formatInr(s.spent)}** ಆಧರಿಸಿ, 6 ತಿಂಗಳ ತುರ್ತು ನಿಧಿ ಗುರಿ **${formatInr(s.spent * 6)}**.`;
    }
    return `ನಿಮ್ಮ ನೇರ ಸ್ಥಿತಿ: ಆದಾಯ **${formatInr(state.income)}**, ಖರ್ಚು **${formatInr(s.spent)}**, ಉಳಿದ ಬಜೆಟ್ **${formatInr(s.remaining)}**, ಉಳಿತಾಯ ದರ **${s.savingsRate}%**.`;
  }
  if (l.includes('50/30')) {
    return `For your **${formatInr(state.income)}** monthly income:\n• **Needs (50%):** ${formatInr(state.income * 0.5)}\n• **Wants (30%):** ${formatInr(state.income * 0.3)}\n• **Savings (20%):** ${formatInr(state.income * 0.2)}`;
  }
  if (l.includes('sip') || l.includes('fd')) {
    return `**SIP (Mutual Funds):** Better for 5+ year wealth compounding.\n**FD (Fixed Deposit):** Guaranteed low-risk returns for short-term 1–2 year goals.`;
  }
  if (l.includes('emergency')) {
    return `At your spend of **${formatInr(s.spent)}/month**, target **${formatInr(s.spent * 3)} – ${formatInr(s.spent * 6)}** in a liquid emergency fund.`;
  }
  return `Live snapshot:\n• **Income:** ${formatInr(state.income)} | **Budget:** ${formatInr(state.plannedBudget)}\n• **Spent:** ${formatInr(s.spent)} (${s.util}%) | **Remaining:** ${formatInr(s.remaining)}\n• **Top Category:** ${getCatLabel(s.topCat[0], state.lang)} (${formatInr(s.topCat[1])})`;
}
