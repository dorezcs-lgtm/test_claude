import { useState } from 'react';
import { Search, Filter, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import type { Transaction, TransactionCategory } from '../types';
import { categoryLabels } from '../data/mockData';

interface TransactionListProps {
  transactions: Transaction[];
}

const categoryColors: Record<TransactionCategory, string> = {
  salary: 'bg-green-100 text-green-700',
  groceries: 'bg-emerald-100 text-emerald-700',
  restaurants: 'bg-red-100 text-red-700',
  transportation: 'bg-blue-100 text-blue-700',
  utilities: 'bg-amber-100 text-amber-700',
  entertainment: 'bg-pink-100 text-pink-700',
  shopping: 'bg-purple-100 text-purple-700',
  healthcare: 'bg-cyan-100 text-cyan-700',
  transfer: 'bg-gray-100 text-gray-700',
  other: 'bg-gray-100 text-gray-700'
};

export function TransactionList({ transactions }: TransactionListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredTransactions = transactions.filter(txn => {
    const matchesSearch = txn.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (txn.merchant?.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || txn.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-5 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">תנועות אחרונות</h2>

        <div className="flex gap-3">
          <div className="flex-1 relative">
            <Search size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="חיפוש תנועות..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-10 pl-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              dir="rtl"
            />
          </div>

          <div className="relative">
            <Filter size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="appearance-none pr-10 pl-8 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              dir="rtl"
            >
              <option value="all">כל הקטגוריות</option>
              {Object.entries(categoryLabels).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="divide-y divide-gray-50 max-h-96 overflow-y-auto">
        {filteredTransactions.map((txn) => (
          <div key={txn.id} className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full ${txn.type === 'credit' ? 'bg-green-100' : 'bg-red-100'}`}>
                  {txn.type === 'credit' ? (
                    <ArrowDownLeft size={16} className="text-green-600" />
                  ) : (
                    <ArrowUpRight size={16} className="text-red-600" />
                  )}
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900">{txn.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-400">
                      {new Date(txn.date).toLocaleDateString('he-IL')}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${categoryColors[txn.category]}`}>
                      {categoryLabels[txn.category]}
                    </span>
                  </div>
                </div>
              </div>

              <span className={`text-sm font-semibold ${txn.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                {txn.type === 'credit' ? '+' : '-'}
                {txn.amount.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}
              </span>
            </div>
          </div>
        ))}

        {filteredTransactions.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            לא נמצאו תנועות
          </div>
        )}
      </div>
    </div>
  );
}
