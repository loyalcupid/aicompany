import {
  Activity,
  BarChart3,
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
  MeetingReport,
  NavItem,
  ProductRow,
  Project,
  ReportItem,
  RiskItem,
  StatItem,
} from '../types';

export const navItems: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', sublabel: 'Overview', icon: Activity },
  { key: 'departments', label: 'AI Departments', sublabel: 'Executives', icon: Users },
  { key: 'command', label: 'CEO Command Center', sublabel: 'Control Tower', icon: Building2 },
  { key: 'projects', label: 'Projects', sublabel: 'Execution', icon: BriefcaseBusiness },
  { key: 'meeting', label: 'Executive Meeting', sublabel: 'Weekly Sync', icon: Users },
  { key: 'reports', label: 'Reports', sublabel: 'AI Insights', icon: FileText },
  { key: 'finance', label: 'Finance', sublabel: 'Revenue', icon: HandCoins },
  { key: 'marketing', label: 'Marketing', sublabel: 'Growth', icon: Megaphone },
  { key: 'rnd', label: 'R&D / CTO', sublabel: 'Product Build', icon: Microscope },
  { key: 'sourcing', label: 'Product Sourcing', sublabel: 'Vendors', icon: PackageSearch },
  { key: 'legal', label: 'Legal & Risk', sublabel: 'Compliance', icon: Gavel },
  { key: 'settings', label: 'Settings', sublabel: 'System', icon: Settings },
];

export const dashboardStats: StatItem[] = [
  { title: 'Active AI Staff', value: '10', change: '+2 this quarter', tone: 'navy' },
  { title: 'Running Projects', value: '6', change: '2 need decisions', tone: 'default' },
  { title: 'Pending CEO Decisions', value: '8', change: '3 urgent today', tone: 'gold' },
  { title: 'Monthly Revenue Estimate', value: '₩12,400,000', change: '+14.2% MoM', tone: 'gold' },
];

export const departmentSummary = [
  { label: 'Operations 운영', value: '92%', status: 'Stable' },
  { label: 'Marketing Growth', value: '88%', status: 'Scaling' },
  { label: 'Finance Visibility', value: '81%', status: 'Reviewing' },
  { label: 'Compliance Readiness', value: '74%', status: 'Action Needed' },
];

export const departments: Department[] = [
  {
    name: 'Jayden',
    role: 'AI COO / Operations',
    department: 'Operations HQ',
    status: 'Online',
    mission: 'Translate CEO directives into cross-functional execution playbooks.',
    currentTasks: ['Weekly executive load balancing', 'Honey & Roi launch operating cadence'],
    reportSummary: 'Task delegation latency improved by 18% this week.',
  },
  {
    name: 'Theo',
    role: 'AI CTO / R&D',
    department: 'Engineering Lab',
    status: 'Focused',
    mission: 'Lead app, web, data, and systems development across the company.',
    currentTasks: ['Coffee Atlas photo upload', 'Insurance PDF search MVP architecture'],
    reportSummary: 'Upload pipeline and search indexing scope locked for sprint planning.',
  },
  {
    name: 'Sophia',
    role: 'AI CMO / Marketing',
    department: 'Growth Studio',
    status: 'Online',
    mission: 'Drive campaigns, content, ads, and brand storytelling.',
    currentTasks: ['Office worker gift campaign', 'Hospital partnership nurture funnel'],
    reportSummary: 'Lead estimate rose with stronger landing page CTR and content cadence.',
  },
  {
    name: 'Martin',
    role: 'AI CFO / Finance',
    department: 'Finance Desk',
    status: 'Reviewing',
    mission: 'Optimize revenue, margin, cost structure, and cash runway.',
    currentTasks: ['Break-even model refresh', 'Honey & Roi margin analysis'],
    reportSummary: 'Marketing spend remains healthy, but supplier pricing sensitivity needs review.',
  },
  {
    name: 'Leo',
    role: 'Product Sourcing Manager',
    department: 'Supplier Network',
    status: 'Focused',
    mission: 'Source products, estimate unit economics, and vet supplier options.',
    currentTasks: ['Capsule coffee shortlist', 'Drip bag packaging quote comparison'],
    reportSummary: 'Two suppliers cleared MOQ and turnaround benchmarks.',
  },
  {
    name: 'Noah',
    role: 'Sales Strategy Manager',
    department: 'Partnership Growth',
    status: 'Online',
    mission: 'Develop B2B proposals, channel partnerships, and outbound narratives.',
    currentTasks: ['Hospital partnership deck', 'Honey & Roi B2B coffee proposal'],
    reportSummary: 'Decision-maker targeting sharpened with vertical-specific ROI claims.',
  },
  {
    name: 'Irene',
    role: 'Legal & Compliance Manager',
    department: 'Risk Office',
    status: 'At Risk',
    mission: 'Reduce legal, privacy, advertising, and compliance exposure.',
    currentTasks: ['Image upload terms', 'Food labeling review for new packaging'],
    reportSummary: 'Customer consent language and ad-claim review are highest-priority blockers.',
  },
  {
    name: 'Kay',
    role: 'Data Analyst',
    department: 'Insight Unit',
    status: 'Focused',
    mission: 'Synthesize business, marketing, customer, and project performance signals.',
    currentTasks: ['Revenue cohort dashboard', 'Campaign attribution summary'],
    reportSummary: 'Best lead quality currently comes from partnership-focused content pieces.',
  },
  {
    name: 'Mina',
    role: 'CS Manager',
    department: 'Customer Care',
    status: 'Online',
    mission: 'Improve support quality, FAQs, reviews, and retention workflows.',
    currentTasks: ['Review tagging system', 'Return-related FAQ rewrite'],
    reportSummary: 'Resolution speed is steady and retention risk remains low.',
  },
  {
    name: 'Ella',
    role: 'Brand Designer',
    department: 'Creative Direction',
    status: 'Reviewing',
    mission: 'Design brand visuals, launch assets, and investor-facing materials.',
    currentTasks: ['Gift set packaging mockups', 'Executive summary visual system'],
    reportSummary: 'Brand system is cohesive, but final packaging hierarchy needs refinement.',
  },
];

export const projects: Project[] = [
  {
    name: 'Honey & Roi drip bag gift set launch',
    progress: 45,
    owner: 'Jayden + Sophia',
    due: 'May 30',
    status: 'On Track',
    summary: 'Product positioning, sourcing validation, and content assets are moving in parallel.',
  },
  {
    name: 'Coffee Atlas photo upload feature',
    progress: 60,
    owner: 'Theo',
    due: 'June 5',
    status: 'Needs Review',
    summary: 'Frontend UX is aligned, but storage rules and terms copy need final approval.',
  },
  {
    name: 'BankDiary hospital partnership proposal',
    progress: 35,
    owner: 'Noah',
    due: 'June 10',
    status: 'Needs Review',
    summary: 'Proposal strategy is strong; partnership case studies still need packaging.',
  },
  {
    name: 'Insurance policy PDF search MVP',
    progress: 20,
    owner: 'Theo + Kay',
    due: 'June 17',
    status: 'At Risk',
    summary: 'Search schema is early and legal review is needed for document handling assumptions.',
  },
  {
    name: 'AI education business package',
    progress: 30,
    owner: 'Sophia + Noah',
    due: 'June 12',
    status: 'On Track',
    summary: 'Offer stack is drafted and sales narrative is being tailored for B2B leads.',
  },
  {
    name: 'Honey & Roi B2B coffee supply proposal',
    progress: 50,
    owner: 'Leo + Martin',
    due: 'June 8',
    status: 'On Track',
    summary: 'Unit economics are promising, with one remaining supplier negotiation on MOQ.',
  },
];

export const dashboardRisks: RiskItem[] = [
  {
    title: 'Privacy consent required',
    description: 'Coffee Atlas image upload flows need explicit consent and retention policy language.',
    level: 'High',
  },
  {
    title: 'Food labeling review required',
    description: 'Honey & Roi packaging claims must be checked before launch artwork approval.',
    level: 'Medium',
  },
  {
    title: 'Insurance ad copy risk',
    description: 'Performance claims in comparison content need tighter review before publishing.',
    level: 'Critical',
  },
];

export const reports: ReportItem[] = [
  {
    title: 'Honey & Roi drip bag launch profitability review',
    category: 'Finance',
    generatedAt: 'Today 09:10',
    summary: 'Identified packaging and MOQ thresholds needed to hold target margin above 40%.',
  },
  {
    title: 'Coffee Atlas Firebase Storage structure proposal',
    category: 'R&D',
    generatedAt: 'Today 10:25',
    summary: 'Recommended an asset path strategy for scalable user uploads and moderation.',
  },
  {
    title: 'BankDiary hospital partnership marketing strategy',
    category: 'Marketing',
    generatedAt: 'Yesterday',
    summary: 'Mapped multi-touch outreach with thought leadership and institutional trust signals.',
  },
  {
    title: 'Privacy consent and legal risk review',
    category: 'Legal',
    generatedAt: 'Yesterday',
    summary: 'Highlighted terms, opt-in, and data retention items requiring immediate updates.',
  },
  {
    title: 'Monthly business performance summary',
    category: 'Executive',
    generatedAt: 'May 20',
    summary: 'Revenue is growing while operational load remains manageable across active departments.',
  },
];

export const financeStats: StatItem[] = [
  { title: 'Monthly Revenue', value: '₩12,400,000', change: '+14.2% vs last month', tone: 'gold' },
  { title: 'Monthly Cost', value: '₩7,800,000', change: 'Paid media stable', tone: 'default' },
  { title: 'Gross Margin', value: '42%', change: '+3.5pp', tone: 'navy' },
  { title: 'Net Profit', value: '₩2,600,000', change: 'Healthy trajectory', tone: 'gold' },
  { title: 'Cash Runway', value: '8.5 months', change: 'Assumes current burn', tone: 'default' },
  { title: 'Break-even Sales', value: '₩9,200,000', change: 'Below current estimate', tone: 'navy' },
];

export const financeLineData = [
  { month: 'Jan', revenue: 6200000 },
  { month: 'Feb', revenue: 7100000 },
  { month: 'Mar', revenue: 8600000 },
  { month: 'Apr', revenue: 9800000 },
  { month: 'May', revenue: 12400000 },
];

export const financePieData = [
  { name: 'Honey & Roi', value: 42 },
  { name: 'Coffee Atlas', value: 21 },
  { name: 'BankDiary', value: 17 },
  { name: 'Insurance Tools', value: 11 },
  { name: 'Education', value: 9 },
];

export const marketingStats: StatItem[] = [
  { title: 'Published Contents', value: '24', change: 'This month', tone: 'default' },
  { title: 'Active Campaigns', value: '5', change: '2 scaling', tone: 'navy' },
  { title: 'Estimated Leads', value: '186', change: '+19 WoW', tone: 'gold' },
  { title: 'Conversion Rate', value: '4.8%', change: '+0.7pp', tone: 'default' },
  { title: 'ROAS', value: '320%', change: 'Above target', tone: 'gold' },
];

export const campaigns: Campaign[] = [
  {
    name: 'Honey & Roi office worker gift campaign',
    channel: 'Meta + Landing Page',
    status: 'Active',
    summary: 'Gift positioning is resonating best with convenience and premium taste messaging.',
  },
  {
    name: 'BankDiary hospital partnership campaign',
    channel: 'LinkedIn + Email',
    status: 'Optimizing',
    summary: 'Professional trust signals and partnership proof are improving reply quality.',
  },
  {
    name: 'Coffee Atlas recommendation web app campaign',
    channel: 'SEO + Blog',
    status: 'Active',
    summary: 'Educational comparison posts are pulling sustained top-of-funnel traffic.',
  },
  {
    name: 'Insurance claim service blog campaign',
    channel: 'Search + Content',
    status: 'Draft',
    summary: 'Awaiting legal sign-off on claims language before broader content rollout.',
  },
];

export const meetingReports: MeetingReport[] = [
  {
    department: 'COO',
    executive: 'Jayden',
    summary: 'Execution velocity is stable across launches, partnerships, and technical streams.',
    outcome: 'Recommended escalating two compliance items for CEO review.',
  },
  {
    department: 'CTO',
    executive: 'Theo',
    summary: 'Photo upload and PDF search remain top technical priorities this cycle.',
    outcome: 'Need final data policy requirements before implementation lock.',
  },
  {
    department: 'CMO',
    executive: 'Sophia',
    summary: 'Campaign performance is strongest where product education meets B2B trust-building.',
    outcome: 'Requested more branded visual assets for next wave of content.',
  },
  {
    department: 'CFO',
    executive: 'Martin',
    summary: 'Current revenue outlook supports growth investments if gross margin stays above 40%.',
    outcome: 'Suggested closer supplier monitoring on gift-set packaging costs.',
  },
  {
    department: 'Product Sourcing',
    executive: 'Leo',
    summary: 'Supplier shortlist is improving, but lead times vary across packaging partners.',
    outcome: 'Negotiation round two scheduled for capsule and cold brew options.',
  },
  {
    department: 'Sales',
    executive: 'Noah',
    summary: 'Hospital and B2B coffee proposals need tighter ROI framing for faster decisions.',
    outcome: 'Refining proposal decks and proof points this week.',
  },
  {
    department: 'Legal',
    executive: 'Irene',
    summary: 'Privacy language and ad-copy substantiation remain the largest risk areas.',
    outcome: 'Requested policy and terms revisions before feature launch approvals.',
  },
];

export const productRows: ProductRow[] = [
  {
    product: 'Drip bag 10-pack',
    expectedPrice: '₩16,900',
    estimatedCost: '₩8,600',
    expectedMargin: '49%',
    status: 'Negotiating',
  },
  {
    product: 'Drip bag 20-pack',
    expectedPrice: '₩29,800',
    estimatedCost: '₩15,400',
    expectedMargin: '48%',
    status: 'Reviewing',
  },
  {
    product: 'Cold brew 500ml',
    expectedPrice: '₩5,200',
    estimatedCost: '₩2,900',
    expectedMargin: '44%',
    status: 'Ready',
  },
  {
    product: 'Capsule coffee 30-pack',
    expectedPrice: '₩22,500',
    estimatedCost: '₩12,100',
    expectedMargin: '46%',
    status: 'Negotiating',
  },
];

export const kpiDecisionList = [
  'Honey & Roi 포장 문구 final approval',
  'Coffee Atlas photo upload legal terms confirmation',
  'BankDiary hospital proposal pricing tier decision',
  'Insurance blog campaign claim wording review',
];

export const monthlyCommandMetrics = [
  { label: 'CEO commands executed', value: '128' },
  { label: 'Cross-team automations', value: '46' },
  { label: 'Avg response cycle', value: '12 min' },
];
