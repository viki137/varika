import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Condition = 'new' | 'like_new' | 'good' | 'fair' | 'poor';
export type ListingStatus = 'active' | 'sold' | 'removed';

export interface ListingSpecs {
  ram?: string;
  storage?: string;
  cpu?: string;
  gpu?: string;
  screen?: string;
  battery?: string;
  weight?: string;
  os?: string;
}

export interface Listing {
  id: string;
  title: string;
  brand: string;
  model: string;
  price: number;
  condition: Condition;
  description: string;
  specs: ListingSpecs;
  image_url: string;
  seller_name: string;
  seller_email: string;
  seller_phone: string | null;
  location: string;
  status: ListingStatus;
  views: number;
  created_at: string;
  updated_at: string;
}

export type NewListing = Omit<Listing, 'id' | 'views' | 'status' | 'created_at' | 'updated_at'>;
