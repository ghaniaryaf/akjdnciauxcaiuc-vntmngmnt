import api from './index';
import { Event } from '@/types/event';

export const getEvents = async (query?: Record<string, any>): Promise<Event[]> => {
  const res = await api.get<{ data: Event[] }>("/events", { params: query });
  return res.data.data; // ✅ unwrap the actual array
};

export const getEventById = async (id: string): Promise<Event> => {
  const res = await api.get<{ data: Event }>(`/events/${id}`);
  return res.data.data; // ✅ unwrap the single event
};

export const createEvent = (data: FormData) =>
  api.post('/events', data, { headers: { 'Content-Type': 'multipart/form-data' } });

export const updateEvent = (id: string, data: FormData) =>
  api.put(`/events/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });

export const updateEventImage = (id: string, image: FormData) =>
  api.patch(`/events/${id}/image`, image, { headers: { 'Content-Type': 'multipart/form-data' } });

export const getOrganizerEvents = () =>
  api.get('/events/organizer/my-events');

export const getEventAnalytics = (id: string) =>
  api.get(`/events/${id}/analytics`);

export async function getTicketById(id: string) {
  const res = await api.get(`/tickets/${id}`);
  return res.data.data;
}