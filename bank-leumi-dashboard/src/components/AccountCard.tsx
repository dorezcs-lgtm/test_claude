import { Wallet, PiggyBank, CreditCard } from 'lucide-react';
import type { Account } from '../types';

interface AccountCardProps {
  account: Account;
}

const iconMap = {
  checking: Wallet,
  savings: PiggyBank,
  credit: CreditCard
};

const colorMap = {
  checking: 'bg-blue-500',
  savings: 'bg-green-500',
  credit: 'bg-purple-500'
};

export function AccountCard({ account }: AccountCardProps) {
  const Icon = iconMap[account.type];
  const bgColor = colorMap[account.type];

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`${bgColor} p-3 rounded-lg`}>
          <Icon size={24} className="text-white" />
        </div>
        <span className="text-xs text-gray-400">{account.accountNumber}</span>
      </div>

      <h3 className="text-sm text-gray-500 mb-1">{account.name}</h3>
      <p className="text-2xl font-bold text-gray-900">
        {account.balance.toLocaleString('he-IL', {
          style: 'currency',
          currency: account.currency
        })}
      </p>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <span className="text-xs text-gray-400">
          עודכן לאחרונה: {new Date(account.lastUpdated).toLocaleString('he-IL')}
        </span>
      </div>
    </div>
  );
}
