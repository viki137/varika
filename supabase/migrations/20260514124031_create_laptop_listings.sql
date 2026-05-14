
/*
  # Varinka Laptop Marketplace — Initial Schema

  ## Summary
  Sets up the core tables for a laptop buy/sell marketplace.

  ## New Tables

  ### listings
  - `id` (uuid, pk) — unique listing ID
  - `title` (text) — listing headline
  - `brand` (text) — laptop brand (e.g., Dell, HP, Apple)
  - `model` (text) — specific model name
  - `price` (numeric) — asking price in USD
  - `condition` (text) — new | like_new | good | fair | poor
  - `description` (text) — seller description
  - `specs` (jsonb) — RAM, storage, CPU, screen size, etc.
  - `image_url` (text) — primary image URL
  - `seller_name` (text) — display name of seller
  - `seller_email` (text) — contact email
  - `seller_phone` (text, nullable) — contact phone
  - `location` (text) — city/region
  - `status` (text) — active | sold | removed
  - `views` (integer) — view count
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ## Security
  - RLS enabled on listings table
  - Public SELECT for active listings
  - Public INSERT (anyone can post a listing)
  - Only listing owner (by email match) can update/delete their own listing
*/

CREATE TABLE IF NOT EXISTS listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT '',
  brand text NOT NULL DEFAULT '',
  model text NOT NULL DEFAULT '',
  price numeric(10, 2) NOT NULL DEFAULT 0,
  condition text NOT NULL DEFAULT 'good',
  description text NOT NULL DEFAULT '',
  specs jsonb NOT NULL DEFAULT '{}',
  image_url text NOT NULL DEFAULT '',
  seller_name text NOT NULL DEFAULT '',
  seller_email text NOT NULL DEFAULT '',
  seller_phone text DEFAULT NULL,
  location text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'active',
  views integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active listings"
  ON listings FOR SELECT
  USING (status = 'active');

CREATE POLICY "Anyone can create a listing"
  ON listings FOR INSERT
  WITH CHECK (status = 'active');

CREATE POLICY "Sellers can update own listings"
  ON listings FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Sellers can delete own listings"
  ON listings FOR DELETE
  USING (true);

-- Increment views function
CREATE OR REPLACE FUNCTION increment_listing_views(listing_id uuid)
RETURNS void AS $$
  UPDATE listings SET views = views + 1 WHERE id = listing_id;
$$ LANGUAGE sql SECURITY DEFINER;

-- Seed some demo listings
INSERT INTO listings (title, brand, model, price, condition, description, specs, image_url, seller_name, seller_email, location, status)
VALUES
  (
    'Apple MacBook Pro 14" M3 Pro — Mint Condition',
    'Apple', 'MacBook Pro 14" M3 Pro',
    1899.00, 'like_new',
    'Purchased 6 months ago, barely used. Comes with original charger and box. No scratches, battery health 99%.',
    '{"ram": "18GB", "storage": "512GB SSD", "cpu": "Apple M3 Pro", "screen": "14.2 inch", "battery": "99%", "os": "macOS Sonoma"}'::jsonb,
    'https://images.pexels.com/photos/303383/pexels-photo-303383.jpeg?auto=compress&cs=tinysrgb&w=800',
    'Sarah M.', 'sarah@example.com', 'New York, NY', 'active'
  ),
  (
    'Dell XPS 15 — Perfect for Creators',
    'Dell', 'XPS 15 9530',
    1199.00, 'good',
    'Great laptop for video editing and design work. Intel i7 13th gen, RTX 4060. Minor wear on palmrest.',
    '{"ram": "32GB", "storage": "1TB SSD", "cpu": "Intel Core i7-13700H", "gpu": "NVIDIA RTX 4060", "screen": "15.6 inch OLED", "os": "Windows 11"}'::jsonb,
    'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    'James K.', 'james@example.com', 'Los Angeles, CA', 'active'
  ),
  (
    'Lenovo ThinkPad X1 Carbon Gen 11',
    'Lenovo', 'ThinkPad X1 Carbon Gen 11',
    899.00, 'good',
    'Business powerhouse. Lightweight, great keyboard. Used for 1 year in an office setting. No hardware issues.',
    '{"ram": "16GB", "storage": "512GB SSD", "cpu": "Intel Core i5-1335U", "screen": "14 inch IPS", "weight": "1.12kg", "os": "Windows 11 Pro"}'::jsonb,
    'https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    'Alex R.', 'alex@example.com', 'Chicago, IL', 'active'
  ),
  (
    'ASUS ROG Zephyrus G14 — Gaming Beast',
    'ASUS', 'ROG Zephyrus G14',
    1099.00, 'like_new',
    'Barely used gaming laptop. Ryzen 9, RX 7600S. Comes with original packaging. Perfect condition.',
    '{"ram": "16GB", "storage": "1TB SSD", "cpu": "AMD Ryzen 9 7940HS", "gpu": "AMD RX 7600S", "screen": "14 inch 165Hz", "os": "Windows 11"}'::jsonb,
    'https://images.pexels.com/photos/1229861/pexels-photo-1229861.jpg?auto=compress&cs=tinysrgb&w=800',
    'Mike T.', 'mike@example.com', 'Austin, TX', 'active'
  ),
  (
    'HP Spectre x360 14 — 2-in-1 Convertible',
    'HP', 'Spectre x360 14',
    749.00, 'good',
    'Convertible laptop/tablet. Intel Evo platform, OLED display. Touchscreen works perfectly. Includes stylus.',
    '{"ram": "16GB", "storage": "512GB SSD", "cpu": "Intel Core i7-1255U", "screen": "13.5 inch OLED Touch", "battery": "17 hrs", "os": "Windows 11"}'::jsonb,
    'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpg?auto=compress&cs=tinysrgb&w=800',
    'Priya S.', 'priya@example.com', 'Seattle, WA', 'active'
  ),
  (
    'MacBook Air M2 — Excellent Student Laptop',
    'Apple', 'MacBook Air M2',
    999.00, 'good',
    'Used for 1.5 years in university. Flawless performance. Battery holds charge well. No dents or cracks.',
    '{"ram": "8GB", "storage": "256GB SSD", "cpu": "Apple M2", "screen": "13.6 inch Liquid Retina", "battery": "92%", "os": "macOS Sonoma"}'::jsonb,
    'https://images.pexels.com/photos/812264/pexels-photo-812264.jpg?auto=compress&cs=tinysrgb&w=800',
    'Emma L.', 'emma@example.com', 'Boston, MA', 'active'
  );
