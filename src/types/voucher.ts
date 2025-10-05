export type DiscountType = 'PERCENTAGE' | 'FIXED';

export interface EventVoucher {
  id: string;
  eventId: string;
  code: string;
  discountType: DiscountType;
  discountValue: number;
  maxUsage: number;
  usedCount: number;
  minPurchaseAmount: number;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserCoupon {
  id: string;
  userId: string;
  couponTemplateId: string;
  referralId?: string;
  code: string;
  isUsed: boolean;
  expiryDate: string;
  createdAt: string;
}