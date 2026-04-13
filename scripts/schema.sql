-- Schema
CREATE SCHEMA IF NOT EXISTS ntier;

-- Projects (Portfolio work cards)
CREATE TABLE IF NOT EXISTS ntier.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  domain text NOT NULL,
  summary text NOT NULL,
  description text,
  status text DEFAULT 'published' CHECK (status IN ('published', 'draft')),
  featured boolean DEFAULT false,
  cover_image_url text,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Insights (Blog / thought leadership posts)
CREATE TABLE IF NOT EXISTS ntier.insights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text NOT NULL,
  body text NOT NULL,
  category text,
  status text DEFAULT 'draft' CHECK (status IN ('published', 'draft')),
  published_at timestamptz,
  cover_image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Contact form submissions (append-only, no deletes)
CREATE TABLE IF NOT EXISTS ntier.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  organization text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Admin user profiles (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS ntier.admin_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  role text DEFAULT 'admin'
);

-- Row Level Security
ALTER TABLE ntier.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE ntier.insights ENABLE ROW LEVEL SECURITY;
ALTER TABLE ntier.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE ntier.admin_profiles ENABLE ROW LEVEL SECURITY;

-- Policies: Projects
CREATE POLICY "Public read published projects"
  ON ntier.projects FOR SELECT
  USING (status = 'published');

CREATE POLICY "Admin full access projects"
  ON ntier.projects FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policies: Insights
CREATE POLICY "Public read published insights"
  ON ntier.insights FOR SELECT
  USING (status = 'published');

CREATE POLICY "Admin full access insights"
  ON ntier.insights FOR ALL
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Policies: Contact Submissions
CREATE POLICY "Public insert contact"
  ON ntier.contact_submissions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admin read contacts"
  ON ntier.contact_submissions FOR SELECT
  USING (auth.role() = 'authenticated');

-- Policies: Admin Profiles
CREATE POLICY "Admin read own profile"
  ON ntier.admin_profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Admin update own profile"
  ON ntier.admin_profiles FOR UPDATE
  USING (auth.uid() = id);
