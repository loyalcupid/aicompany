import { Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartCard } from '../components/ChartCard';
import { StatCard } from '../components/StatCard';
import { useLocale } from '../context/LocaleContext';
import { getFinanceLineData, getFinancePieData, getFinanceStats } from '../data/mockData';

const pieColors = ['#132238', '#39577d', '#4d719f', '#c28a11', '#f4c552'];

export function FinancePage() {
  const { locale } = useLocale();
  const financeLineData = getFinanceLineData(locale);
  const financePieData = getFinancePieData(locale);
  const financeStats = getFinanceStats(locale);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? '재무 커맨드 덱' : 'Financial Command Deck'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">{locale === 'ko' ? '재무' : 'Finance'}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {locale === 'ko'
            ? '매출 건강도, 마진, 현금 런웨이, 사업 포트폴리오 비중을 시각화했습니다.'
            : 'Revenue health, margin clarity, cash runway, and business mix visualized for executive review.'}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {financeStats.map((item) => (
          <StatCard key={item.title} item={item} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard
          title={locale === 'ko' ? '월간 매출 라인 차트' : 'Monthly revenue line chart'}
          subtitle={locale === 'ko' ? '최근 5개월 매출 추이' : '5-month revenue trajectory'}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={financeLineData}>
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" tickFormatter={(value) => `₩${(value / 1000000).toFixed(0)}M`} />
              <Tooltip formatter={(value: number) => [`₩${value.toLocaleString()}`, locale === 'ko' ? '매출' : 'Revenue']} />
              <Line type="monotone" dataKey="revenue" stroke="#132238" strokeWidth={3} dot={{ fill: '#c28a11' }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title={locale === 'ko' ? '사업별 매출 비중' : 'Revenue by business pie chart'}
          subtitle={locale === 'ko' ? '포트폴리오 기여도' : 'Portfolio contribution mix'}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={financePieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={3}>
                {financePieData.map((entry, index) => (
                  <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [`${value}%`, locale === 'ko' ? '비중' : 'Share']} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
