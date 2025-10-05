export interface DashboardStats {
  totalEvents: number;
  totalTransactions: number;
  totalRevenue: number;
  totalUsers: number;
}

export interface DashboardAnalytics {
  labels: string[];
  data: number[];
}