import type { LucideIcon } from 'lucide-react';

export type Locale = 'en' | 'ko';

export type PageKey =
  | 'dashboard'
  | 'departments'
  | 'command'
  | 'projects'
  | 'meeting'
  | 'reports'
  | 'finance'
  | 'marketing'
  | 'rnd'
  | 'sourcing'
  | 'legal'
  | 'settings';

export type ProjectId =
  | 'coffee-atlas-commercialization'
  | 'honey-roi-launch'
  | 'insurance-search-mvp';

export interface NavItem {
  key: PageKey;
  label: string;
  sublabel: string;
  icon: LucideIcon;
}

export interface StatItem {
  title: string;
  value: string;
  change: string;
  tone?: 'default' | 'gold' | 'navy';
}

export interface Department {
  name: string;
  role: string;
  department: string;
  status: 'Online' | 'Focused' | 'Reviewing' | 'At Risk';
  mission: string;
  currentTasks: string[];
  reportSummary: string;
}

export interface Project {
  id: ProjectId;
  name: string;
  progress: number;
  owner: string;
  due: string;
  status: 'On Track' | 'Needs Review' | 'At Risk';
  summary: string;
  category: string;
}

export interface RiskItem {
  title: string;
  description: string;
  level: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface ReportItem {
  title: string;
  category: string;
  generatedAt: string;
  summary: string;
}

export interface Campaign {
  name: string;
  channel: string;
  status: 'Active' | 'Optimizing' | 'Draft';
  summary: string;
}

export interface MeetingReport {
  department: string;
  executive: string;
  summary: string;
  outcome: string;
}

export interface ProductRow {
  product: string;
  expectedPrice: string;
  estimatedCost: string;
  expectedMargin: string;
  status: 'Ready' | 'Negotiating' | 'Reviewing';
}

export interface ProjectDecision {
  title: string;
  owner: string;
  due: string;
  note: string;
}

export interface ProjectDepartmentExecution {
  department: string;
  executive: string;
  role: string;
  currentActions: string[];
  nextActions: string[];
  risks: string[];
  health: 'Strong' | 'Watch' | 'Blocked';
}

export interface ProjectWorkspace {
  id: ProjectId;
  title: string;
  subtitle: string;
  objective: string;
  stage: string;
  progress: number;
  owner: string;
  targetUsers: string;
  focusAreas: string[];
  kpis: StatItem[];
  decisions: ProjectDecision[];
  risks: RiskItem[];
  departments: ProjectDepartmentExecution[];
}
