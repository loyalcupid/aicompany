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
  name: string;
  progress: number;
  owner: string;
  due: string;
  status: 'On Track' | 'Needs Review' | 'At Risk';
  summary: string;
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
