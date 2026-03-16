-- It's Salsa Movement — Supabase Schema
-- Run this in your Supabase SQL editor to set up the database

-- ============================================================
-- TABLES
-- ============================================================

CREATE TABLE IF NOT EXISTS classes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  time TIME NOT NULL,
  duration_minutes INTEGER DEFAULT 60,
  location TEXT NOT NULL DEFAULT 'Studio',
  instructor TEXT NOT NULL,
  level TEXT DEFAULT 'All Levels',
  spots_total INTEGER DEFAULT 20,
  spots_booked INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  class_id UUID REFERENCES classes(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  booking_type TEXT NOT NULL CHECK (booking_type IN ('drop_in', 'monthly')),
  amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled', 'pending')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INDEXES
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_classes_date ON classes(date);
CREATE INDEX IF NOT EXISTS idx_bookings_class_id ON bookings(class_id);
CREATE INDEX IF NOT EXISTS idx_bookings_email ON bookings(email);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read classes (public schedule)
CREATE POLICY "Public read classes"
  ON classes
  FOR SELECT
  USING (true);

-- Allow anyone to insert bookings (no auth required)
CREATE POLICY "Public insert bookings"
  ON bookings
  FOR INSERT
  WITH CHECK (true);

-- Allow anon/service role to update classes (for spots_booked increment)
CREATE POLICY "Public update classes spots"
  ON classes
  FOR UPDATE
  USING (true);

-- ============================================================
-- TRIGGER: auto-increment spots_booked when booking is inserted
-- ============================================================

CREATE OR REPLACE FUNCTION increment_spots_booked()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE classes
  SET spots_booked = spots_booked + 1
  WHERE id = NEW.class_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_booking_insert
  AFTER INSERT ON bookings
  FOR EACH ROW
  EXECUTE FUNCTION increment_spots_booked();

-- ============================================================
-- SAMPLE DATA
-- ============================================================

INSERT INTO classes (title, description, date, time, duration_minutes, location, instructor, level, spots_total) VALUES
(
  'Salsa Beginners',
  'Perfect for newcomers to salsa. Learn the basic steps, timing, and connection in a fun, relaxed environment. No partner or prior experience needed.',
  '2026-03-20',
  '19:00',
  75,
  'Dance Studio Roma, Via Example 1',
  'Federico Molendi',
  'Beginner',
  20
),
(
  'Mambo On2',
  'New York style On2 salsa. Deep focus on timing, footwork, body mechanics and partnerwork connection. Intermediate level recommended.',
  '2026-03-22',
  '20:30',
  75,
  'Dance Studio Roma, Via Example 1',
  'Pavle Popovic',
  'Intermediate',
  16
),
(
  'Lady Styling',
  'Feminine movement, body isolation, arm styling, and lady technique. Develop confidence and artistry on the dance floor.',
  '2026-03-25',
  '19:30',
  60,
  'Dance Studio Roma, Via Example 1',
  'Roberta Bagaglini',
  'All Levels',
  14
),
(
  'Salsa Open Level',
  'Open level salsa class exploring turn patterns, cross body leads, and musicality. All levels welcome — dancers with 2+ months experience recommended.',
  '2026-03-27',
  '20:00',
  75,
  'Dance Studio Roma, Via Example 1',
  'Federico Molendi',
  'All Levels',
  20
),
(
  'Mambo On2 Advanced',
  'Advanced On2 partnerwork: intricate combinations, shines, and deep musicality. Solid On2 foundation required.',
  '2026-04-01',
  '21:00',
  75,
  'Dance Studio Roma, Via Example 1',
  'Pavle Popovic',
  'Advanced',
  12
),
(
  'Lady Styling Workshop',
  'Intensive lady styling workshop. Two hours of focused work on body movement, transitions, and personal expression.',
  '2026-04-05',
  '15:00',
  120,
  'Dance Studio Roma, Via Example 1',
  'Roberta Bagaglini',
  'All Levels',
  20
);
