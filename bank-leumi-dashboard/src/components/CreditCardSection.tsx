import { CreditCard as CreditCardIcon, Calendar, AlertCircle } from 'lucide-react';
import type { CreditCard } from '../types';

interface CreditCardSectionProps {
  cards: CreditCard[];
}

export function CreditCardSection({ cards }: CreditCardSectionProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">כרטיסי אשראי</h2>

      <div className="space-y-4">
        {cards.map((card) => {
          const usagePercentage = (card.currentBalance / card.creditLimit) * 100;
          const isHighUsage = usagePercentage > 70;

          return (
            <div key={card.id} className="border border-gray-100 rounded-xl p-4">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-3 rounded-lg">
                    <CreditCardIcon size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{card.cardType}</p>
                    <p className="text-xs text-gray-400">{card.cardNumber}</p>
                  </div>
                </div>

                {isHighUsage && (
                  <div className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded-lg">
                    <AlertCircle size={14} />
                    <span className="text-xs">ניצול גבוה</span>
                  </div>
                )}
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-500">יתרה נוכחית</span>
                  <span className="font-semibold text-gray-900">
                    {card.currentBalance.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}
                  </span>
                </div>

                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      isHighUsage ? 'bg-amber-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                  />
                </div>

                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>מסגרת: {card.creditLimit.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}</span>
                  <span>פנוי: {card.availableCredit.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar size={14} />
                  <span className="text-xs">
                    מועד חיוב: {new Date(card.dueDate).toLocaleDateString('he-IL')}
                  </span>
                </div>
                <div className="text-left">
                  <p className="text-xs text-gray-400">תשלום מינימלי</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {card.minimumPayment.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
