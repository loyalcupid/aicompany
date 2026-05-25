import { Megaphone } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { StatusBadge } from '../components/StatusBadge';
import { useLocale } from '../context/LocaleContext';
import { getCampaigns, getMarketingStats } from '../data/mockData';

export function MarketingPage() {
  const { locale } = useLocale();
  const campaigns = getCampaigns(locale);
  const marketingStats = getMarketingStats(locale);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? '성장 엔진' : 'Growth Engine'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">{locale === 'ko' ? '마케팅' : 'Marketing'}</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {locale === 'ko'
            ? '콘텐츠, 캠페인, 리드 생성, 상용화 메시지 확장 현황을 확인합니다.'
            : 'Track content, campaigns, lead generation, and commercialization messaging.'}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {marketingStats.map((item) => (
          <StatCard key={item.title} item={item} />
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {campaigns.map((campaign) => (
          <div key={campaign.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-panel">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-navy-50 p-3 text-navy-700">
                  <Megaphone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy-900">{campaign.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{campaign.channel}</p>
                </div>
              </div>
              <StatusBadge status={campaign.status} />
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-600">{campaign.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
