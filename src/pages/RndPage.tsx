import { Code2, Database, Globe2, MessageSquareCode, UploadCloud } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { getProjects } from '../data/mockData';
import { ProjectCard } from '../components/ProjectCard';

export function RndPage() {
  const { locale } = useLocale();
  const projects = getProjects(locale);
  const devCards = [
    {
      title: locale === 'ko' ? 'Coffee Atlas 구글 로그인' : 'Coffee Atlas Google Login',
      icon: Globe2,
      summary: locale === 'ko' ? '인증 UX와 초기 유저 진입 흐름 정리.' : 'Authentication UX and first-session entry flow.',
    },
    {
      title: locale === 'ko' ? 'Coffee Atlas 사진 업로드' : 'Coffee Atlas photo upload',
      icon: UploadCloud,
      summary: locale === 'ko' ? '업로드, 저장, 동의, 정책 흐름 안정화.' : 'Upload, save, consent, and policy flow hardening.',
    },
    {
      title: locale === 'ko' ? '보험 약관 PDF 검색 MVP' : 'Insurance policy PDF search MVP',
      icon: Database,
      summary: locale === 'ko' ? '탐색형 검색 서비스의 문서 처리 설계.' : 'Document handling for the exploration search MVP.',
    },
    {
      title: locale === 'ko' ? 'BankDiary 제휴 랜딩페이지' : 'BankDiary partnership landing page',
      icon: Code2,
      summary: locale === 'ko' ? '기관 제휴용 전환형 랜딩페이지.' : 'Conversion-focused landing page for institutional leads.',
    },
    {
      title: locale === 'ko' ? 'AI 상담 챗봇' : 'AI consultation chatbot',
      icon: MessageSquareCode,
      summary: locale === 'ko' ? '리드 분류와 안내용 대화형 인터페이스.' : 'Conversational intake and guidance interface.',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
          {locale === 'ko' ? '엔지니어링 & 시스템' : 'Engineering & Systems'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-navy-900">R&D / CTO</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          {locale === 'ko'
            ? '제품, 자동화, 검색, 인터페이스 개발 우선순위를 관리합니다.'
            : 'Track product, automation, search, and interface development priorities.'}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {devCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-panel">
              <div className="w-fit rounded-2xl bg-navy-50 p-3 text-navy-700">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy-900">{card.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{card.summary}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {projects.slice(0, 2).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
