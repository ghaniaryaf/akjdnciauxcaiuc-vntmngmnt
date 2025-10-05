import api from './index';

export const login = (payload: { email: string; password: string }) =>
  api.post('/auth/login', payload);

export const register = (payload: {
  email: string;
  password: string;
  fullName: string;
  referralCode?: string;
  role: 'CUSTOMER' | 'ORGANIZER';
  phoneNumber?: string;
}) => api.post('/auth/register', payload);


export const getProfile = () => api.get('/auth/profile');

export const updateProfile = (data: {
  fullName?: string;
  phoneNumber?: string;
  address?: string;
  profilePicture?: string;
}) => api.put('/auth/profile', data);

export const changePassword = (data: {
  oldPassword: string;
  newPassword: string;
}) => api.put('/auth/password', data);