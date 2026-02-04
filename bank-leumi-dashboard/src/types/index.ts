export interface Account {
  id: string;
  accountNumber: string;
  type: 'checking' | 'savings' | 'credit';
  name: string;
  balance: number;
  currency: string;
  lastUpdated: string;
}

export interface Transaction {
  id: string;
  accountId: string;
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  category: TransactionCategory;
  merchant?: string;
  reference?: string;
}

export type TransactionCategory =
  | 'salary'
  | 'groceries'
  | 'restaurants'
  | 'transportation'
  | 'utilities'
  | 'entertainment'
  | 'shopping'
  | 'healthcare'
  | 'transfer'
  | 'other';

export interface CreditCard {
  id: string;
  cardNumber: string;
  cardType: string;
  creditLimit: number;
  currentBalance: number;
  availableCredit: number;
  dueDate: string;
  minimumPayment: number;
}

export interface CashFlowData {
  month: string;
  income: number;
  expenses: number;
  net: number;
}

export interface CategorySpending {
  category: TransactionCategory;
  amount: number;
  percentage: number;
  color: string;
}

export interface SpendingInsight {
  type: 'increase' | 'decrease' | 'warning' | 'tip';
  title: string;
  description: string;
  value?: number;
  percentage?: number;
}
