export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Flight {
  ID: number;
  city: string;
  class: string;
  price: number;
  seats_available: number;
  depart_date: string;
  arrive_date: string;
}

export interface Hotel {
  ID: number;
  name: string;
  city: string;
  address: string;
  price_per_night: number;
  available_rooms: number;
  free_cancellation: boolean;
}

export interface Visa {
  ID: number;
  visa_type: string;
  destination: string;
  travel_date: string;
  status: string;
}

export interface Ticket {
  ID: number;
  subject: string;
  message: string;
  status: string;
}

export interface VisaFormData {
  visa_type: string;
  destination: string;
  travel_date: string;
  passport_number: string;
  nationality: string;
  userId?: number;
}

export interface TicketFormData {
  subject: string;
  message: string;
  userId?: number;
}
