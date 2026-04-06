/*
  # Create Event Details Table for Bethel Camp

  1. New Tables
    - `event_details`
      - `id` (uuid, primary key)
      - `event_name` (text) - Name of the event
      - `event_date` (timestamptz) - Date and time of the event
      - `location_name` (text) - Venue name
      - `location_address` (text) - Full address
      - `location_lat` (numeric) - Latitude for map
      - `location_lng` (numeric) - Longitude for map
      - `description` (text) - About the event
      - `registration_url` (text) - Google Form link
      - `activities` (jsonb) - List of activities
      - `scripture_reference` (text) - Scripture verse
      - `is_active` (boolean) - Whether this is the current event
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `event_details` table
    - Add policy for public read access (everyone can view event details)
    - Add policy for authenticated users to manage events
*/

CREATE TABLE IF NOT EXISTS event_details (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name text NOT NULL DEFAULT 'Bethel Camp',
  event_date timestamptz NOT NULL,
  location_name text NOT NULL DEFAULT '',
  location_address text NOT NULL DEFAULT '',
  location_lat numeric,
  location_lng numeric,
  description text NOT NULL DEFAULT '',
  registration_url text NOT NULL DEFAULT '',
  activities jsonb DEFAULT '[]'::jsonb,
  scripture_reference text DEFAULT 'Surely the Lord is in this place… this is none other than the house of God, this is the gate of heaven. - Genesis 28:16-17',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE event_details ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view event details"
  ON event_details
  FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "Authenticated users can view all events"
  ON event_details
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert events"
  ON event_details
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update events"
  ON event_details
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

INSERT INTO event_details (
  event_name,
  event_date,
  location_name,
  location_address,
  location_lat,
  location_lng,
  description,
  registration_url,
  activities
) VALUES (
  'Bethel - Travail Intercessors Camp',
  '2026-07-15 18:00:00+00',
  'Prayer Center',
  '123 Divine Way, Holy City, HC 12345',
  40.7128,
  -74.0060,
  'Join us for a powerful time of prayer, intercession, and encounter with God. Bethel is a sacred gathering where heaven meets earth, where intercessors unite to seek God''s face and bring down His presence.',
  'https://forms.google.com/your-form-link',
  '[
    {"name": "Prayer Sessions", "description": "Deep intercession and prayer"},
    {"name": "Worship", "description": "Powerful worship and praise"},
    {"name": "Word Ministration", "description": "Teaching and preaching"},
    {"name": "Night Watches", "description": "Late night prayer vigils"}
  ]'::jsonb
);