export type ModuleId =
  | 'dashboard'
  | 'chatbot'
  | 'budget'
  | 'expenses'
  | 'savings'
  | 'education';

export type ThemeMode = 'editorial' | 'obsidian';
export type LanguageCode = 'en' | 'kn';

export type CategoryName =
  | 'Food'
  | 'Rent'
  | 'Transport'
  | 'Bills'
  | 'Shopping'
  | 'Education'
  | 'Entertainment'
  | 'Health';

export type PaymentMode = 'UPI' | 'Card' | 'Cash' | 'Net Banking';

export interface ExpenseItem {
  id: string;
  desc: string;
  amount: number;
  category: CategoryName;
  date: string;
  mode: PaymentMode;
}

export interface SavingsGoal {
  id: string;
  name: string;
  target: number;
  saved: number;
}

export interface ChatMessage {
  role: 'user' | 'bot';
  text: string;
  time: string;
  mode?: string;
  link?: {
    label: string;
    mod: ModuleId;
  };
}

export interface AppState {
  theme: ThemeMode;
  lang: LanguageCode;
  income: number;
  plannedBudget: number;
  caps: Record<CategoryName, number>;
  expenses: ExpenseItem[];
  goals: SavingsGoal[];
  chat: ChatMessage[];
}

export interface ComputedStats {
  spent: number;
  remaining: number;
  netSavings: number;
  savingsRate: number;
  util: number;
  byCat: Record<CategoryName, number>;
  topCat: [CategoryName, number];
  score: number;
}

export interface ToastItem {
  id: number;
  msg: string;
}
