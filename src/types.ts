//Binnenkomende data uit database
export interface Listing {
  id: number;
  user_id: string;
  title: string;
  description: string;
  category: string;
  price: number | null;
  photo_url: string | null;
  seller_name: string;
  seller_contact: string;
  latitude: number | null;
  longitude: number | null;
  sold: boolean;
  created_at: string;
}

export interface Appointment {
  id: number;
  listing_id: number;
  buyer_id: string;
  buyer_name: string;
  buyer_contact: string;
  pickup_at: string;
  created_at: string;
  listing: Listing;
}

//Uitgaande data naar database
export type NewAppointment = Pick<
  Appointment,
  "listing_id" | "buyer_name" | "buyer_contact" | "pickup_at"
>;

export type NewListing = Omit<
  Listing,
  "id" | "user_id" | "sold" | "created_at"
>;

//Async Storage
export interface Profile {
  name: string;
  contact: string;
}

//keuzeopties categorie
export const CATEGORIES: string[] = ["Boeken", "Kot", "Fiets", "Andere"];

// type voor locatie
export interface Position {
  latitude: number;
  longitude: number;
}
