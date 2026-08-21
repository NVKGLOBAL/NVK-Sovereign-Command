
export interface KPI {
  label: string;
  value: string;
  trend: string;
  isPositive: boolean;
}

export interface FunnelStep {
  label: string;
  value: string;
}

export type DivisionLayer = 'revenue_engine' | 'expansion_node' | 'asset_play';

export interface DivisionData {
  id: string; // Added ID for self-reference
  title: string;
  subtitle: string;
  description?: string;
  layer: DivisionLayer;
  priority: number; // 1 (Highest) to 3
  kpis: KPI[];
  chartData: number[];
  labels: string[];
  funnel: FunnelStep[];
  monetization?: string;
  tasks: string[];
  sops: string[];
  goals: string[];
  workflows: string[];
  benefits: string[];
  cta: string;
  squeezePageUrl?: string;
  feedsInto?: string[]; // IDs of divisions this node supports
}

export interface ProTier {
  id: string;
  name: string;
  price: string;
  color: string;
  isCore?: boolean;
  stripePriceId: string;
  features: string[];
  description: string;
  paymentLink?: string;
}

export interface ActivityItem {
  id: string;
  msg: string;
  type: string;
  val: string;
  timestamp: string;
  status?: string;
}

export type ViewType = 'dashboard' | 'research' | 'booklet' | 'strategy';

export interface AgentPlanStep {
  id: string;
  action: string;
  status: 'pending' | 'active' | 'completed' | 'failed';
  observation?: string;
}

export interface AgentState {
  goal: string;
  plan: AgentPlanStep[];
  logs: string[];
  isExecuting: boolean;
}
