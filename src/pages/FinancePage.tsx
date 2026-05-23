import { Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartCard } from '../components/ChartCard';
import { StatCard } from '../components/StatCard';
import { financeLineData, financePieData, financeStats } from '../data/mockData';

const pieColors = ['#132238', '#39577d', '#4d719f', '#c28a11', '#f4c552'];

export function FinancePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Financial Command Deck</p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">Finance</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Revenue health, margin clarity, cash runway, and business mix visualized for executive review.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {financeStats.map((item) => (
          <StatCard key={item.title} item={item} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Monthly revenue line chart" subtitle="5-month revenue trajectory">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={financeLineData}>
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" tickFormatter={(value) => `₩${(value / 1000000).toFixed(0)}M`} />
              <Tooltip formatter={(value: number) => [`₩${value.toLocaleString()}`, 'Revenue']} />
              <Line type="monotone" dataKey="revenue" stroke="#132238" strokeWidth={3} dot={{ fill: '#c28a11' }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Revenue by business pie chart" subtitle="Portfolio contribution mix">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={financePieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={3}>
                {financePieData.map((entry, index) => (
                  <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [`${value}%`, 'Share']} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
