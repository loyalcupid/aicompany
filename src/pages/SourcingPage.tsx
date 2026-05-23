import { useLocale } from '../context/LocaleContext';
import { getProductRows } from '../data/mockData';
import { StatusBadge } from '../components/StatusBadge';

export function SourcingPage() {
  const { locale } = useLocale();
  const productRows = getProductRows(locale);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? '공급사 인텔리전스' : 'Supplier Intelligence'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">
          {locale === 'ko' ? '상품 소싱' : 'Product Sourcing'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {locale === 'ko'
            ? '예상 판매가, 원가 모델링, 마진 전망을 포함한 공급사 측 상품 평가입니다.'
            : 'Supplier-side product evaluation with expected pricing, cost modeling, and margin outlook.'}
        </p>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-panel">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              <tr>
                <th className="px-6 py-4">{locale === 'ko' ? '상품' : 'Product'}</th>
                <th className="px-6 py-4">{locale === 'ko' ? '예상 판매가' : 'Expected Price'}</th>
                <th className="px-6 py-4">{locale === 'ko' ? '예상 원가' : 'Estimated Cost'}</th>
                <th className="px-6 py-4">{locale === 'ko' ? '예상 마진' : 'Expected Margin'}</th>
                <th className="px-6 py-4">{locale === 'ko' ? '상태' : 'Status'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {productRows.map((row) => (
                <tr key={row.product} className="text-sm text-slate-700">
                  <td className="px-6 py-5 font-semibold text-navy-900">{row.product}</td>
                  <td className="px-6 py-5">{row.expectedPrice}</td>
                  <td className="px-6 py-5">{row.estimatedCost}</td>
                  <td className="px-6 py-5">{row.expectedMargin}</td>
                  <td className="px-6 py-5">
                    <StatusBadge status={row.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
