// Describes one ticket option for an event, including its price and starting stock.
export type TicketType = {
  id: string;
  name: string;
  price: number; // whole naira, 0 = free
  remaining: number;
};

// Holds all information needed to display an event and sell its ticket types.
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

// Contact information supplied by the person placing an order.
export type BuyerDetails = {
  name: string;
  email: string;
  phone: string; // stored in one format, e.g. +2348031234567
};

// One ticket type and quantity included in an order.
export type OrderLine = {
  ticketId: string;
  name: string;
  unitPrice: number;
  quantity: number;
};

// A completed purchase, including buyer, event, tickets, price totals, and account owner.
export type Order = {
  reference: string;
  userId: string;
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

// The supported choices for sorting the event list.
export type SortOption = 'date' | 'price';