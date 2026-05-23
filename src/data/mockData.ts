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
  { title: txt(locale, 'Running Projects', '진행 중 프로젝트'), value: '6', change: txt(locale, '2 need decisions', '2건 의사결정 필요'), tone: 'default' },
  { title: txt(locale, 'Pending CEO Decisions', '대기 중인 CEO 결정'), value: '8', change: txt(locale, '3 urgent today', '오늘 긴급 3건'), tone: 'gold' },
  { title: txt(locale, 'Monthly Revenue Estimate', '월간 예상 매출'), value: '₩12,400,000', change: '+14.2% MoM', tone: 'gold' },
];

export const getDepartmentSummary = (locale: Locale) => [
  { label: txt(locale, 'Operations', '운영'), value: '92%', status: txt(locale, 'Stable', '안정적') },
  { label: txt(locale, 'Marketing Growth', '마케팅 성장'), value: '88%', status: txt(locale, 'Scaling', '확장 중') },
  { label: txt(locale, 'Finance Visibility', '재무 가시성'), value: '81%', status: txt(locale, 'Reviewing', '검토 중') },
  { label: txt(locale, 'Compliance Readiness', '컴플라이언스 준비도'), value: '74%', status: txt(locale, 'Action Needed', '조치 필요') },
];

export const getDepartments = (locale: Locale): Department[] => [
  {
    name: 'Jayden',
    role: txt(locale, 'AI COO / Operations', 'AI COO / 운영'),
    department: txt(locale, 'Operations HQ', '운영 본부'),
    status: 'Online',
    mission: txt(locale, 'Translate CEO directives into cross-functional execution playbooks.', 'CEO 지시를 부서 간 실행 플레이북으로 전환합니다.'),
    currentTasks: txt(locale, 'Weekly executive load balancing|Honey & Roi launch operating cadence', '주간 임원 리소스 밸런싱|Honey & Roi 런칭 운영 리듬 정리').split('|'),
    reportSummary: txt(locale, 'Task delegation latency improved by 18% this week.', '이번 주 태스크 분배 지연 시간이 18% 개선되었습니다.'),
  },
  {
    name: 'Theo',
    role: 'AI CTO / R&D',
    department: txt(locale, 'Engineering Lab', '엔지니어링 랩'),
    status: 'Focused',
    mission: txt(locale, 'Lead app, web, data, and systems development across the company.', '앱, 웹, 데이터, 시스템 개발을 총괄합니다.'),
    currentTasks: txt(locale, 'Coffee Atlas photo upload|Insurance PDF search MVP architecture', 'Coffee Atlas 사진 업로드|보험 PDF 검색 MVP 아키텍처').split('|'),
    reportSummary: txt(locale, 'Upload pipeline and search indexing scope locked for sprint planning.', '업로드 파이프라인과 검색 인덱싱 범위가 스프린트 계획에 맞춰 확정되었습니다.'),
  },
  {
    name: 'Sophia',
    role: 'AI CMO / Marketing',
    department: txt(locale, 'Growth Studio', '그로스 스튜디오'),
    status: 'Online',
    mission: txt(locale, 'Drive campaigns, content, ads, and brand storytelling.', '캠페인, 콘텐츠, 광고, 브랜딩 스토리텔링을 이끕니다.'),
    currentTasks: txt(locale, 'Office worker gift campaign|Hospital partnership nurture funnel', '직장인 선물 캠페인|병원 제휴 리드 육성 퍼널').split('|'),
    reportSummary: txt(locale, 'Lead estimate rose with stronger landing page CTR and content cadence.', '랜딩페이지 CTR과 콘텐츠 리듬 개선으로 예상 리드가 상승했습니다.'),
  },
  {
    name: 'Martin',
    role: 'AI CFO / Finance',
    department: txt(locale, 'Finance Desk', '재무 데스크'),
    status: 'Reviewing',
    mission: txt(locale, 'Optimize revenue, margin, cost structure, and cash runway.', '매출, 마진, 비용 구조, 현금 런웨이를 최적화합니다.'),
    currentTasks: txt(locale, 'Break-even model refresh|Honey & Roi margin analysis', '손익분기 모델 업데이트|Honey & Roi 마진 분석').split('|'),
    reportSummary: txt(locale, 'Marketing spend remains healthy, but supplier pricing sensitivity needs review.', '마케팅 비용은 양호하지만 공급가 민감도 검토가 필요합니다.'),
  },
  {
    name: 'Leo',
    role: txt(locale, 'Product Sourcing Manager', '상품 소싱 매니저'),
    department: txt(locale, 'Supplier Network', '공급사 네트워크'),
    status: 'Focused',
    mission: txt(locale, 'Source products, estimate unit economics, and vet supplier options.', '상품 소싱, 단위 경제성 추정, 공급사 검증을 담당합니다.'),
    currentTasks: txt(locale, 'Capsule coffee shortlist|Drip bag packaging quote comparison', '캡슐 커피 후보 압축|드립백 패키징 견적 비교').split('|'),
    reportSummary: txt(locale, 'Two suppliers cleared MOQ and turnaround benchmarks.', '2개 공급사가 MOQ와 납기 기준을 통과했습니다.'),
  },
  {
    name: 'Noah',
    role: txt(locale, 'Sales Strategy Manager', '세일즈 전략 매니저'),
    department: txt(locale, 'Partnership Growth', '파트너십 성장'),
    status: 'Online',
    mission: txt(locale, 'Develop B2B proposals, channel partnerships, and outbound narratives.', 'B2B 제안서, 채널 파트너십, 아웃바운드 세일즈 내러티브를 설계합니다.'),
    currentTasks: txt(locale, 'Hospital partnership deck|Honey & Roi B2B coffee proposal', '병원 제휴 제안서|Honey & Roi B2B 커피 공급 제안').split('|'),
    reportSummary: txt(locale, 'Decision-maker targeting sharpened with vertical-specific ROI claims.', '업종별 ROI 메시지로 의사결정권자 타깃팅이 정교해졌습니다.'),
  },
  {
    name: 'Irene',
    role: txt(locale, 'Legal & Compliance Manager', '법무 & 컴플라이언스 매니저'),
    department: txt(locale, 'Risk Office', '리스크 오피스'),
    status: 'At Risk',
    mission: txt(locale, 'Reduce legal, privacy, advertising, and compliance exposure.', '법무, 개인정보, 광고, 컴플라이언스 리스크를 줄입니다.'),
    currentTasks: txt(locale, 'Image upload terms|Food labeling review for new packaging', '이미지 업로드 약관|신규 패키지 식품 표시 검토').split('|'),
    reportSummary: txt(locale, 'Customer consent language and ad-claim review are highest-priority blockers.', '고객 동의 문구와 광고 문구 검토가 최우선 블로커입니다.'),
  },
  {
    name: 'Kay',
    role: txt(locale, 'Data Analyst', '데이터 애널리스트'),
    department: txt(locale, 'Insight Unit', '인사이트 유닛'),
    status: 'Focused',
    mission: txt(locale, 'Synthesize business, marketing, customer, and project performance signals.', '사업, 마케팅, 고객, 프로젝트 성과 신호를 통합 분석합니다.'),
    currentTasks: txt(locale, 'Revenue cohort dashboard|Campaign attribution summary', '매출 코호트 대시보드|캠페인 기여도 요약').split('|'),
    reportSummary: txt(locale, 'Best lead quality currently comes from partnership-focused content pieces.', '현재 가장 높은 리드 품질은 파트너십 중심 콘텐츠에서 나옵니다.'),
  },
  {
    name: 'Mina',
    role: 'CS Manager',
    department: txt(locale, 'Customer Care', '고객 케어'),
    status: 'Online',
    mission: txt(locale, 'Improve support quality, FAQs, reviews, and retention workflows.', '고객 지원 품질, FAQ, 리뷰, 리텐션 흐름을 개선합니다.'),
    currentTasks: txt(locale, 'Review tagging system|Return-related FAQ rewrite', '리뷰 태깅 시스템|반품 관련 FAQ 개편').split('|'),
    reportSummary: txt(locale, 'Resolution speed is steady and retention risk remains low.', '해결 속도는 안정적이며 이탈 리스크는 낮습니다.'),
  },
  {
    name: 'Ella',
    role: txt(locale, 'Brand Designer', '브랜드 디자이너'),
    department: txt(locale, 'Creative Direction', '크리에이티브 디렉션'),
    status: 'Reviewing',
    mission: txt(locale, 'Design brand visuals, launch assets, and investor-facing materials.', '브랜드 비주얼, 런칭 에셋, 투자자용 자료를 설계합니다.'),
    currentTasks: txt(locale, 'Gift set packaging mockups|Executive summary visual system', '기프트 세트 패키지 목업|임원 요약 비주얼 시스템').split('|'),
    reportSummary: txt(locale, 'Brand system is cohesive, but final packaging hierarchy needs refinement.', '브랜드 시스템은 탄탄하지만 최종 패키징 정보 구조 보완이 필요합니다.'),
  },
];

export const getProjects = (locale: Locale): Project[] => [
  {
    name: txt(locale, 'Honey & Roi drip bag gift set launch', 'Honey & Roi 드립백 선물세트 런칭'),
    progress: 45,
    owner: 'Jayden + Sophia',
    due: txt(locale, 'May 30', '5월 30일'),
    status: 'On Track',
    summary: txt(locale, 'Product positioning, sourcing validation, and content assets are moving in parallel.', '포지셔닝, 소싱 검증, 콘텐츠 제작이 병렬로 진행 중입니다.'),
  },
  {
    name: txt(locale, 'Coffee Atlas photo upload feature', 'Coffee Atlas 사진 업로드 기능'),
    progress: 60,
    owner: 'Theo',
    due: txt(locale, 'June 5', '6월 5일'),
    status: 'Needs Review',
    summary: txt(locale, 'Frontend UX is aligned, but storage rules and terms copy need final approval.', '프론트 UX는 정리되었지만 저장 규칙과 약관 문구 최종 승인이 필요합니다.'),
  },
  {
    name: txt(locale, 'BankDiary hospital partnership proposal', 'BankDiary 병원 제휴 제안'),
    progress: 35,
    owner: 'Noah',
    due: txt(locale, 'June 10', '6월 10일'),
    status: 'Needs Review',
    summary: txt(locale, 'Proposal strategy is strong; partnership case studies still need packaging.', '제안 전략은 좋지만 제휴 사례 패키징이 더 필요합니다.'),
  },
  {
    name: txt(locale, 'Insurance policy PDF search MVP', '보험 약관 PDF 검색 MVP'),
    progress: 20,
    owner: 'Theo + Kay',
    due: txt(locale, 'June 17', '6월 17일'),
    status: 'At Risk',
    summary: txt(locale, 'Search schema is early and legal review is needed for document handling assumptions.', '검색 스키마는 초기 단계이며 문서 처리 가정에 대한 법무 검토가 필요합니다.'),
  },
  {
    name: txt(locale, 'AI education business package', 'AI 교육 비즈니스 패키지'),
    progress: 30,
    owner: 'Sophia + Noah',
    due: txt(locale, 'June 12', '6월 12일'),
    status: 'On Track',
    summary: txt(locale, 'Offer stack is drafted and sales narrative is being tailored for B2B leads.', '오퍼 구성이 초안 완료되었고 B2B용 세일즈 메시지를 다듬고 있습니다.'),
  },
  {
    name: txt(locale, 'Honey & Roi B2B coffee supply proposal', 'Honey & Roi B2B 커피 공급 제안'),
    progress: 50,
    owner: 'Leo + Martin',
    due: txt(locale, 'June 8', '6월 8일'),
    status: 'On Track',
    summary: txt(locale, 'Unit economics are promising, with one remaining supplier negotiation on MOQ.', '단위 경제성은 유망하며 MOQ 관련 공급사 협상 1건이 남아 있습니다.'),
  },
];

export const getDashboardRisks = (locale: Locale): RiskItem[] => [
  { title: txt(locale, 'Privacy consent required', '개인정보 동의 필요'), description: txt(locale, 'Coffee Atlas image upload flows need explicit consent and retention policy language.', 'Coffee Atlas 이미지 업로드 흐름에는 명시적 동의와 보관 정책 문구가 필요합니다.'), level: 'High' },
  { title: txt(locale, 'Food labeling review required', '식품 표시 검토 필요'), description: txt(locale, 'Honey & Roi packaging claims must be checked before launch artwork approval.', 'Honey & Roi 패키지 문구는 런칭 아트워크 승인 전 검토되어야 합니다.'), level: 'Medium' },
  { title: txt(locale, 'Insurance ad copy risk', '보험 광고 카피 리스크'), description: txt(locale, 'Performance claims in comparison content need tighter review before publishing.', '비교 콘텐츠의 성과 표현은 게시 전 더 엄격한 검토가 필요합니다.'), level: 'Critical' },
];

export const getReports = (locale: Locale): ReportItem[] => [
  { title: txt(locale, 'Honey & Roi drip bag launch profitability review', 'Honey & Roi 드립백 런칭 수익성 검토'), category: txt(locale, 'Finance', '재무'), generatedAt: txt(locale, 'Today 09:10', '오늘 09:10'), summary: txt(locale, 'Identified packaging and MOQ thresholds needed to hold target margin above 40%.', '목표 마진 40% 이상 유지를 위한 패키징 및 MOQ 기준을 도출했습니다.') },
  { title: txt(locale, 'Coffee Atlas Firebase Storage structure proposal', 'Coffee Atlas Firebase Storage 구조 제안'), category: 'R&D', generatedAt: txt(locale, 'Today 10:25', '오늘 10:25'), summary: txt(locale, 'Recommended an asset path strategy for scalable user uploads and moderation.', '확장 가능한 사용자 업로드 및 모더레이션용 에셋 경로 전략을 제안했습니다.') },
  { title: txt(locale, 'BankDiary hospital partnership marketing strategy', 'BankDiary 병원 제휴 마케팅 전략'), category: txt(locale, 'Marketing', '마케팅'), generatedAt: txt(locale, 'Yesterday', '어제'), summary: txt(locale, 'Mapped multi-touch outreach with thought leadership and institutional trust signals.', '전문성 콘텐츠와 기관 신뢰 신호를 결합한 멀티터치 아웃리치를 설계했습니다.') },
  { title: txt(locale, 'Privacy consent and legal risk review', '개인정보 동의 및 법무 리스크 검토'), category: txt(locale, 'Legal', '법무'), generatedAt: txt(locale, 'Yesterday', '어제'), summary: txt(locale, 'Highlighted terms, opt-in, and data retention items requiring immediate updates.', '즉시 업데이트가 필요한 약관, 옵트인, 데이터 보관 항목을 정리했습니다.') },
  { title: txt(locale, 'Monthly business performance summary', '월간 사업 성과 요약'), category: txt(locale, 'Executive', '경영진'), generatedAt: txt(locale, 'May 20', '5월 20일'), summary: txt(locale, 'Revenue is growing while operational load remains manageable across active departments.', '매출은 성장 중이며 활성 부서 전반의 운영 부하는 관리 가능한 수준입니다.') },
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
  { name: 'Coffee Atlas', value: 21 },
  { name: 'BankDiary', value: 17 },
  { name: txt(locale, 'Insurance Tools', '보험 도구'), value: 11 },
  { name: txt(locale, 'Education', '교육'), value: 9 },
];

export const getMarketingStats = (locale: Locale): StatItem[] => [
  { title: txt(locale, 'Published Contents', '발행 콘텐츠'), value: '24', change: txt(locale, 'This month', '이번 달'), tone: 'default' },
  { title: txt(locale, 'Active Campaigns', '활성 캠페인'), value: '5', change: txt(locale, '2 scaling', '2개 확장 중'), tone: 'navy' },
  { title: txt(locale, 'Estimated Leads', '예상 리드'), value: '186', change: '+19 WoW', tone: 'gold' },
  { title: txt(locale, 'Conversion Rate', '전환율'), value: '4.8%', change: '+0.7pp', tone: 'default' },
  { title: 'ROAS', value: '320%', change: txt(locale, 'Above target', '목표 초과'), tone: 'gold' },
];

export const getCampaigns = (locale: Locale): Campaign[] => [
  { name: txt(locale, 'Honey & Roi office worker gift campaign', 'Honey & Roi 직장인 선물 캠페인'), channel: txt(locale, 'Meta + Landing Page', '메타 + 랜딩페이지'), status: 'Active', summary: txt(locale, 'Gift positioning is resonating best with convenience and premium taste messaging.', '편의성과 프리미엄 맛 메시지가 가장 잘 반응하고 있습니다.') },
  { name: txt(locale, 'BankDiary hospital partnership campaign', 'BankDiary 병원 제휴 캠페인'), channel: txt(locale, 'LinkedIn + Email', '링크드인 + 이메일'), status: 'Optimizing', summary: txt(locale, 'Professional trust signals and partnership proof are improving reply quality.', '전문성 신호와 제휴 근거가 응답 품질을 높이고 있습니다.') },
  { name: txt(locale, 'Coffee Atlas recommendation web app campaign', 'Coffee Atlas 추천 웹앱 캠페인'), channel: txt(locale, 'SEO + Blog', 'SEO + 블로그'), status: 'Active', summary: txt(locale, 'Educational comparison posts are pulling sustained top-of-funnel traffic.', '비교형 교육 콘텐츠가 안정적인 상단 퍼널 트래픽을 만들고 있습니다.') },
  { name: txt(locale, 'Insurance claim service blog campaign', '보험 청구 서비스 블로그 캠페인'), channel: txt(locale, 'Search + Content', '검색 + 콘텐츠'), status: 'Draft', summary: txt(locale, 'Awaiting legal sign-off on claims language before broader content rollout.', '광범위한 콘텐츠 전개 전 광고 문구 법무 승인 대기 중입니다.') },
];

export const getMeetingReports = (locale: Locale): MeetingReport[] => [
  { department: 'COO', executive: 'Jayden', summary: txt(locale, 'Execution velocity is stable across launches, partnerships, and technical streams.', '런칭, 제휴, 기술 트랙 전반의 실행 속도는 안정적입니다.'), outcome: txt(locale, 'Recommended escalating two compliance items for CEO review.', '컴플라이언스 이슈 2건을 CEO 검토 안건으로 상향 제안했습니다.') },
  { department: 'CTO', executive: 'Theo', summary: txt(locale, 'Photo upload and PDF search remain top technical priorities this cycle.', '사진 업로드와 PDF 검색이 이번 사이클의 핵심 기술 우선순위입니다.'), outcome: txt(locale, 'Need final data policy requirements before implementation lock.', '구현 확정 전 최종 데이터 정책 요구사항이 필요합니다.') },
  { department: 'CMO', executive: 'Sophia', summary: txt(locale, 'Campaign performance is strongest where product education meets B2B trust-building.', '제품 교육과 B2B 신뢰 구축이 결합된 지점에서 성과가 가장 좋습니다.'), outcome: txt(locale, 'Requested more branded visual assets for next wave of content.', '다음 콘텐츠 웨이브를 위해 브랜드 비주얼 에셋 추가를 요청했습니다.') },
  { department: 'CFO', executive: 'Martin', summary: txt(locale, 'Current revenue outlook supports growth investments if gross margin stays above 40%.', '매출총이익률 40% 이상 유지 시 현재 매출 전망은 성장 투자에 우호적입니다.'), outcome: txt(locale, 'Suggested closer supplier monitoring on gift-set packaging costs.', '선물세트 패키징 원가에 대한 공급사 모니터링 강화를 제안했습니다.') },
  { department: txt(locale, 'Product Sourcing', '상품 소싱'), executive: 'Leo', summary: txt(locale, 'Supplier shortlist is improving, but lead times vary across packaging partners.', '공급사 후보군은 개선되고 있지만 패키징 파트너별 리드타임 편차가 있습니다.'), outcome: txt(locale, 'Negotiation round two scheduled for capsule and cold brew options.', '캡슐과 콜드브루 옵션에 대한 2차 협상을 예정했습니다.') },
  { department: txt(locale, 'Sales', '세일즈'), executive: 'Noah', summary: txt(locale, 'Hospital and B2B coffee proposals need tighter ROI framing for faster decisions.', '병원 및 B2B 커피 제안서는 더 빠른 의사결정을 위한 ROI 프레이밍이 필요합니다.'), outcome: txt(locale, 'Refining proposal decks and proof points this week.', '이번 주 제안서와 근거 포인트를 정교화합니다.') },
  { department: txt(locale, 'Legal', '법무'), executive: 'Irene', summary: txt(locale, 'Privacy language and ad-copy substantiation remain the largest risk areas.', '개인정보 문구와 광고 카피 근거화가 가장 큰 리스크 영역입니다.'), outcome: txt(locale, 'Requested policy and terms revisions before feature launch approvals.', '기능 출시 승인 전에 정책 및 약관 수정이 필요합니다.') },
];

export const getProductRows = (locale: Locale): ProductRow[] => [
  { product: txt(locale, 'Drip bag 10-pack', '드립백 10개입'), expectedPrice: '₩16,900', estimatedCost: '₩8,600', expectedMargin: '49%', status: 'Negotiating' },
  { product: txt(locale, 'Drip bag 20-pack', '드립백 20개입'), expectedPrice: '₩29,800', estimatedCost: '₩15,400', expectedMargin: '48%', status: 'Reviewing' },
  { product: txt(locale, 'Cold brew 500ml', '콜드브루 500ml'), expectedPrice: '₩5,200', estimatedCost: '₩2,900', expectedMargin: '44%', status: 'Ready' },
  { product: txt(locale, 'Capsule coffee 30-pack', '캡슐 커피 30개입'), expectedPrice: '₩22,500', estimatedCost: '₩12,100', expectedMargin: '46%', status: 'Negotiating' },
];

export const getKpiDecisionList = (locale: Locale) => [
  txt(locale, 'Honey & Roi packaging copy final approval', 'Honey & Roi 포장 문구 최종 승인'),
  txt(locale, 'Coffee Atlas photo upload legal terms confirmation', 'Coffee Atlas 사진 업로드 법적 약관 확인'),
  txt(locale, 'BankDiary hospital proposal pricing tier decision', 'BankDiary 병원 제안 가격 티어 결정'),
  txt(locale, 'Insurance blog campaign claim wording review', '보험 블로그 캠페인 문구 검토'),
];

export const getMonthlyCommandMetrics = (locale: Locale) => [
  { label: txt(locale, 'CEO commands executed', '실행된 CEO 명령'), value: '128' },
  { label: txt(locale, 'Cross-team automations', '부서 간 자동화'), value: '46' },
  { label: txt(locale, 'Avg response cycle', '평균 응답 사이클'), value: txt(locale, '12 min', '12분') },
];
