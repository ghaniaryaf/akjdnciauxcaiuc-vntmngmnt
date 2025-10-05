import api from './index';

export const getEventReviews = (eventId: string, page: number) =>
  api.get(`/reviews/event/${eventId}`);

export const submitReview = (eventId: string, data: {
  rating: number;
  comment?: string;
  transactionId: string;
}) => api.post(`/reviews/event/${eventId}`, data);

export const getUserReviews = () =>
  api.get('/reviews/user/my-reviews');

export const updateReview = (reviewId: string, data: {
  rating: number;
  comment?: string;
}) => api.put(`/reviews/${reviewId}`, data);

export const deleteReview = (reviewId: string) =>
  api.delete(`/reviews/${reviewId}`);