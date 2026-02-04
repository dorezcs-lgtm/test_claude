import {
  Header,
  AccountCard,
  TransactionList,
  CashFlowChart,
  SpendingPieChart,
  InsightsCard,
  CreditCardSection
} from './components';

import {
  accounts,
  transactions,
  creditCards,
  cashFlowData,
  categorySpending,
  spendingInsights
} from './data/mockData';

function App() {
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* Total Balance Summary */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 mb-6 text-white">
          <p className="text-blue-100 text-sm mb-1">סה"כ יתרות</p>
          <p className="text-4xl font-bold">
            {totalBalance.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}
          </p>
          <div className="mt-4 flex gap-4">
            <div className="bg-white/10 rounded-lg px-4 py-2">
              <p className="text-xs text-blue-100">חשבונות פעילים</p>
              <p className="text-lg font-semibold">{accounts.length}</p>
            </div>
            <div className="bg-white/10 rounded-lg px-4 py-2">
              <p className="text-xs text-blue-100">כרטיסי אשראי</p>
              <p className="text-lg font-semibold">{creditCards.length}</p>
            </div>
            <div className="bg-white/10 rounded-lg px-4 py-2">
              <p className="text-xs text-blue-100">תנועות החודש</p>
              <p className="text-lg font-semibold">{transactions.length}</p>
            </div>
          </div>
        </div>

        {/* Account Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </div>

        {/* Cash Flow Chart - Full Width */}
        <div className="mb-6">
          <CashFlowChart data={cashFlowData} />
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Transactions */}
          <div className="lg:col-span-2">
            <TransactionList transactions={transactions} />
          </div>

          {/* Right Column - Charts & Insights */}
          <div className="space-y-6">
            <SpendingPieChart data={categorySpending} />
            <InsightsCard insights={spendingInsights} />
            <CreditCardSection cards={creditCards} />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
          <p>
            דמו Dashboard - הנתונים המוצגים הם לדוגמה בלבד
          </p>
          <p className="mt-1">
            לחיבור לחשבון הבנק האמיתי שלך, יש צורך באישור Open Banking מבנק לאומי
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
