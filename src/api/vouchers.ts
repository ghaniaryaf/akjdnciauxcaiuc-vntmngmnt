import api from './index';

export const getActiveVouchers = (eventId: string) =>
  api.get(`/vouchers/event/${eventId}/active`);

export const createVoucher = (eventId: string, data: {
  code: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number;
  maxUsage: number;
  minPurchaseAmount?: number;
  startDate: string;
  endDate: string;
}) => api.post(`/vouchers/event/${eventId}`, data);

export const getEventVouchers = (eventId: string) =>
  api.get(`/vouchers/event/${eventId}`);

export const updateVoucher = (voucherId: string, data: any) =>
  api.put(`/vouchers/${voucherId}/update`, data);

export const deleteVoucher = (voucherId: string) =>
  api.delete(`/vouchers/${voucherId}/delete`);