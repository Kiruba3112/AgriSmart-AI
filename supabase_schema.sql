-- AgriSmart AI: Final Production-Grade Supabase Schema (v2.0)
-- -----------------------------------------------------------------------------
-- This schema supports Multi-Tenant RBAC, Field Worker Zone Isolation, 
-- and the Strategic Service Request Dispatch system.
-- -----------------------------------------------------------------------------

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- FRESH INSTALL CLEANUP (DANGER: DELETES ALL DATA)
-- ==========================================
DROP TABLE IF EXISTS public.profiles CASCADE;
DROP TABLE IF EXISTS public.zones CASCADE;
DROP TABLE IF EXISTS public.water_telemetry CASCADE;
DROP TABLE IF EXISTS public.quality_logs CASCADE;
DROP TABLE IF EXISTS public.fertigation_logs CASCADE;
DROP TABLE IF EXISTS public.ai_recommendations CASCADE;
DROP TABLE IF EXISTS public.system_notifications CASCADE;
DROP TABLE IF EXISTS public.dashboard_kpis CASCADE;
DROP TABLE IF EXISTS public.service_requests CASCADE;
DROP TABLE IF EXISTS public.audit_logs CASCADE;

-- ==========================================
-- TABLE DEFINITIONS
-- ==========================================

-- 1. User Profiles (Auth Sync)
-- Defines if a user is an 'admin' or 'user' (field worker) and their zone access.
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    name TEXT,
    email TEXT UNIQUE NOT NULL,
    role TEXT CHECK (role IN ('admin', 'user')) DEFAULT 'user',
    assigned_zones TEXT[] DEFAULT '{}', -- Array of zone names (e.g. ['Zone A', 'Zone B'])
    status TEXT CHECK (status IN ('active', 'inactive')) DEFAULT 'active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Strategic Farm Zones
CREATE TABLE public.zones (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL UNIQUE, -- 'Zone A', 'Zone B', etc.
    crop TEXT NOT NULL,
    moisture NUMERIC NOT NULL,
    ph NUMERIC NOT NULL,
    ec NUMERIC NOT NULL,
    tds NUMERIC NOT NULL,
    status TEXT CHECK (status IN ('optimal', 'warning', 'critical')) DEFAULT 'optimal',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Water Telemetry Hub
CREATE TABLE public.water_telemetry (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    time_recorded TEXT NOT NULL,
    usage NUMERIC NOT NULL,
    irrigation NUMERIC NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Quality Logs (Analytical Tracking)
CREATE TABLE public.quality_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    time_recorded TEXT NOT NULL,
    ph_level NUMERIC NOT NULL,
    ec_level NUMERIC NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. Fertigation Logs (Nutrient History)
CREATE TABLE public.fertigation_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    nutrient_type TEXT NOT NULL,
    amount_dosed NUMERIC NOT NULL,
    target_zone TEXT NOT NULL,
    status TEXT DEFAULT 'Completed',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 6. AI Neural Recommendations
CREATE TABLE public.ai_recommendations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT CHECK (category IN ('Critical', 'Advisory', 'Optimization')) NOT NULL,
    description TEXT NOT NULL,
    impact TEXT NOT NULL,
    confidence NUMERIC NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 7. Service Requests (Field Worker -> Admin Communication)
CREATE TABLE public.service_requests (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id),
    user_name TEXT NOT NULL,
    type TEXT CHECK (type IN ('Repair', 'Access', 'Override', 'Supply')) NOT NULL,
    description TEXT NOT NULL,
    status TEXT CHECK (status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
    timestamp TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 8. System Notifications & Alerts
CREATE TABLE public.system_notifications (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    message TEXT NOT NULL,
    priority TEXT DEFAULT 'Standard',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 9. Audit Logs (Compliance & Security)
CREATE TABLE public.audit_logs (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id),
    action TEXT NOT NULL,
    resource TEXT NOT NULL,
    details JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 10. Global Enterprise KPIs
CREATE TABLE public.dashboard_kpis (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    water_savings NUMERIC NOT NULL,
    predicted_demand NUMERIC NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);


-- ==========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================

-- Enable RLS for all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.zones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.water_telemetry ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quality_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fertigation_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dashboard_kpis ENABLE ROW LEVEL SECURITY;

-- 1. Profiles: Users can read all profiles, but only update their own. Admins can update all.
CREATE POLICY "Public profiles are viewable by authenticated users" ON public.profiles FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id);

-- 2. General Data: All authenticated users can read. Write restricted to Admins (or logic handles it).
CREATE POLICY "Authenticated users can read all data" ON public.zones FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can read telemetry" ON public.water_telemetry FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can read quality logs" ON public.quality_logs FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can read fertigation" ON public.fertigation_logs FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can read AI insights" ON public.ai_recommendations FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can read notifications" ON public.system_notifications FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated users can read KPIs" ON public.dashboard_kpis FOR SELECT TO authenticated USING (true);

-- 3. Service Requests: Users can create/read theirs. Admins can read/update all.
CREATE POLICY "Users can manage own requests" ON public.service_requests FOR ALL TO authenticated USING (auth.uid() = user_id OR (SELECT role FROM public.profiles WHERE id = auth.uid()) = 'admin');


-- ==========================================
-- AUTOMATIC PROFILE CREATION TRIGGER
-- ==========================================
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email, role)
  VALUES (
    new.id, 
    COALESCE(new.raw_user_meta_data->>'name', 'Strategic Operator'), 
    new.email, 
    COALESCE(new.raw_user_meta_data->>'role', 'user')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();


-- ==========================================
-- STRATEGIC SEED DATA (MOCK INITIALIZATION)
-- ==========================================

-- Seed Zones (Naming aligned with UI)
INSERT INTO public.zones (name, crop, moisture, ph, ec, tds, status) VALUES 
('Zone A', 'Grafted Tomato (High-Yield)', 42.5, 6.4, 1.2, 450, 'optimal'),
('Zone B', 'Paddy (High-Fiber Rice)', 58.0, 7.2, 2.1, 780, 'optimal'),
('Zone C', 'Birds Eye Chilli (Hot)', 31.2, 6.1, 0.9, 320, 'warning');

-- Seed Water Telemetry (Dashboard Trend)
INSERT INTO public.water_telemetry (time_recorded, usage, irrigation) VALUES 
('06:00', 1200, 1100), ('08:00', 1540, 1400), ('10:00', 2200, 1800), 
('12:00', 3100, 2900), ('14:00', 2800, 2600), ('16:00', 2400, 2200), 
('18:00', 1900, 1750), ('20:00', 1200, 1100), ('22:00', 800, 750);

-- Seed Service Requests
-- Note: Requires a valid Profile ID to be fully functional, but provides the structure.
INSERT INTO public.service_requests (user_name, type, description, status, timestamp) VALUES 
('Ravi (Field Op-01)', 'Repair', 'Hydration Node B-02 has low pressure. Needs nozzle check.', 'pending', '2h ago'),
('Ravi (Field Op-01)', 'Supply', 'Zone A Paddy requires more Nitrogen booster.', 'approved', '5h ago');

-- Seed Neural Recommendations
INSERT INTO public.ai_recommendations (title, category, description, impact, confidence) VALUES 
('Precision Saturation Hold', 'Optimization', 'Soil moisture in Zone B is at 42%. Delay cycle by 12 mins.', '12% water saving', 96),
('Secondary Nutrient Boost', 'Advisory', 'Calcium levels in Tank A-01 are slightly below the curve.', 'Increase crop durability', 88),
('Zone C Moisture Alert', 'Critical', 'Zone C (Chilli) moisture at 31.2% — below optimal.', 'Prevent crop stress', 99);

-- Seed System Notifications & KPI
INSERT INTO public.system_notifications (message, priority) VALUES 
('Borewell 1 pressure stabilized at 4.2 bar.', 'Standard'),
('Rainfall detected: Strategic irrigation delay active for Zone B.', 'Standard'),
('Neural System Node: Calibration Success for Zone A.', 'Standard');

INSERT INTO public.dashboard_kpis (water_savings, predicted_demand) VALUES (18.5, 4250);
