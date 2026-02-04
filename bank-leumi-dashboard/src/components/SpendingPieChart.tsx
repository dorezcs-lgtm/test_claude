import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { CategorySpending } from '../types';
import { categoryLabels } from '../data/mockData';

interface SpendingPieChartProps {
  data: CategorySpending[];
}

export function SpendingPieChart({ data }: SpendingPieChartProps) {
  const totalSpending = data.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">הוצאות לפי קטגוריה</h2>

      <div className="flex items-center gap-6">
        <div className="w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={2}
                dataKey="amount"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value, _name, props) => [
                  typeof value === 'number' ? value.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' }) : value,
                  categoryLabels[(props.payload as CategorySpending).category]
                ]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 space-y-2">
          {data.slice(0, 6).map((item) => (
            <div key={item.category} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-gray-600">
                  {categoryLabels[item.category]}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900">
                  {item.amount.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}
                </span>
                <span className="text-xs text-gray-400">
                  ({item.percentage}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">סה"כ הוצאות החודש</span>
          <span className="text-lg font-bold text-gray-900">
            {totalSpending.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}
          </span>
        </div>
      </div>
    </div>
  );
}
