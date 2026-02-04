import type { Account, Transaction, CreditCard, CashFlowData, CategorySpending, SpendingInsight } from '../types';

export const accounts: Account[] = [
  {
    id: 'acc-001',
    accountNumber: '12-345-678901',
    type: 'checking',
    name: 'עו"ש ראשי',
    balance: 24580.50,
    currency: 'ILS',
    lastUpdated: '2026-02-04T10:30:00Z'
  },
  {
    id: 'acc-002',
    accountNumber: '12-345-678902',
    type: 'savings',
    name: 'חסכון',
    balance: 85000.00,
    currency: 'ILS',
    lastUpdated: '2026-02-04T10:30:00Z'
  }
];

export const transactions: Transaction[] = [
  {
    id: 'txn-001',
    accountId: 'acc-001',
    date: '2026-02-04',
    description: 'משכורת - חברת הייטק בע"מ',
    amount: 25000,
    type: 'credit',
    category: 'salary',
    merchant: 'חברת הייטק בע"מ'
  },
  {
    id: 'txn-002',
    accountId: 'acc-001',
    date: '2026-02-03',
    description: 'שופרסל דיזנגוף',
    amount: 450.80,
    type: 'debit',
    category: 'groceries',
    merchant: 'שופרסל'
  },
  {
    id: 'txn-003',
    accountId: 'acc-001',
    date: '2026-02-03',
    description: 'מסעדת שגב',
    amount: 280.00,
    type: 'debit',
    category: 'restaurants',
    merchant: 'מסעדת שגב'
  },
  {
    id: 'txn-004',
    accountId: 'acc-001',
    date: '2026-02-02',
    description: 'חברת החשמל',
    amount: 520.00,
    type: 'debit',
    category: 'utilities',
    merchant: 'חברת החשמל'
  },
  {
    id: 'txn-005',
    accountId: 'acc-001',
    date: '2026-02-02',
    description: 'דלק - פז',
    amount: 350.00,
    type: 'debit',
    category: 'transportation',
    merchant: 'פז'
  },
  {
    id: 'txn-006',
    accountId: 'acc-001',
    date: '2026-02-01',
    description: 'נטפליקס',
    amount: 49.90,
    type: 'debit',
    category: 'entertainment',
    merchant: 'Netflix'
  },
  {
    id: 'txn-007',
    accountId: 'acc-001',
    date: '2026-02-01',
    description: 'זארה - קניון עזריאלי',
    amount: 650.00,
    type: 'debit',
    category: 'shopping',
    merchant: 'Zara'
  },
  {
    id: 'txn-008',
    accountId: 'acc-001',
    date: '2026-01-31',
    description: 'קופת חולים מכבי',
    amount: 120.00,
    type: 'debit',
    category: 'healthcare',
    merchant: 'מכבי'
  },
  {
    id: 'txn-009',
    accountId: 'acc-001',
    date: '2026-01-30',
    description: 'העברה לחסכון',
    amount: 3000.00,
    type: 'debit',
    category: 'transfer',
    reference: 'acc-002'
  },
  {
    id: 'txn-010',
    accountId: 'acc-001',
    date: '2026-01-30',
    description: 'רמי לוי',
    amount: 380.50,
    type: 'debit',
    category: 'groceries',
    merchant: 'רמי לוי'
  },
  {
    id: 'txn-011',
    accountId: 'acc-001',
    date: '2026-01-29',
    description: 'ארנונה - עיריית תל אביב',
    amount: 890.00,
    type: 'debit',
    category: 'utilities',
    merchant: 'עיריית תל אביב'
  },
  {
    id: 'txn-012',
    accountId: 'acc-001',
    date: '2026-01-28',
    description: 'גולן טלקום',
    amount: 79.90,
    type: 'debit',
    category: 'utilities',
    merchant: 'גולן טלקום'
  },
  {
    id: 'txn-013',
    accountId: 'acc-001',
    date: '2026-01-27',
    description: 'סינמה סיטי',
    amount: 120.00,
    type: 'debit',
    category: 'entertainment',
    merchant: 'סינמה סיטי'
  },
  {
    id: 'txn-014',
    accountId: 'acc-001',
    date: '2026-01-26',
    description: 'AM:PM',
    amount: 45.00,
    type: 'debit',
    category: 'groceries',
    merchant: 'AM:PM'
  },
  {
    id: 'txn-015',
    accountId: 'acc-001',
    date: '2026-01-25',
    description: 'כרטיסיה רב-קו',
    amount: 200.00,
    type: 'debit',
    category: 'transportation',
    merchant: 'רב-קו'
  }
];

export const creditCards: CreditCard[] = [
  {
    id: 'cc-001',
    cardNumber: '**** **** **** 4589',
    cardType: 'Visa Platinum',
    creditLimit: 30000,
    currentBalance: 8450.50,
    availableCredit: 21549.50,
    dueDate: '2026-02-15',
    minimumPayment: 845.05
  },
  {
    id: 'cc-002',
    cardNumber: '**** **** **** 7821',
    cardType: 'Mastercard Gold',
    creditLimit: 15000,
    currentBalance: 2300.00,
    availableCredit: 12700.00,
    dueDate: '2026-02-20',
    minimumPayment: 230.00
  }
];

export const cashFlowData: CashFlowData[] = [
  { month: 'ספט', income: 25000, expenses: 18500, net: 6500 },
  { month: 'אוק', income: 25000, expenses: 21000, net: 4000 },
  { month: 'נוב', income: 27500, expenses: 19800, net: 7700 },
  { month: 'דצמ', income: 32000, expenses: 28500, net: 3500 },
  { month: 'ינו', income: 25000, expenses: 17200, net: 7800 },
  { month: 'פבר', income: 25000, expenses: 12500, net: 12500 }
];

export const categorySpending: CategorySpending[] = [
  { category: 'groceries', amount: 2850, percentage: 22, color: '#10B981' },
  { category: 'utilities', amount: 2100, percentage: 16, color: '#F59E0B' },
  { category: 'transportation', amount: 1800, percentage: 14, color: '#3B82F6' },
  { category: 'restaurants', amount: 1650, percentage: 13, color: '#EF4444' },
  { category: 'shopping', amount: 1500, percentage: 12, color: '#8B5CF6' },
  { category: 'entertainment', amount: 980, percentage: 8, color: '#EC4899' },
  { category: 'healthcare', amount: 650, percentage: 5, color: '#06B6D4' },
  { category: 'transfer', amount: 3000, percentage: 10, color: '#6B7280' }
];

export const spendingInsights: SpendingInsight[] = [
  {
    type: 'decrease',
    title: 'הוצאות מסעדות ירדו',
    description: 'הוצאת 15% פחות על מסעדות החודש בהשוואה לחודש שעבר',
    percentage: -15
  },
  {
    type: 'increase',
    title: 'עלייה בהוצאות קניות',
    description: 'הוצאות הקניות עלו ב-25% החודש',
    percentage: 25
  },
  {
    type: 'tip',
    title: 'טיפ לחיסכון',
    description: 'אם תקטין את הוצאות הבידור ב-20%, תחסוך כ-200₪ בחודש',
    value: 200
  },
  {
    type: 'warning',
    title: 'תשלום כרטיס אשראי מתקרב',
    description: 'תאריך התשלום של Visa Platinum הוא בעוד 11 ימים',
    value: 8450.50
  }
];

export const categoryLabels: Record<string, string> = {
  salary: 'משכורת',
  groceries: 'מכולת',
  restaurants: 'מסעדות',
  transportation: 'תחבורה',
  utilities: 'חשבונות',
  entertainment: 'בידור',
  shopping: 'קניות',
  healthcare: 'בריאות',
  transfer: 'העברות',
  other: 'אחר'
};
