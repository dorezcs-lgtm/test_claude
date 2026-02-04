import { TrendingUp, TrendingDown, AlertTriangle, Lightbulb } from 'lucide-react';
import type { SpendingInsight } from '../types';

interface InsightsCardProps {
  insights: SpendingInsight[];
}

const iconMap = {
  increase: TrendingUp,
  decrease: TrendingDown,
  warning: AlertTriangle,
  tip: Lightbulb
};

const colorMap = {
  increase: 'bg-red-100 text-red-600',
  decrease: 'bg-green-100 text-green-600',
  warning: 'bg-amber-100 text-amber-600',
  tip: 'bg-blue-100 text-blue-600'
};

const borderColorMap = {
  increase: 'border-r-red-500',
  decrease: 'border-r-green-500',
  warning: 'border-r-amber-500',
  tip: 'border-r-blue-500'
};

export function InsightsCard({ insights }: InsightsCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">תובנות הוצאות</h2>

      <div className="space-y-3">
        {insights.map((insight, index) => {
          const Icon = iconMap[insight.type];
          const iconColor = colorMap[insight.type];
          const borderColor = borderColorMap[insight.type];

          return (
            <div
              key={index}
              className={`p-4 bg-gray-50 rounded-lg border-r-4 ${borderColor}`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${iconColor}`}>
                  <Icon size={16} />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-gray-900">{insight.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{insight.description}</p>

                  {insight.percentage !== undefined && (
                    <div className="mt-2">
                      <span className={`text-sm font-semibold ${insight.percentage > 0 ? 'text-red-600' : 'text-green-600'}`}>
                        {insight.percentage > 0 ? '+' : ''}{insight.percentage}%
                      </span>
                    </div>
                  )}

                  {insight.value !== undefined && insight.type === 'tip' && (
                    <div className="mt-2">
                      <span className="text-sm font-semibold text-blue-600">
                        חיסכון פוטנציאלי: {insight.value.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}
                      </span>
                    </div>
                  )}

                  {insight.value !== undefined && insight.type === 'warning' && (
                    <div className="mt-2">
                      <span className="text-sm font-semibold text-amber-600">
                        סכום לתשלום: {insight.value.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
