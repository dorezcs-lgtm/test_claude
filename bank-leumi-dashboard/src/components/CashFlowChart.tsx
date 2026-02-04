import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import type { CashFlowData } from '../types';

interface CashFlowChartProps {
  data: CashFlowData[];
}

export function CashFlowChart({ data }: CashFlowChartProps) {
  const totalIncome = data.reduce((sum, d) => sum + d.income, 0);
  const totalExpenses = data.reduce((sum, d) => sum + d.expenses, 0);
  const netCashFlow = totalIncome - totalExpenses;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">תזרים מזומנים</h2>
        <div className="flex gap-4">
          <div className="text-center">
            <p className="text-xs text-gray-500">הכנסות</p>
            <p className="text-sm font-semibold text-green-600">
              {totalIncome.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">הוצאות</p>
            <p className="text-sm font-semibold text-red-600">
              {totalExpenses.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">נטו</p>
            <p className={`text-sm font-semibold ${netCashFlow >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
              {netCashFlow.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' })}
            </p>
          </div>
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expensesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={{ stroke: '#E5E7EB' }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={{ stroke: '#E5E7EB' }}
              tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
              formatter={(value) => [
                typeof value === 'number' ? value.toLocaleString('he-IL', { style: 'currency', currency: 'ILS' }) : value,
                ''
              ]}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="income"
              name="הכנסות"
              stroke="#10B981"
              strokeWidth={2}
              fill="url(#incomeGradient)"
            />
            <Area
              type="monotone"
              dataKey="expenses"
              name="הוצאות"
              stroke="#EF4444"
              strokeWidth={2}
              fill="url(#expensesGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
