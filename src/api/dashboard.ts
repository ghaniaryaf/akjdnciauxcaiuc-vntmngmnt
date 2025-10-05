import api from './index';

export const getDashboardStats = () =>
  api.get('/dashboard/stats');

export const getDashboardAnalytics = () =>
  api.get('/dashboard/analytics');