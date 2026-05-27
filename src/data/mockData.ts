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
  { title: txt(locale, 'Active AI Staff', '활성 AI 인력'), value: '10', change: txt(locale, 'Planning mode active', '기획 모드 활성화'), tone: 'navy' },
  { title: txt(locale, 'Running Projects', '진행 중 프로젝트'), value: '3', change: txt(locale, 'Coffee Atlas reset to zero', 'Coffee Atlas 제로 상태'), tone: 'default' },
  { title: txt(locale, 'Pending CEO Decisions', '대기 중인 CEO 결정'), value: '4', change: txt(locale, 'Planning decisions only', '기획 의사결정 중심'), tone: 'gold' },
  { title: txt(locale, 'Monthly Revenue Estimate', '월간 예상 매출'), value: '₩12,400,000', change: '+14.2% MoM', tone: 'gold' },
];

export const getDepartmentSummary = (locale: Locale) => [
  { label: txt(locale, 'Operations', '운영'), value: '71%', status: txt(locale, 'Planning', '기획 중') },
  { label: txt(locale, 'Marketing Growth', '마케팅 성장'), value: '54%', status: txt(locale, 'Waiting', '대기 중') },
  { label: txt(locale, 'Finance Visibility', '재무 가시성'), value: '49%', status: txt(locale, 'Framing', '구조 설계 중') },
  { label: txt(locale, 'Compliance Readiness', '컴플라이언스 준비도'), value: '38%', status: txt(locale, 'Not Started', '미착수') },
];

export const getDepartments = (locale: Locale): Department[] => [
  {
    name: 'Jayden',
    role: txt(locale, 'AI COO / Operations', 'AI COO / 운영'),
    department: txt(locale, 'Operations HQ', '운영 본부'),
    status: 'Online',
    mission: txt(locale, 'Translate CEO directives into cross-functional execution playbooks.', 'CEO 지시를 부서 간 실행 계획으로 전환합니다.'),
    currentTasks: txt(locale, 'Project kickoff preparation|Planning workshop agenda', '프로젝트 킥오프 준비|기획 워크숍 아젠다 정리').split('|'),
    reportSummary: txt(locale, 'Coffee Atlas has been reset to a zero-based planning state.', 'Coffee Atlas는 제로 기반 기획 상태로 초기화되었습니다.'),
  },
  {
    name: 'Theo',
    role: 'AI CTO / R&D',
    department: txt(locale, 'Engineering Lab', '엔지니어링 랩'),
    status: 'Focused',
    mission: txt(locale, 'Lead app, web, data, and systems development across the company.', '앱, 웹, 데이터, 시스템 개발을 총괄합니다.'),
    currentTasks: txt(locale, 'Architecture assumption draft|MVP feature discovery', '기술 구조 가정 초안|MVP 기능 탐색').split('|'),
    reportSummary: txt(locale, 'No implementation is locked yet; the team is back at MVP definition.', '아직 구현 확정 항목은 없으며 MVP 정의 단계로 돌아왔습니다.'),
  },
  {
    name: 'Sophia',
    role: 'AI CMO / Marketing',
    department: txt(locale, 'Growth Studio', '그로스 스튜디오'),
    status: 'Online',
    mission: txt(locale, 'Drive campaigns, content, ads, and brand storytelling.', '캠페인, 콘텐츠, 광고, 브랜딩 스토리텔링을 이끕니다.'),
    currentTasks: txt(locale, 'Audience hypothesis setup|Value proposition workshop', '타깃 가설 설정|가치제안 워크숍').split('|'),
    reportSummary: txt(locale, 'Go-to-market messaging has been reset and will be rebuilt from planning.', '고투마켓 메시지는 초기화되었고 기획 단계부터 다시 설계됩니다.'),
  },
  {
    name: 'Martin',
    role: 'AI CFO / Finance',
    department: txt(locale, 'Finance Desk', '재무 데스크'),
    status: 'Reviewing',
    mission: txt(locale, 'Optimize revenue, margin, cost structure, and cash runway.', '매출, 마진, 비용 구조, 현금 런웨이를 최적화합니다.'),
    currentTasks: txt(locale, 'Business model options list|Zero-base cost assumptions', '비즈니스 모델 옵션 리스트|제로 기반 비용 가정').split('|'),
    reportSummary: txt(locale, 'Revenue and pricing work has been reset to first-principles planning.', '매출 및 가격 전략은 첫 원칙 단계부터 다시 설계합니다.'),
  },
  {
    name: 'Leo',
    role: txt(locale, 'Product Sourcing Manager', '상품 소싱 매니저'),
    department: txt(locale, 'Supplier Network', '공급사 네트워크'),
    status: 'Focused',
    mission: txt(locale, 'Source products, estimate unit economics, and vet supplier options.', '상품 소싱, 단위 경제성 추정, 공급사 검증을 담당합니다.'),
    currentTasks: txt(locale, 'No active sourcing task yet|Watch future commerce opportunities', '아직 활성 소싱 업무 없음|향후 커머스 기회 관찰').split('|'),
    reportSummary: txt(locale, 'Sourcing is paused until the project direction is defined.', '프로젝트 방향이 정해질 때까지 소싱 업무는 대기 상태입니다.'),
  },
  {
    name: 'Noah',
    role: txt(locale, 'Sales Strategy Manager', '세일즈 전략 매니저'),
    department: txt(locale, 'Partnership Growth', '파트너십 성장'),
    status: 'Online',
    mission: txt(locale, 'Develop B2B proposals, channel partnerships, and outbound narratives.', 'B2B 제안서, 채널 파트너십, 아웃바운드 세일즈 내러티브를 설계합니다.'),
    currentTasks: txt(locale, 'No outbound motion yet|Partnership map held for later stage', '아직 아웃바운드 실행 없음|제휴 맵은 후속 단계에서 사용').split('|'),
    reportSummary: txt(locale, 'Sales expansion is intentionally paused until the consumer strategy is clarified.', '소비자 전략이 정리될 때까지 세일즈 확장은 의도적으로 보류합니다.'),
  },
  {
    name: 'Irene',
    role: txt(locale, 'Legal & Compliance Manager', '법무 & 컴플라이언스 매니저'),
    department: txt(locale, 'Risk Office', '리스크 오피스'),
    status: 'At Risk',
    mission: txt(locale, 'Reduce legal, privacy, advertising, and compliance exposure.', '법무, 개인정보, 광고, 컴플라이언스 리스크를 줄입니다.'),
    currentTasks: txt(locale, 'Legal checklist draft|Privacy-risk inventory', '법무 체크리스트 초안|개인정보 리스크 목록화').split('|'),
    reportSummary: txt(locale, 'Legal review has been reset to a planning checklist instead of an active blocker list.', '법무 검토는 활성 블로커 목록이 아니라 기획 체크리스트 단계로 초기화되었습니다.'),
  },
  {
    name: 'Kay',
    role: txt(locale, 'Data Analyst', '데이터 애널리스트'),
    department: txt(locale, 'Insight Unit', '인사이트 유닛'),
    status: 'Focused',
    mission: txt(locale, 'Synthesize business, marketing, customer, and project performance signals.', '사업, 마케팅, 고객, 프로젝트 성과 신호를 통합 분석합니다.'),
    currentTasks: txt(locale, 'Initial KPI candidate list|Planning-stage metric framework', '초기 KPI 후보 정리|기획 단계 지표 프레임워크').split('|'),
    reportSummary: txt(locale, 'Metrics have been reset and will be defined from zero during planning.', '지표 체계는 초기화되었고 기획 단계에서 제로부터 정의됩니다.'),
  },
  {
    name: 'Mina',
    role: 'CS Manager',
    department: txt(locale, 'Customer Care', '고객 케어'),
    status: 'Online',
    mission: txt(locale, 'Improve support quality, FAQs, reviews, and retention workflows.', '고객 지원 품질, FAQ, 리뷰, 리텐션 흐름을 개선합니다.'),
    currentTasks: txt(locale, 'Support scenario outline|No live issue stream yet', '고객지원 시나리오 초안|실사용 이슈는 아직 없음').split('|'),
    reportSummary: txt(locale, 'CS planning is waiting for the first user journey to be defined.', 'CS 기획은 첫 사용자 여정이 정의되기를 기다리는 상태입니다.'),
  },
  {
    name: 'Ella',
    role: txt(locale, 'Brand Designer', '브랜드 디자이너'),
    department: txt(locale, 'Creative Direction', '크리에이티브 디렉션'),
    status: 'Reviewing',
    mission: txt(locale, 'Design brand visuals, launch assets, and investor-facing materials.', '브랜드 비주얼, 런칭 에셋, 투자자용 자료를 설계합니다.'),
    currentTasks: txt(locale, 'Brand moodboard reset|Planning-stage visual direction', '브랜드 무드보드 초기화|기획 단계 비주얼 방향 설정').split('|'),
    reportSummary: txt(locale, 'The design direction is back in discovery mode.', '디자인 방향성은 다시 탐색 단계로 돌아갔습니다.'),
  },
];

export const getProjects = (locale: Locale): Project[] => [
  {
    id: 'coffee-atlas-commercialization',
    name: txt(locale, 'Coffee Atlas Commercialization & Mass Adoption', '커피 아틀라스 상용화 및 대중화'),
    progress: 0,
    owner: 'Jayden + CEO',
    due: txt(locale, 'Planning kickoff / TBD', '기획 킥오프 / 미정'),
    status: 'Needs Review',
    summary: txt(locale, 'Reset to a true zero-based planning state so the company can build the project from concept definition step by step.', '제로 기반 기획 상태로 초기화하여, 개념 정의 단계부터 프로젝트를 하나씩 실제로 세워갈 수 있도록 했습니다.'),
    category: txt(locale, 'Planning Stage', '기획 단계'),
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
      subtitle: txt(locale, 'Zero-based planning workspace', '제로 기반 기획 워크스페이스'),
      objective: txt(locale, 'Define what Coffee Atlas should become as a real commercial product before committing to build, launch, or monetization decisions.', 'Coffee Atlas를 실제 상용 제품으로 키우기 전에, 무엇을 만들고 누구를 위한 제품으로 설계할지부터 정의합니다.'),
      stage: txt(locale, 'Planning / Project Definition', '기획 / 프로젝트 정의 단계'),
      progress: 0,
      owner: 'Jayden / COO',
      targetUsers: txt(locale, 'Not fixed yet. To be defined during planning.', '아직 확정 전. 기획 단계에서 정의 예정'),
      focusAreas: txt(locale, 'Problem definition|Target user definition|Core value proposition|MVP scope framing|Initial launch hypothesis', '문제 정의|타깃 사용자 정의|핵심 가치제안|MVP 범위 설정|초기 런칭 가설').split('|'),
      kpis: [
        { title: txt(locale, 'Target Signups', '목표 가입자'), value: '0', change: txt(locale, 'Not set yet', '아직 미설정'), tone: 'navy' },
        { title: txt(locale, 'Activation Rate', '활성화율'), value: '0%', change: txt(locale, 'No benchmark yet', '기준 없음'), tone: 'default' },
        { title: txt(locale, '7-Day Retention', '7일 리텐션'), value: '0%', change: txt(locale, 'No benchmark yet', '기준 없음'), tone: 'gold' },
        { title: txt(locale, 'Monetization Readiness', '수익화 준비도'), value: '0', change: txt(locale, 'Not designed yet', '아직 설계 전'), tone: 'gold' },
      ],
      decisions: [
        {
          title: txt(locale, 'Define the exact problem Coffee Atlas should solve first', 'Coffee Atlas가 가장 먼저 해결할 문제 정의'),
          owner: 'CEO + COO',
          due: txt(locale, 'Planning kickoff', '기획 킥오프'),
          note: txt(locale, 'Before features, the company needs agreement on the product problem, target scenario, and value promise.', '기능보다 먼저 제품 문제, 핵심 사용 시나리오, 가치 약속에 대한 합의가 필요합니다.'),
        },
        {
          title: txt(locale, 'Choose the first target user segment', '첫 타깃 사용자군 선택'),
          owner: 'CEO + CMO + Data',
          due: txt(locale, 'Planning workshop', '기획 워크숍'),
          note: txt(locale, 'The team should choose one core user segment before designing MVP scope or channels.', 'MVP 범위와 채널을 설계하기 전에 핵심 사용자군 하나를 먼저 정해야 합니다.'),
        },
        {
          title: txt(locale, 'Draft the initial MVP scope from zero', '초기 MVP 범위를 제로부터 설계'),
          owner: 'CEO + COO + CTO',
          due: txt(locale, 'After target-user decision', '타깃 사용자 결정 후'),
          note: txt(locale, 'Only after user, problem, and value proposition are fixed should the first MVP scope be outlined.', '사용자, 문제, 가치제안이 정리된 뒤에야 첫 MVP 범위를 잡는 것이 맞습니다.'),
        },
      ],
      risks: [
        {
          title: txt(locale, 'Target user ambiguity', '타깃 사용자 불명확'),
          description: txt(locale, 'The project is reset, so the biggest current risk is choosing too broad a target user too early.', '프로젝트가 초기화된 만큼, 현재 가장 큰 리스크는 타깃 사용자를 너무 넓게 잡는 것입니다.'),
          level: 'Medium',
        },
        {
          title: txt(locale, 'MVP over-expansion', 'MVP 과대 확장'),
          description: txt(locale, 'Because nothing is locked yet, there is a risk that the team tries to include too many features during planning.', '아직 확정된 것이 없기 때문에 기획 단계에서 기능이 과도하게 늘어날 위험이 있습니다.'),
          level: 'Medium',
        },
        {
          title: txt(locale, 'No validated KPI baseline', '검증된 KPI 기준 없음'),
          description: txt(locale, 'The team is starting from zero, so no KPI target or success threshold has been validated yet.', '지금은 0단계라 KPI 목표치와 성공 기준이 아직 검증되지 않았습니다.'),
          level: 'Low',
        },
      ],
      departments: [
        {
          department: 'COO',
          executive: 'Jayden',
          role: txt(locale, 'Lead the project definition and planning workflow.', '프로젝트 정의 및 기획 워크플로우 총괄'),
          currentActions: txt(locale, 'No active execution yet|Waiting for planning kickoff', '아직 실행 단계 아님|기획 킥오프 대기').split('|'),
          nextActions: txt(locale, 'Run kickoff workshop|Define project scope and sequencing', '킥오프 워크숍 진행|프로젝트 범위와 순서 정의').split('|'),
          risks: txt(locale, 'Planning can drift without a clear CEO decision frame', 'CEO 의사결정 프레임이 없으면 기획이 흔들릴 수 있음').split('|'),
          health: 'Watch',
        },
        {
          department: 'CTO',
          executive: 'Theo',
          role: txt(locale, 'Support product architecture thinking before implementation starts.', '구현 전 제품 구조 설계를 지원'),
          currentActions: txt(locale, 'No implementation started|Collect technical assumptions only', '구현 시작 전|기술 가정만 수집 중').split('|'),
          nextActions: txt(locale, 'Define MVP candidate feature set|Outline architecture options', 'MVP 후보 기능 정의|구조 옵션 개요 작성').split('|'),
          risks: txt(locale, 'Features may be discussed before the product problem is clear', '제품 문제가 명확하지 않은 상태에서 기능 논의가 앞설 수 있음').split('|'),
          health: 'Watch',
        },
        {
          department: 'CMO',
          executive: 'Sophia',
          role: txt(locale, 'Help define the user, market, and value proposition from zero.', '사용자, 시장, 가치제안을 제로부터 정의'),
          currentActions: txt(locale, 'No launch messaging active|Planning hypotheses only', '활성 런칭 메시지 없음|가설만 정리 중').split('|'),
          nextActions: txt(locale, 'Define target-user narratives|Draft value proposition options', '타깃 사용자 서사 정의|가치제안 옵션 초안 작성').split('|'),
          risks: txt(locale, 'Positioning can become too broad at the planning stage', '기획 단계에서 포지셔닝이 과도하게 넓어질 수 있음').split('|'),
          health: 'Watch',
        },
        {
          department: 'CFO',
          executive: 'Martin',
          role: txt(locale, 'Frame the business-model and cost assumptions from scratch.', '사업모델과 비용 가정을 처음부터 설계'),
          currentActions: txt(locale, 'No financial model locked|Starting from zero assumptions', '확정 재무모델 없음|제로 가정부터 시작').split('|'),
          nextActions: txt(locale, 'List monetization options|Define what must be measured first', '수익화 옵션 목록화|무엇을 먼저 측정할지 정의').split('|'),
          risks: txt(locale, 'Too-early pricing decisions may distort product planning', '너무 이른 가격 결정이 제품 기획을 왜곡할 수 있음').split('|'),
          health: 'Watch',
        },
        {
          department: 'Legal',
          executive: 'Irene',
          role: txt(locale, 'Identify legal requirements early, before execution starts.', '실행 전에 필요한 법무 요구사항을 조기 식별'),
          currentActions: txt(locale, 'No blocker list yet|Requirements discovery only', '아직 블로커 목록 없음|요구사항 탐색 단계').split('|'),
          nextActions: txt(locale, 'List privacy and upload-policy considerations|Define required policy documents', '개인정보 및 업로드 정책 고려사항 목록화|필요 정책 문서 정의').split('|'),
          risks: txt(locale, 'Unknown legal constraints may appear after product definition', '제품 정의 이후 예상치 못한 법무 제약이 나타날 수 있음').split('|'),
          health: 'Watch',
        },
        {
          department: 'Data',
          executive: 'Kay',
          role: txt(locale, 'Define what success should mean before metrics exist.', '지표가 생기기 전에 성공 기준부터 정의'),
          currentActions: txt(locale, 'No KPI baseline yet|Collect candidate metrics only', 'KPI 기준 아직 없음|후보 지표만 수집').split('|'),
          nextActions: txt(locale, 'Draft north-star metric candidates|Outline planning dashboard structure', '노스스타 지표 후보 작성|기획 단계 대시보드 구조 설계').split('|'),
          risks: txt(locale, 'The team may optimize for metrics before the product concept is stable', '제품 개념이 안정되기 전에 지표 최적화가 먼저 시작될 수 있음').split('|'),
          health: 'Watch',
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
    title: txt(locale, 'Planning ambiguity', '기획 불확실성'),
    description: txt(locale, 'Coffee Atlas is back in planning mode, so the current risk is ambiguity rather than execution delay.', 'Coffee Atlas는 기획 모드로 돌아갔기 때문에 현재 리스크는 실행 지연보다 방향 불확실성에 가깝습니다.'),
    level: 'Medium',
  },
  {
    title: txt(locale, 'MVP scope inflation', 'MVP 범위 확장'),
    description: txt(locale, 'A zero-based reset can create pressure to include too many ideas at once.', '제로 기반 초기화는 아이디어를 한 번에 너무 많이 넣고 싶어지는 압력을 만들 수 있습니다.'),
    level: 'Medium',
  },
  {
    title: txt(locale, 'Missing KPI baseline', 'KPI 기준 부재'),
    description: txt(locale, 'No validated KPI baseline exists yet for the Coffee Atlas planning cycle.', 'Coffee Atlas 기획 사이클에는 아직 검증된 KPI 기준이 없습니다.'),
    level: 'Low',
  },
];

export const getReports = (locale: Locale): ReportItem[] => [
  {
    title: txt(locale, 'Coffee Atlas planning reset brief', 'Coffee Atlas 기획 초기화 브리프'),
    category: txt(locale, 'Executive', '경영진'),
    generatedAt: txt(locale, 'Today 09:10', '오늘 09:10'),
    summary: txt(locale, 'The project has been reset to zero so the company can design it again from the planning stage.', '프로젝트를 제로 상태로 되돌려, 기획 단계부터 다시 설계할 수 있도록 정리했습니다.'),
  },
  {
    title: txt(locale, 'Initial KPI candidate framework', '초기 KPI 후보 프레임워크'),
    category: txt(locale, 'Data', '데이터'),
    generatedAt: txt(locale, 'Today 10:25', '오늘 10:25'),
    summary: txt(locale, 'No KPI is locked yet; the focus is on collecting candidate success metrics.', '확정 KPI는 없으며, 성공 기준 후보를 수집하는 단계입니다.'),
  },
  {
    title: txt(locale, 'Planning-stage value proposition notes', '기획 단계 가치제안 노트'),
    category: txt(locale, 'Marketing', '마케팅'),
    generatedAt: txt(locale, 'Yesterday', '어제'),
    summary: txt(locale, 'Positioning work is reset and waiting for a fresh user/problem definition pass.', '포지셔닝 작업은 초기화되었고 사용자/문제 정의부터 다시 시작합니다.'),
  },
  {
    title: txt(locale, 'Legal requirement discovery memo', '법무 요구사항 탐색 메모'),
    category: txt(locale, 'Legal', '법무'),
    generatedAt: txt(locale, 'Yesterday', '어제'),
    summary: txt(locale, 'No active blocker list yet; only the planning checklist has been opened.', '활성 블로커 목록은 없고, 기획 체크리스트만 열린 상태입니다.'),
  },
  {
    title: txt(locale, 'Monthly business performance summary', '월간 사업 성과 요약'),
    category: txt(locale, 'Finance', '재무'),
    generatedAt: txt(locale, 'May 20', '5월 20일'),
    summary: txt(locale, 'Coffee Atlas has moved from active commercialization back to strategic planning mode.', 'Coffee Atlas는 상용화 실행 단계에서 전략 기획 모드로 되돌아갔습니다.'),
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
    name: txt(locale, 'Coffee Atlas planning hypothesis track', 'Coffee Atlas 기획 가설 트랙'),
    channel: txt(locale, 'Workshop + Messaging Draft', '워크숍 + 메시지 초안'),
    status: 'Draft',
    summary: txt(locale, 'No live acquisition campaign is active; the team is gathering planning assumptions only.', '실행 중인 유입 캠페인은 없고, 기획 가설만 정리하는 단계입니다.'),
  },
  {
    name: txt(locale, 'Honey & Roi office worker gift campaign', 'Honey & Roi 직장인 선물 캠페인'),
    channel: txt(locale, 'Meta + Landing Page', '메타 + 랜딩페이지'),
    status: 'Optimizing',
    summary: txt(locale, 'Gift positioning is resonating, but Coffee Atlas planning now has executive attention.', '선물 포지셔닝은 반응이 좋지만 현재는 Coffee Atlas 기획이 더 높은 경영 관심을 받고 있습니다.'),
  },
  {
    name: txt(locale, 'BankDiary partnership nurture stream', 'BankDiary 제휴 육성 캠페인'),
    channel: txt(locale, 'LinkedIn + Email', '링크드인 + 이메일'),
    status: 'Draft',
    summary: txt(locale, 'Maintained at low intensity while Coffee Atlas planning takes priority.', 'Coffee Atlas 기획이 우선이라 저강도로 유지됩니다.'),
  },
  {
    name: txt(locale, 'Insurance claim service blog campaign', '보험 청구 서비스 블로그 캠페인'),
    channel: txt(locale, 'Search + Content', '검색 + 콘텐츠'),
    status: 'Draft',
    summary: txt(locale, 'Paused in the background while the company re-frames Coffee Atlas.', '회사가 Coffee Atlas를 다시 기획하는 동안 후순위로 유지됩니다.'),
  },
];

export const getMeetingReports = (locale: Locale): MeetingReport[] => [
  {
    department: 'COO',
    executive: 'Jayden',
    summary: txt(locale, 'Coffee Atlas has been reset to a zero-based planning initiative.', 'Coffee Atlas는 제로 기반 기획 프로젝트로 초기화되었습니다.'),
    outcome: txt(locale, 'The next step is a planning kickoff, not execution acceleration.', '다음 단계는 실행 가속이 아니라 기획 킥오프입니다.'),
  },
  {
    department: 'CTO',
    executive: 'Theo',
    summary: txt(locale, 'Technical work is paused until product definition is clarified.', '제품 정의가 정리될 때까지 기술 작업은 보류됩니다.'),
    outcome: txt(locale, 'Architecture discussion will restart after MVP scope framing.', '아키텍처 논의는 MVP 범위 설정 이후 다시 시작합니다.'),
  },
  {
    department: 'CMO',
    executive: 'Sophia',
    summary: txt(locale, 'The market story is being rebuilt from first principles.', '시장 메시지는 첫 원칙 단계부터 다시 설계됩니다.'),
    outcome: txt(locale, 'No launch narrative will be fixed before target users are chosen.', '타깃 사용자를 정하기 전에는 런칭 메시지를 고정하지 않습니다.'),
  },
  {
    department: 'CFO',
    executive: 'Martin',
    summary: txt(locale, 'Financial modeling is reset until the core product assumptions are clear.', '핵심 제품 가정이 명확해질 때까지 재무 모델링은 초기화 상태입니다.'),
    outcome: txt(locale, 'Business model framing starts after problem and user definition.', '사업모델 설계는 문제와 사용자 정의 이후 시작합니다.'),
  },
  {
    department: txt(locale, 'Product Sourcing', '상품 소싱'),
    executive: 'Leo',
    summary: txt(locale, 'No active sourcing stream is needed at the planning reset stage.', '기획 초기화 단계에서는 활성 소싱 트랙이 필요하지 않습니다.'),
    outcome: txt(locale, 'Keep sourcing optional for later commercialization stages.', '소싱은 후속 상용화 단계의 선택 과제로 유지합니다.'),
  },
  {
    department: txt(locale, 'Sales', '세일즈'),
    executive: 'Noah',
    summary: txt(locale, 'Partnership motion is intentionally paused during reset.', '리셋 단계에서는 제휴 세일즈를 의도적으로 보류합니다.'),
    outcome: txt(locale, 'Partnership packaging returns after product positioning is stable.', '제품 포지셔닝이 안정된 뒤 제휴 패키징을 다시 시작합니다.'),
  },
  {
    department: txt(locale, 'Legal', '법무'),
    executive: 'Irene',
    summary: txt(locale, 'Legal work is back to requirement discovery instead of blocker mitigation.', '법무 작업은 블로커 해소가 아니라 요구사항 탐색 단계로 돌아갔습니다.'),
    outcome: txt(locale, 'A planning checklist replaces the old blocker list.', '이전 블로커 목록 대신 기획 체크리스트가 사용됩니다.'),
  },
];

export const getProductRows = (locale: Locale): ProductRow[] => [
  { product: txt(locale, 'Drip bag 10-pack', '드립백 10개입'), expectedPrice: '₩16,900', estimatedCost: '₩8,600', expectedMargin: '49%', status: 'Negotiating' },
  { product: txt(locale, 'Drip bag 20-pack', '드립백 20개입'), expectedPrice: '₩29,800', estimatedCost: '₩15,400', expectedMargin: '48%', status: 'Reviewing' },
  { product: txt(locale, 'Cold brew 500ml', '콜드브루 500ml'), expectedPrice: '₩5,200', estimatedCost: '₩2,900', expectedMargin: '44%', status: 'Ready' },
  { product: txt(locale, 'Capsule coffee 30-pack', '캡슐 커피 30개입'), expectedPrice: '₩22,500', estimatedCost: '₩12,100', expectedMargin: '46%', status: 'Negotiating' },
];

export const getKpiDecisionList = (locale: Locale) => [
  txt(locale, 'Define the first product problem statement', '첫 제품 문제 정의'),
  txt(locale, 'Choose the initial target user segment', '초기 타깃 사용자군 선택'),
  txt(locale, 'Draft the first MVP scope from zero', '첫 MVP 범위 초안 작성'),
  txt(locale, 'Set the planning workshop agenda', '기획 워크숍 아젠다 확정'),
];

export const getMonthlyCommandMetrics = (locale: Locale) => [
  { label: txt(locale, 'CEO commands executed', '실행된 CEO 명령'), value: '128' },
  { label: txt(locale, 'Cross-team automations', '부서 간 자동화'), value: '46' },
  { label: txt(locale, 'Avg response cycle', '평균 응답 사이클'), value: txt(locale, '12 min', '12분') },
];
