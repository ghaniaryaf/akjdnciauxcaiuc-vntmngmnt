export interface Event {
  id: string;
  organizerId: string;
  title: string;
  description: string;
  category: string;
  location: string;
  address: string;
  startDate: string;
  endDate: string;
  imageUrl?: string;
  availableSeats: number;
  bookedSeats: number;
  basePrice: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
  ticketTypes: EventTicketType[];
}

export interface EventTicketType {
  id: string;
  eventId: string;
  name: string;
  price: number;
  quantity: number;
  soldQuantity: number;
  description?: string;
  createdAt: string;
  updatedAt: string;
}