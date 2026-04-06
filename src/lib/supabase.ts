import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface EventDetails {
  id: string;
  event_name: string;
  event_date: string;
  location_name: string;
  location_address: string;
  location_lat: number;
  location_lng: number;
  description: string;
  registration_url: string;
  activities: Array<{
    name: string;
    description: string;
  }>;
  scripture_reference: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
