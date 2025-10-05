export type UserRole = 'CUSTOMER' | 'ORGANIZER' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  profilePicture?: string;
  phoneNumber?: string;
  address?: string;
  referralCode: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: "CUSTOMER" | "ORGANIZER" | "ADMIN";
  referralCode: string;
  profilePicture?: string;
  pointsBalance?: number;
}