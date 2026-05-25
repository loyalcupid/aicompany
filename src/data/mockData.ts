import {
  Activity,
  BriefcaseBusiness,
  Building2,
  FileText,
  Gavel,
  HandCoins,
  Megaphone,
  Microscope,
  PackageSearch,
  Settings,
  Users,
} from 'lucide-react';
import type {
  Campaign,
  Department,
  Locale,
  MeetingReport,
  NavItem,
  ProductRow,
  Project,
  ProjectId,
  ProjectWorkspace,
  ReportItem,
  RiskItem,
  StatItem,
} from '../types';

const txt = (locale: Locale, en: string, ko: string) => (locale === 'ko' ? ko : en);

export const getNavItems = (locale: Locale): NavItem[] => [
  { key: 'dashboard', label: txt(locale, 'Dashboard', '대시보드'), sublabel: txt(locale, 'Overview', '개요'), icon: Activity },
  { key: 'departments', label: txt(locale, 'AI Departments', 'AI 부서'), sublabel: txt(locale, 'Executives', '임원진'), icon: Users },
  { key: 'command', label: txt(locale, 'CEO Command Center', 'CEO 커맨드 센터'), sublabel: txt(locale, 'Control Tower', '컨트롤 타워'), icon: Building2 },
  { key: 'projects', label: txt(locale, 'Projects', '프로젝트'), sublabel: txt(locale, 'Execution', '실행 현황'), icon: BriefcaseBusiness },
  { key: 'meeting', label: txt(locale, 'Executive Meeting', '임원 회의'), sublabel: txt(locale, 'Weekly Sync', '주간 싱크'), icon: Users },
  { key: 'reports', label: txt(locale, 'Reports', '리포트'), sublabel: txt(locale, 'AI Insights', 'AI 인사이트'), icon: FileText },
  { key: 'finance', label: txt(locale, 'Finance', '재무'), sublabel: txt(locale, 'Revenue', '매출'), icon: HandCoins },
  { key: 'marketing', label: txt(locale, 'Marketing', '마케팅'), sublabel: txt(locale, 'Growth', '성장'), icon: Megaphone },
  { key: 'rnd', label: 'R&D / CTO', sublabel: txt(locale, 'Product Build', '제품 개발'), icon: Microscope },
  { key: 'sourcing', label: txt(locale, 'Product Sourcing', '상품 소싱'), sublabel: txt(locale, 'Vendors', '공급사'), icon: PackageSearch },
  { key: 'legal', label: txt(locale, 'Legal & Risk', '법무 & 리스크'), sublabel: txt(locale, 'Compliance', '컴플라이언스'), icon: Gavel },
  { key: 'settings', label: txt(locale, 'Settings', '설정'), sublabel: txt(locale, 'System', '시스템'), icon: Settings },
];

export const getDashboardStats = (locale: Locale): StatItem[] => [
  { title: txt(locale, 'Active AI Staff', '활성 AI 인력'), value: '10', change: txt(locale, '+2 this quarter', '이번 분기 +2'), tone: 'navy' },
  { title: txt(locale, 'Running Projects', '진행 중 프로젝트'), value: '3', change: txt(locale, '1 strategic priority', '핵심 우선순위 1개'), tone: 'default' },
  { title: txt(locale, 'Pending CEO Decisions', '대기 중인 CEO 결정'), value: '5', change: txt(locale, 'Coffee Atlas first', 'Coffee Atlas 우선'), tone: 'gold' },
  { title: txt(locale, 'Monthly Revenue Estimate', '월간 예상 매출'), value: '₩12,400,000', change: '+14.2% MoM', tone: 'gold' },
];

export const getDepartmentSummary = (locale: Locale) => [
  { label: txt(locale, 'Operations', '운영'), value: '94%', status: txt(locale, 'Stable', '안정적') },
  { label: txt(locale, 'Marketing Growth', '마케팅 성장'), value: '87%', status: txt(locale, 'Scaling', '확장 중') },
  { label: txt(locale, 'Finance Visibility', '재무 가시성'), value: '84%', status: txt(locale, 'Reviewing', '검토 중') },
  { label: txt(locale, 'Compliance Readiness', '컴플라이언스 준비도'), value: '76%', status: txt(locale, 'Action Needed', '조치 필요') },
];

export const getDepartments = (locale: Locale): Department[] => [
  {
    name: 'Jayden',
    role: txt(locale, 'AI COO / Operations', 'AI COO / 운영'),
    department: txt(locale, 'Operations HQ', '운영 본부'),
    status: 'Online',
    mission: txt(locale, 'Translate CEO directives into cross-functional execution playbooks.', 'CEO 지시를 부서 간 실행 플레이북으로 전환합니다.'),
    currentTasks: txt(locale, 'Coffee Atlas operating cadence|Cross-team dependency review', 'Coffee Atlas 운영 리듬 설계|부서 간 의존성 검토').split('|'),
    reportSummary: txt(locale, 'Coffee Atlas now runs as the primary operating project across the company.', 'Coffee Atlas가 현재 회사의 핵심 운영 프로젝트로 전환되었습니다.'),
  },
  {
    name: 'Theo',
    role: 'AI CTO / R&D',
    department: txt(locale, 'Engineering Lab', '엔지니어링 랩'),
    status: 'Focused',
    mission: txt(locale, 'Lead app, web, data, and systems development across the company.', '앱, 웹, 데이터, 시스템 개발을 총괄합니다.'),
    currentTasks: txt(locale, 'Photo upload hardening|Commercial MVP roadmap', '사진 업로드 안정화|상용화 MVP 로드맵').split('|'),
    reportSummary: txt(locale, 'MVP scope is being narrowed around onboarding, recommendation, upload, and retention.', '온보딩, 추천, 업로드, 리텐션 중심으로 MVP 범위를 정교화하고 있습니다.'),
  },
  {
    name: 'Sophia',
    role: 'AI CMO / Marketing',
    department: txt(locale, 'Growth Studio', '그로스 스튜디오'),
    status: 'Online',
    mission: txt(locale, 'Drive campaigns, content, ads, and brand storytelling.', '캠페인, 콘텐츠, 광고, 브랜딩 스토리텔링을 이끕니다.'),
    currentTasks: txt(locale, 'Coffee Atlas positioning|Launch content pillars', 'Coffee Atlas 포지셔닝|런칭 콘텐츠 축 설계').split('|'),
    reportSummary: txt(locale, 'Market messaging is shifting from product demo to everyday coffee discovery.', '제품 데모 중심에서 일상 커피 탐색 경험 중심으로 메시지를 전환 중입니다.'),
  },
  {
    name: 'Martin',
    role: 'AI CFO / Finance',
    department: txt(locale, 'Finance Desk', '재무 데스크'),
    status: 'Reviewing',
    mission: txt(locale, 'Optimize revenue, margin, cost structure, and cash runway.', '매출, 마진, 비용 구조, 현금 런웨이를 최적화합니다.'),
    currentTasks: txt(locale, 'Coffee Atlas pricing model|CAC and break-even simulation', 'Coffee Atlas 가격 모델|CAC 및 손익분기 시뮬레이션').split('|'),
    reportSummary: txt(locale, 'Need stronger visibility on retention before locking a subscription model.', '구독 모델 확정 전 리텐션 가시성이 더 필요합니다.'),
  },
  {
    name: 'Leo',
    role: txt(locale, 'Product Sourcing Manager', '상품 소싱 매니저'),
    department: txt(locale, 'Supplier Network', '공급사 네트워크'),
    status: 'Focused',
    mission: txt(locale, 'Source products, estimate unit economics, and vet supplier options.', '상품 소싱, 단위 경제성 추정, 공급사 검증을 담당합니다.'),
    currentTasks: txt(locale, 'Future coffee partner list|Roastery collaboration scan', '향후 커피 파트너 리스트|로스터리 협업 조사').split('|'),
    reportSummary: txt(locale, 'Low immediate load, but valuable for later partner-commerce expansion.', '즉시 우선순위는 낮지만 향후 파트너 커머스 확장에 중요합니다.'),
  },
  {
    name: 'Noah',
    role: txt(locale, 'Sales Strategy Manager', '세일즈 전략 매니저'),
    department: txt(locale, 'Partnership Growth', '파트너십 성장'),
    status: 'Online',
    mission: txt(locale, 'Develop B2B proposals, channel partnerships, and outbound narratives.', 'B2B 제안서, 채널 파트너십, 아웃바운드 세일즈 내러티브를 설계합니다.'),
    currentTasks: txt(locale, 'Cafe partnership hypothesis|Brand collaboration pitch', '카페 제휴 가설|브랜드 협업 피치').split('|'),
    reportSummary: txt(locale, 'Coffee Atlas commercialization can later open B2B recommendation partnerships.', 'Coffee Atlas 상용화는 향후 B2B 추천 제휴로 확장될 수 있습니다.'),
  },
  {
    name: 'Irene',
    role: txt(locale, 'Legal & Compliance Manager', '법무 & 컴플라이언스 매니저'),
    department: txt(locale, 'Risk Office', '리스크 오피스'),
    status: 'At Risk',
    mission: txt(locale, 'Reduce legal, privacy, advertising, and compliance exposure.', '법무, 개인정보, 광고, 컴플라이언스 리스크를 줄입니다.'),
    currentTasks: txt(locale, 'Upload consent review|Terms and privacy update', '업로드 동의 검토|약관 및 개인정보처리방침 업데이트').split('|'),
    reportSummary: txt(locale, 'User-uploaded media remains the highest-priority legal blocker.', '사용자 업로드 미디어가 가장 우선적인 법무 리스크입니다.'),
  },
  {
    name: 'Kay',
    role: txt(locale, 'Data Analyst', '데이터 애널리스트'),
    department: txt(locale, 'Insight Unit', '인사이트 유닛'),
    status: 'Focused',
    mission: txt(locale, 'Synthesize business, marketing, customer, and project performance signals.', '사업, 마케팅, 고객, 프로젝트 성과 신호를 통합 분석합니다.'),
    currentTasks: txt(locale, 'North-star metric definition|Activation funnel instrumentation', '노스스타 지표 정의|활성화 퍼널 이벤트 설계').split('|'),
    reportSummary: txt(locale, 'Commercialization will fail without clean activation and retention metrics.', '상용화는 활성화와 리텐션 지표가 없으면 제대로 검증될 수 없습니다.'),
  },
  {
    name: 'Mina',
    role: 'CS Manager',
    department: txt(locale, 'Customer Care', '고객 케어'),
    status: 'Online',
    mission: txt(locale, 'Improve support quality, FAQs, reviews, and retention workflows.', '고객 지원 품질, FAQ, 리뷰, 리텐션 흐름을 개선합니다.'),
    currentTasks: txt(locale, 'Early beta FAQ draft|User issue tagging', '초기 베타 FAQ 초안|사용자 이슈 태깅').split('|'),
    reportSummary: txt(locale, 'Support categories should be defined before wider user acquisition begins.', '더 넓은 사용자 유입 전에 지원 카테고리를 정의해야 합니다.'),
  },
  {
    name: 'Ella',
    role: txt(locale, 'Brand Designer', '브랜드 디자이너'),
    department: txt(locale, 'Creative Direction', '크리에이티브 디렉션'),
    status: 'Reviewing',
    mission: txt(locale, 'Design brand visuals, launch assets, and investor-facing materials.', '브랜드 비주얼, 런칭 에셋, 투자자용 자료를 설계합니다.'),
    currentTasks: txt(locale, 'Coffee Atlas visual system|Launch hero asset concepts', 'Coffee Atlas 비주얼 시스템|런칭 히어로 에셋 컨셉').split('|'),
    reportSummary: txt(locale, 'Need a more consumer-facing tone for mass-market adoption.', '대중화를 위해 더 소비자 친화적인 톤이 필요합니다.'),
  },
];

export const getProjects = (locale: Locale): Project[] => [
  {
    id: 'coffee-atlas-commercialization',
    name: txt(locale, 'Coffee Atlas Commercialization & Mass Adoption', '커피 아틀라스 상용화 및 대중화'),
    progress: 28,
    owner: 'Jayden + Theo + Sophia',
    due: txt(locale, 'Phase 1 / June 30', '1차 목표 / 6월 30일'),
    status: 'On Track',
    summary: txt(locale, 'Turn Coffee Atlas from a promising concept into a launch-ready consumer product with working acquisition, retention, and monetization hypotheses.', 'Coffee Atlas를 개념 단계에서 벗어나 유입, 리텐션, 수익화 가설이 있는 출시 준비형 소비자 제품으로 전환합니다.'),
    category: txt(locale, 'Strategic Priority', '전략 우선 프로젝트'),
  },
  {
    id: 'honey-roi-launch',
    name: txt(locale, 'Honey & Roi Gift Set Launch', 'Honey & Roi 선물세트 런칭'),
    progress: 52,
    owner: 'Jayden + Sophia',
    due: txt(locale, 'June 12', '6월 12일'),
    status: 'Needs Review',
    summary: txt(locale, 'Packaging, launch content, and supplier economics are under active review.', '패키징, 런칭 콘텐츠, 공급가 구조를 검토 중입니다.'),
    category: txt(locale, 'Consumer Launch', '소비재 런칭'),
  },
  {
    id: 'insurance-search-mvp',
    name: txt(locale, 'Insurance Policy Search MVP', '보험 약관 검색 MVP'),
    progress: 22,
    owner: 'Theo + Irene',
    due: txt(locale, 'July 8', '7월 8일'),
    status: 'At Risk',
    summary: txt(locale, 'Early validation is promising, but legal constraints and search accuracy remain open.', '초기 검증은 긍정적이지만 법무 제약과 검색 정확도 이슈가 남아 있습니다.'),
    category: txt(locale, 'R&D Exploration', 'R&D 탐색 과제'),
  },
];

export const getProjectWorkspace = (locale: Locale, projectId: ProjectId): ProjectWorkspace => {
  if (projectId === 'coffee-atlas-commercialization') {
    return {
      id: projectId,
      title: txt(locale, 'Coffee Atlas Commercialization & Mass Adoption', '커피 아틀라스 상용화 및 대중화'),
      subtitle: txt(locale, 'Company-wide operating workspace', '전사 운영 워크스페이스'),
      objective: txt(locale, 'Build the first commercially viable version of Coffee Atlas and prove that everyday users can discover, upload, save, and return with repeat value.', 'Coffee Atlas의 첫 상용 가능 버전을 만들고, 일반 사용자가 탐색하고 업로드하고 저장하고 다시 돌아오는 반복 가치를 증명합니다.'),
      stage: txt(locale, 'Strategy to MVP Execution', '전략 수립에서 MVP 실행 단계'),
      progress: 28,
      owner: 'Jayden / COO',
      targetUsers: txt(locale, 'Coffee-curious consumers, casual home brewers, and recommendation-seeking mobile users.', '커피에 관심 있는 일반 소비자, 홈브루어 입문층, 추천 탐색형 모바일 사용자'),
      focusAreas: txt(locale, 'Onboarding and taste profile|Recommendation engine UX|Photo upload and save flow|Retention loop design|Commercial pricing hypothesis', '온보딩 및 취향 프로필|추천 경험 UX|사진 업로드 및 저장 플로우|리텐션 루프 설계|상용 가격 가설').split('|'),
      kpis: [
        { title: txt(locale, 'Target Signups', '목표 가입자'), value: '3,000', change: txt(locale, 'Phase 1 launch target', '1차 출시 목표'), tone: 'navy' },
        { title: txt(locale, 'Activation Rate', '활성화율'), value: '42%', change: txt(locale, 'Signup to first recommendation', '가입 후 첫 추천 완료 기준'), tone: 'default' },
        { title: txt(locale, '7-Day Retention', '7일 리텐션'), value: '25%', change: txt(locale, 'Initial benchmark goal', '초기 기준 목표'), tone: 'gold' },
        { title: txt(locale, 'Monetization Readiness', '수익화 준비도'), value: '3 models', change: txt(locale, 'Subscription, partner listing, affiliate', '구독, 제휴 노출, 어필리에이트'), tone: 'gold' },
      ],
      decisions: [
        {
          title: txt(locale, 'Lock MVP scope for launch phase 1', '1차 출시용 MVP 범위 확정'),
          owner: 'CEO + COO + CTO',
          due: txt(locale, 'May 28', '5월 28일'),
          note: txt(locale, 'Choose between lean recommendation-only MVP or upload-enabled MVP.', '추천 중심 MVP와 업로드 포함 MVP 중 우선 범위를 결정해야 합니다.'),
        },
        {
          title: txt(locale, 'Approve first pricing hypothesis', '1차 가격 가설 승인'),
          owner: 'CEO + CFO',
          due: txt(locale, 'May 30', '5월 30일'),
          note: txt(locale, 'Decide whether early revenue should focus on subscription or partner-affiliate experiments.', '초기 매출을 구독 중심으로 볼지, 파트너/어필리에이트 실험 중심으로 볼지 정해야 합니다.'),
        },
        {
          title: txt(locale, 'Approve upload-policy baseline', '업로드 정책 베이스라인 승인'),
          owner: 'CEO + Legal',
          due: txt(locale, 'June 1', '6월 1일'),
          note: txt(locale, 'User image upload terms, moderation rules, and retention language need sign-off.', '사용자 이미지 업로드 약관, 모더레이션 규칙, 보관 문구에 대한 승인 필요합니다.'),
        },
      ],
      risks: [
        {
          title: txt(locale, 'User upload consent and rights', '사용자 업로드 동의 및 권리'),
          description: txt(locale, 'Commercial rollout should not proceed without clear consent, rights usage, and deletion policy for uploaded coffee photos.', '업로드된 커피 사진에 대한 동의, 사용 권리, 삭제 정책이 명확하지 않으면 상용화 진행이 어렵습니다.'),
          level: 'Critical',
        },
        {
          title: txt(locale, 'Activation funnel uncertainty', '활성화 퍼널 불확실성'),
          description: txt(locale, 'The product needs strong onboarding and first-value moments, otherwise paid acquisition will burn inefficiently.', '온보딩과 첫 가치 경험이 약하면 유료 유입 효율이 급격히 떨어질 수 있습니다.'),
          level: 'High',
        },
        {
          title: txt(locale, 'Monetization too early vs too late', '수익화 타이밍 리스크'),
          description: txt(locale, 'Pushing monetization too early can hurt retention, but waiting too long weakens commercialization confidence.', '수익화를 너무 빨리 밀면 리텐션이 약해지고, 너무 늦으면 상용화 확신이 떨어집니다.'),
          level: 'Medium',
        },
      ],
      departments: [
        {
          department: 'COO',
          executive: 'Jayden',
          role: txt(locale, 'Translate CEO vision into a cross-functional operating plan.', 'CEO 비전을 전사 실행 계획으로 전환'),
          currentActions: txt(locale, 'Run a weekly operating cadence|Map cross-team dependencies|Keep decision queue visible', '주간 운영 리듬 운영|부서 간 의존성 맵핑|의사결정 대기열 관리').split('|'),
          nextActions: txt(locale, 'Finalize phase-1 milestone map|Open launch-readiness checklist', '1차 마일스톤 맵 확정|출시 준비 체크리스트 오픈').split('|'),
          risks: txt(locale, 'Scope drift between CTO and CMO', 'CTO와 CMO 간 범위 확장 가능성').split('|'),
          health: 'Strong',
        },
        {
          department: 'CTO',
          executive: 'Theo',
          role: txt(locale, 'Ship the first commercially viable product loop.', '상용 가능한 첫 제품 루프 구축'),
          currentActions: txt(locale, 'Define MVP feature boundaries|Harden photo upload flow|Design event tracking points', 'MVP 기능 경계 정의|사진 업로드 흐름 안정화|이벤트 트래킹 포인트 설계').split('|'),
          nextActions: txt(locale, 'Prepare beta-ready release board|Estimate post-MVP roadmap', '베타 준비용 릴리즈 보드 구성|MVP 이후 로드맵 산정').split('|'),
          risks: txt(locale, 'Upload policy may block rollout', '업로드 정책이 출시를 지연시킬 수 있음').split('|'),
          health: 'Watch',
        },
        {
          department: 'CMO',
          executive: 'Sophia',
          role: txt(locale, 'Turn the product into a mass-adoption growth story.', '제품을 대중 확장 가능한 성장 스토리로 전환'),
          currentActions: txt(locale, 'Refine positioning for non-expert users|Draft launch content pillars|Define first three channels', '비전문 사용자용 포지셔닝 정리|런칭 콘텐츠 축 설계|초기 3개 채널 정의').split('|'),
          nextActions: txt(locale, 'Create acquisition experiment plan|Write landing page hierarchy', '유입 실험 계획 작성|랜딩페이지 정보 구조 작성').split('|'),
          risks: txt(locale, 'Message may still feel too niche for broader users', '메시지가 아직 대중에게는 니치하게 느껴질 수 있음').split('|'),
          health: 'Strong',
        },
        {
          department: 'CFO',
          executive: 'Martin',
          role: txt(locale, 'Pressure-test pricing, CAC, and revenue confidence.', '가격, CAC, 매출 가설 검증'),
          currentActions: txt(locale, 'Model subscription and affiliate options|Estimate break-even acquisition efficiency', '구독 및 어필리에이트 모델링|손익분기 유입 효율 추정').split('|'),
          nextActions: txt(locale, 'Build monthly scenario sheet|Define payback expectations', '월별 시나리오 시트 작성|회수 기간 기대치 정의').split('|'),
          risks: txt(locale, 'Retention assumptions are still weak', '리텐션 가정이 아직 약함').split('|'),
          health: 'Watch',
        },
        {
          department: 'Legal',
          executive: 'Irene',
          role: txt(locale, 'Remove launch blockers around user content and privacy.', '사용자 콘텐츠와 개인정보 관련 출시 블로커 제거'),
          currentActions: txt(locale, 'Review privacy policy gaps|Draft upload consent language|Review moderation baseline', '개인정보처리방침 공백 검토|업로드 동의 문구 초안|모더레이션 기준 검토').split('|'),
          nextActions: txt(locale, 'Approve final terms pack|Escalate unresolved policy gaps', '최종 약관 패키지 승인|정책 공백 이슈 상향').split('|'),
          risks: txt(locale, 'Unresolved image rights and retention language', '이미지 권리 및 보관 문구 미확정').split('|'),
          health: 'Blocked',
        },
        {
          department: 'Data',
          executive: 'Kay',
          role: txt(locale, 'Make commercialization measurable from day one.', '첫날부터 상용화가 측정 가능하도록 설계'),
          currentActions: txt(locale, 'Define north-star metric|Map signup-to-recommendation funnel|Draft weekly KPI review template', '노스스타 지표 정의|가입-추천 완료 퍼널 설계|주간 KPI 리뷰 템플릿 작성').split('|'),
          nextActions: txt(locale, 'Recommend KPI alert thresholds|Build launch metric scorecard', 'KPI 경보 기준 제안|런칭 지표 스코어카드 작성').split('|'),
          risks: txt(locale, 'Noisy tracking can hide true activation problems', '이벤트 설계가 부정확하면 실제 활성화 문제를 숨길 수 있음').split('|'),
          health: 'Strong',
        },
      ],
    };
  }

  if (projectId === 'honey-roi-launch') {
    return {
      id: projectId,
      title: txt(locale, 'Honey & Roi Gift Set Launch', 'Honey & Roi 선물세트 런칭'),
      subtitle: txt(locale, 'Secondary launch track', '보조 런칭 트랙'),
      objective: txt(locale, 'Prepare the gift set offer, packaging, and launch assets for market release.', '선물세트 상품 구성, 패키징, 런칭 에셋을 정리해 출시 준비를 완료합니다.'),
      stage: txt(locale, 'Packaging and launch prep', '패키징 및 런칭 준비'),
      progress: 52,
      owner: 'Jayden / COO',
      targetUsers: txt(locale, 'Office workers and gifting buyers.', '직장인 및 선물 구매자'),
      focusAreas: txt(locale, 'Packaging|Content|Supplier economics', '패키징|콘텐츠|공급가').split('|'),
      kpis: [],
      decisions: [],
      risks: [],
      departments: [],
    };
  }

  return {
    id: projectId,
    title: txt(locale, 'Insurance Policy Search MVP', '보험 약관 검색 MVP'),
    subtitle: txt(locale, 'Exploration track', '탐색 트랙'),
    objective: txt(locale, 'Validate document search utility and legal feasibility.', '문서 검색 유용성과 법무 가능성을 검증합니다.'),
    stage: txt(locale, 'Research and architecture', '리서치 및 아키텍처'),
    progress: 22,
    owner: 'Theo / CTO',
    targetUsers: txt(locale, 'Insurance information seekers.', '보험 정보 탐색 사용자'),
    focusAreas: txt(locale, 'Search quality|Document handling|Legal feasibility', '검색 품질|문서 처리|법무 가능성').split('|'),
    kpis: [],
    decisions: [],
    risks: [],
    departments: [],
  };
};

export const getDashboardRisks = (locale: Locale): RiskItem[] => [
  {
    title: txt(locale, 'Privacy consent required', '개인정보 동의 필요'),
    description: txt(locale, 'Coffee Atlas upload and profile flows still need final consent language and retention policy alignment.', 'Coffee Atlas 업로드 및 프로필 흐름은 최종 동의 문구와 보관 정책 정렬이 필요합니다.'),
    level: 'High',
  },
  {
    title: txt(locale, 'MVP scope drift risk', 'MVP 범위 확장 리스크'),
    description: txt(locale, 'Commercialization speed can slow down if too many “nice-to-have” features are pulled into phase 1.', '1차 단계에 부가 기능이 과도하게 들어오면 상용화 속도가 느려질 수 있습니다.'),
    level: 'Medium',
  },
  {
    title: txt(locale, 'Activation benchmark not proven', '활성화 기준 미검증'),
    description: txt(locale, 'The first-value loop still needs measurable proof before aggressive user acquisition starts.', '공격적인 유입 시작 전 첫 가치 루프의 실측 검증이 필요합니다.'),
    level: 'Critical',
  },
];

export const getReports = (locale: Locale): ReportItem[] => [
  {
    title: txt(locale, 'Coffee Atlas commercialization operating review', 'Coffee Atlas 상용화 운영 리뷰'),
    category: txt(locale, 'Executive', '경영진'),
    generatedAt: txt(locale, 'Today 09:10', '오늘 09:10'),
    summary: txt(locale, 'Mapped the cross-functional path from product concept to commercially testable launch.', '제품 개념에서 상용 검증 가능한 출시까지의 전사 실행 경로를 정리했습니다.'),
  },
  {
    title: txt(locale, 'Coffee Atlas activation funnel proposal', 'Coffee Atlas 활성화 퍼널 제안'),
    category: txt(locale, 'Data', '데이터'),
    generatedAt: txt(locale, 'Today 10:25', '오늘 10:25'),
    summary: txt(locale, 'Defined sign-up, first recommendation, first save, and return metrics for MVP tracking.', '가입, 첫 추천, 첫 저장, 재방문 지표를 MVP 추적 기준으로 정의했습니다.'),
  },
  {
    title: txt(locale, 'Coffee Atlas launch messaging framework', 'Coffee Atlas 런칭 메시지 프레임워크'),
    category: txt(locale, 'Marketing', '마케팅'),
    generatedAt: txt(locale, 'Yesterday', '어제'),
    summary: txt(locale, 'Shifted positioning toward everyday discovery and repeat utility instead of niche coffee expertise.', '니치 커피 전문가향 메시지에서 일상 탐색 및 반복 사용 가치 중심으로 포지셔닝을 조정했습니다.'),
  },
  {
    title: txt(locale, 'User upload consent and legal review', '사용자 업로드 동의 및 법무 검토'),
    category: txt(locale, 'Legal', '법무'),
    generatedAt: txt(locale, 'Yesterday', '어제'),
    summary: txt(locale, 'Highlighted user-generated content policy gaps blocking broader commercialization.', '대중화 진행을 막는 UGC 정책 공백을 정리했습니다.'),
  },
  {
    title: txt(locale, 'Monthly business performance summary', '월간 사업 성과 요약'),
    category: txt(locale, 'Finance', '재무'),
    generatedAt: txt(locale, 'May 20', '5월 20일'),
    summary: txt(locale, 'Coffee Atlas has been promoted to the highest strategic priority inside the AI company portfolio.', 'Coffee Atlas가 AI company 포트폴리오 내 최우선 전략 프로젝트로 승격되었습니다.'),
  },
];

export const getFinanceStats = (locale: Locale): StatItem[] => [
  { title: txt(locale, 'Monthly Revenue', '월간 매출'), value: '₩12,400,000', change: txt(locale, '+14.2% vs last month', '전월 대비 +14.2%'), tone: 'gold' },
  { title: txt(locale, 'Monthly Cost', '월간 비용'), value: '₩7,800,000', change: txt(locale, 'Paid media stable', '유료 매체비 안정적'), tone: 'default' },
  { title: txt(locale, 'Gross Margin', '매출총이익률'), value: '42%', change: '+3.5pp', tone: 'navy' },
  { title: txt(locale, 'Net Profit', '순이익'), value: '₩2,600,000', change: txt(locale, 'Healthy trajectory', '건전한 추세'), tone: 'gold' },
  { title: txt(locale, 'Cash Runway', '현금 런웨이'), value: txt(locale, '8.5 months', '8.5개월'), change: txt(locale, 'Assumes current burn', '현재 소진율 기준'), tone: 'default' },
  { title: txt(locale, 'Break-even Sales', '손익분기 매출'), value: '₩9,200,000', change: txt(locale, 'Below current estimate', '현재 예상 매출보다 낮음'), tone: 'navy' },
];

export const getFinanceLineData = (locale: Locale) => [
  { month: txt(locale, 'Jan', '1월'), revenue: 6200000 },
  { month: txt(locale, 'Feb', '2월'), revenue: 7100000 },
  { month: txt(locale, 'Mar', '3월'), revenue: 8600000 },
  { month: txt(locale, 'Apr', '4월'), revenue: 9800000 },
  { month: txt(locale, 'May', '5월'), revenue: 12400000 },
];

export const getFinancePieData = (locale: Locale) => [
  { name: 'Honey & Roi', value: 42 },
  { name: 'Coffee Atlas', value: 28 },
  { name: 'BankDiary', value: 14 },
  { name: txt(locale, 'Insurance Tools', '보험 도구'), value: 9 },
  { name: txt(locale, 'Education', '교육'), value: 7 },
];

export const getMarketingStats = (locale: Locale): StatItem[] => [
  { title: txt(locale, 'Published Contents', '발행 콘텐츠'), value: '24', change: txt(locale, 'This month', '이번 달'), tone: 'default' },
  { title: txt(locale, 'Active Campaigns', '활성 캠페인'), value: '5', change: txt(locale, '2 scaling', '2개 확장 중'), tone: 'navy' },
  { title: txt(locale, 'Estimated Leads', '예상 리드'), value: '186', change: '+19 WoW', tone: 'gold' },
  { title: txt(locale, 'Conversion Rate', '전환율'), value: '4.8%', change: '+0.7pp', tone: 'default' },
  { title: 'ROAS', value: '320%', change: txt(locale, 'Above target', '목표 초과'), tone: 'gold' },
];

export const getCampaigns = (locale: Locale): Campaign[] => [
  {
    name: txt(locale, 'Coffee Atlas early adopter campaign', 'Coffee Atlas 얼리어답터 캠페인'),
    channel: txt(locale, 'SEO + Community + Instagram', 'SEO + 커뮤니티 + 인스타그램'),
    status: 'Active',
    summary: txt(locale, 'Built around discovery stories, coffee taste profiles, and save-worthy recommendations.', '커피 취향 프로필과 저장하고 싶은 추천 경험을 중심으로 설계했습니다.'),
  },
  {
    name: txt(locale, 'Honey & Roi office worker gift campaign', 'Honey & Roi 직장인 선물 캠페인'),
    channel: txt(locale, 'Meta + Landing Page', '메타 + 랜딩페이지'),
    status: 'Optimizing',
    summary: txt(locale, 'Gift positioning is resonating, but Coffee Atlas now receives higher strategic attention.', '선물 포지셔닝은 반응이 좋지만 현재는 Coffee Atlas가 더 높은 전략 우선순위를 갖습니다.'),
  },
  {
    name: txt(locale, 'BankDiary partnership nurture stream', 'BankDiary 제휴 육성 캠페인'),
    channel: txt(locale, 'LinkedIn + Email', '링크드인 + 이메일'),
    status: 'Draft',
    summary: txt(locale, 'Maintained at low intensity while the Coffee Atlas project is being scaled.', 'Coffee Atlas 확장 기간 동안 저강도로 유지됩니다.'),
  },
  {
    name: txt(locale, 'Insurance claim service blog campaign', '보험 청구 서비스 블로그 캠페인'),
    channel: txt(locale, 'Search + Content', '검색 + 콘텐츠'),
    status: 'Draft',
    summary: txt(locale, 'Awaiting legal sign-off before moving back into active publication mode.', '법무 승인 전까지는 초안 상태로 유지됩니다.'),
  },
];

export const getMeetingReports = (locale: Locale): MeetingReport[] => [
  {
    department: 'COO',
    executive: 'Jayden',
    summary: txt(locale, 'Coffee Atlas has become the main coordination track and now drives weekly prioritization.', 'Coffee Atlas가 핵심 조정 트랙이 되었고 주간 우선순위를 이끌고 있습니다.'),
    outcome: txt(locale, 'All departments aligned to the phase-1 commercialization track.', '모든 부서가 1차 상용화 트랙에 정렬되었습니다.'),
  },
  {
    department: 'CTO',
    executive: 'Theo',
    summary: txt(locale, 'Recommendation flow, upload flow, and KPI instrumentation are the top technical pillars.', '추천 흐름, 업로드 흐름, KPI 계측이 핵심 기술 축입니다.'),
    outcome: txt(locale, 'Need scope lock before a beta-ready release board is finalized.', '베타 준비 릴리즈 보드 확정 전 범위 잠금이 필요합니다.'),
  },
  {
    department: 'CMO',
    executive: 'Sophia',
    summary: txt(locale, 'Positioning is being broadened from coffee enthusiasts to everyday discoverers.', '커피 애호가 중심에서 일상 탐색 사용자 중심으로 포지셔닝이 확장되고 있습니다.'),
    outcome: txt(locale, 'Launch narrative needs CEO approval after the MVP scope is fixed.', 'MVP 범위 확정 후 런칭 메시지는 CEO 승인이 필요합니다.'),
  },
  {
    department: 'CFO',
    executive: 'Martin',
    summary: txt(locale, 'The product deserves commercialization focus, but only if retention can justify user acquisition spend.', '리텐션이 유입 비용을 정당화할 수 있어야 본격 상용화 투자가 가능합니다.'),
    outcome: txt(locale, 'Subscription timing remains an open strategic decision.', '구독 전환 시점은 아직 열린 전략 의사결정 항목입니다.'),
  },
  {
    department: txt(locale, 'Product Sourcing', '상품 소싱'),
    executive: 'Leo',
    summary: txt(locale, 'No heavy workload now, but future partner commerce paths are being scanned.', '현재 부하는 크지 않지만 향후 파트너 커머스 경로를 탐색 중입니다.'),
    outcome: txt(locale, 'Keep optional collaboration list warm for later monetization.', '향후 수익화용 협업 리스트를 유지합니다.'),
  },
  {
    department: txt(locale, 'Sales', '세일즈'),
    executive: 'Noah',
    summary: txt(locale, 'B2B expansion is not the first milestone, but partnership packaging should be pre-framed.', 'B2B 확장은 1차 목표는 아니지만 제휴 패키징은 미리 준비해야 합니다.'),
    outcome: txt(locale, 'Hold partnership motion until consumer proof points strengthen.', '소비자 지표가 강화될 때까지 제휴 세일즈는 보류합니다.'),
  },
  {
    department: txt(locale, 'Legal', '법무'),
    executive: 'Irene',
    summary: txt(locale, 'User-generated content policy remains the most material blocker for scale.', 'UGC 정책이 대중화의 가장 큰 블로커입니다.'),
    outcome: txt(locale, 'Policy work moved into the CEO decision queue.', '정책 작업이 CEO 의사결정 대기열로 상향되었습니다.'),
  },
];

export const getProductRows = (locale: Locale): ProductRow[] => [
  { product: txt(locale, 'Drip bag 10-pack', '드립백 10개입'), expectedPrice: '₩16,900', estimatedCost: '₩8,600', expectedMargin: '49%', status: 'Negotiating' },
  { product: txt(locale, 'Drip bag 20-pack', '드립백 20개입'), expectedPrice: '₩29,800', estimatedCost: '₩15,400', expectedMargin: '48%', status: 'Reviewing' },
  { product: txt(locale, 'Cold brew 500ml', '콜드브루 500ml'), expectedPrice: '₩5,200', estimatedCost: '₩2,900', expectedMargin: '44%', status: 'Ready' },
  { product: txt(locale, 'Capsule coffee 30-pack', '캡슐 커피 30개입'), expectedPrice: '₩22,500', estimatedCost: '₩12,100', expectedMargin: '46%', status: 'Negotiating' },
];

export const getKpiDecisionList = (locale: Locale) => [
  txt(locale, 'Approve Coffee Atlas MVP scope lock', 'Coffee Atlas MVP 범위 잠금 승인'),
  txt(locale, 'Approve Coffee Atlas upload policy baseline', 'Coffee Atlas 업로드 정책 베이스라인 승인'),
  txt(locale, 'Review monetization timing and first pricing hypothesis', '수익화 시점 및 1차 가격 가설 검토'),
  txt(locale, 'Finalize launch narrative for mass-market positioning', '대중화 포지셔닝용 런칭 메시지 확정'),
];

export const getMonthlyCommandMetrics = (locale: Locale) => [
  { label: txt(locale, 'CEO commands executed', '실행된 CEO 명령'), value: '128' },
  { label: txt(locale, 'Cross-team automations', '부서 간 자동화'), value: '46' },
  { label: txt(locale, 'Avg response cycle', '평균 응답 사이클'), value: txt(locale, '12 min', '12분') },
];
