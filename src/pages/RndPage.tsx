import { Code2, Database, Globe2, MessageSquareCode, UploadCloud } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { getProjects } from '../data/mockData';
import { ProjectCard } from '../components/ProjectCard';

export function RndPage() {
  const { locale } = useLocale();
  const projects = getProjects(locale);
  const devCards = [
    { title: locale === 'ko' ? 'Coffee Atlas 구글 로그인' : 'Coffee Atlas Google Login', icon: Globe2, summary: locale === 'ko' ? '인증 UX와 리다이렉트 동작 설계 검토.' : 'Authentication UX and redirect behavior design review.' },
    { title: locale === 'ko' ? 'Coffee Atlas 사진 업로드' : 'Coffee Atlas photo upload', icon: UploadCloud, summary: locale === 'ko' ? '이미지 선택, 업로드 상태, 모더레이션, 저장 경로 흐름.' : 'Image selection, upload state, moderation, and storage path flow.' },
    { title: locale === 'ko' ? '보험 약관 PDF 검색 MVP' : 'Insurance policy PDF search MVP', icon: Database, summary: locale === 'ko' ? '보험 약관 문서 검색 인제스트 및 조회 개념 설계.' : 'Searchable ingestion and retrieval concept for policy documents.' },
    { title: locale === 'ko' ? 'BankDiary 제휴 랜딩페이지' : 'BankDiary partnership landing page', icon: Code2, summary: locale === 'ko' ? '기관 리드 전환과 신뢰 형성을 위한 랜딩페이지.' : 'Conversion-focused page for institutional lead capture and trust.' },
    { title: locale === 'ko' ? 'AI 상담 챗봇' : 'AI consultation chatbot', icon: MessageSquareCode, summary: locale === 'ko' ? '리드 분류와 지원 안내를 위한 대화형 인터페이스.' : 'Conversational guidance surface for lead qualification and support.' },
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
            ? '웹앱, 자동화 시스템, 검색 도구, AI 인터페이스 전반의 개발 우선순위를 보여줍니다.'
            : 'Development priorities across web apps, automation systems, search tools, and AI interfaces.'}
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
        {projects
          .filter((project) =>
            [
              locale === 'ko' ? 'Coffee Atlas 사진 업로드 기능' : 'Coffee Atlas photo upload feature',
              locale === 'ko' ? '보험 약관 PDF 검색 MVP' : 'Insurance policy PDF search MVP',
            ].includes(project.name),
          )
          .map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
      </div>
    </div>
  );
}
