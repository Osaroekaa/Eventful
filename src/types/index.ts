export type TicketType = {
  id: string;
  name: string;
  price: number; // whole naira, 0 = free
  remaining: number;
};

export type Event = {
  id: string;
  title: string;
  category: string;
  city: string;
  venue: string;
  startsAt: string; // ISO 8601 with offset
  image: string;
  organiser: string;
  description: string;
  tickets: TicketType[];
};

export type BuyerDetails = {
  name: string;
  email: string;
  phone: string; // stored in one format, e.g. +2348031234567
};

export type OrderLine = {
  ticketId: string;
  name: string;
  unitPrice: number;
  quantity: number;
};

export type Order = {
  reference: string;
  eventId: string;
  eventTitle: string;
  eventStartsAt: string;
  venue: string;
  city: string;
  buyer: BuyerDetails;
  lines: OrderLine[];
  subtotal: number;
  fee: number;
  total: number;
  createdAt: string; // ISO
};

export type SortOption = 'date' | 'price';