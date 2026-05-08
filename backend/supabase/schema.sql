-- =====================================================
-- Digital Herbal Garden - Supabase Database Schema
-- Run this in Supabase SQL Editor
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── USERS TABLE ──────────────────────────────────
-- Note: Using Supabase Auth for authentication
-- This table extends auth.users with additional profile info
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  mobile VARCHAR(15),
  role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── PLANTS TABLE ─────────────────────────────────
CREATE TABLE IF NOT EXISTS public.plants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  scientific_name VARCHAR(150),
  description TEXT,
  usage TEXT,
  benefits TEXT,
  image VARCHAR(500),
  category VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── REMEDIES TABLE ───────────────────────────────
CREATE TABLE IF NOT EXISTS public.remedies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(200) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('cold', 'stress', 'digestion', 'skin', 'dental', 'respiratory', 'immunity')),
  ingredients TEXT,
  instructions TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── DOCTORS TABLE ────────────────────────────────
CREATE TABLE IF NOT EXISTS public.doctors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  specialization VARCHAR(200),
  email VARCHAR(150),
  phone VARCHAR(20),
  image VARCHAR(500),
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── FEEDBACK TABLE ───────────────────────────────
CREATE TABLE IF NOT EXISTS public.feedback (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  rating INT CHECK (rating BETWEEN 1 AND 5),
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── CONTACT MESSAGES TABLE ───────────────────────
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── INDEXES ──────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_plants_category ON public.plants(category);
CREATE INDEX IF NOT EXISTS idx_plants_name ON public.plants(name);
CREATE INDEX IF NOT EXISTS idx_remedies_category ON public.remedies(category);
CREATE INDEX IF NOT EXISTS idx_feedback_user_id ON public.feedback(user_id);

-- ─── ROW LEVEL SECURITY (RLS) ─────────────────────

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.remedies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Plants policies (public read, admin write)
CREATE POLICY "Plants are viewable by everyone" ON public.plants
  FOR SELECT USING (true);

CREATE POLICY "Admins can insert plants" ON public.plants
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can update plants" ON public.plants
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins can delete plants" ON public.plants
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Remedies policies (public read)
CREATE POLICY "Remedies are viewable by everyone" ON public.remedies
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage remedies" ON public.remedies
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Doctors policies (public read)
CREATE POLICY "Doctors are viewable by everyone" ON public.doctors
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage doctors" ON public.doctors
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Feedback policies
CREATE POLICY "Feedback is viewable by everyone" ON public.feedback
  FOR SELECT USING (true);

CREATE POLICY "Authenticated users can insert feedback" ON public.feedback
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

-- Contact messages policies
CREATE POLICY "Anyone can insert contact messages" ON public.contact_messages
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins can view contact messages" ON public.contact_messages
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- ─── FUNCTION TO HANDLE NEW USER SIGNUP ───────────
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email, mobile, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', NEW.email),
    NEW.email,
    NEW.raw_user_meta_data->>'mobile',
    COALESCE(NEW.raw_user_meta_data->>'role', 'user')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-create profile on signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ─── SEED DATA ────────────────────────────────────

-- Sample Plants
INSERT INTO public.plants (name, scientific_name, description, usage, benefits, image, category) VALUES
('Tulsi', 'Ocimum sanctum', 'Tulsi is a sacred plant in India, also known as Holy Basil.', 'Used in Ayurveda for relieving stress, boosting immunity, and treating respiratory conditions.', 'Boosts immunity, relieves stress, anti-inflammatory', 'tulsi.jpg', 'Immunity'),
('Ashwagandha', 'Withania somnifera', 'A powerful adaptogen used for centuries in Ayurvedic medicine.', 'Used to reduce stress, increase energy levels, and improve concentration.', 'Reduces stress, boosts energy, improves memory', 'ashwagandha.jpg', 'Stress'),
('Aloe Vera', 'Aloe barbadensis miller', 'A succulent plant species of the genus Aloe.', 'Applied topically for skin care; also used internally for digestive health.', 'Heals wounds, reduces acne, improves digestion', 'aloe_vera.jpg', 'Skin'),
('Neem', 'Azadirachta indica', 'A fast-growing tree known for its medicinal properties.', 'Used for blood purification, treating skin diseases, and as a natural pesticide.', 'Purifies blood, treats acne, anti-bacterial', 'neem.jpg', 'Skin'),
('Ginger', 'Zingiber officinale', 'A flowering plant whose rhizome is widely used as a spice and medicine.', 'Helps in digestion, relieves nausea, and reduces muscle pain.', 'Aids digestion, anti-nausea, anti-inflammatory', 'ginger.jpg', 'Digestion'),
('Amla', 'Phyllanthus emblica', 'Also known as Indian Gooseberry, it is rich in Vitamin C.', 'Boosts immunity, improves hair health, and aids in digestion.', 'Rich in Vitamin C, boosts immunity, improves skin', 'amla.jpg', 'Immunity'),
('Hibiscus', 'Hibiscus rosa-sinensis', 'A flowering plant used widely in traditional medicine.', 'Used for lowering blood pressure and cholesterol, and for hair care.', 'Lowers blood pressure, improves hair health', 'hibiscus.jpg', 'Heart'),
('Fenugreek', 'Trigonella foenum-graecum', 'An herb used in cooking and as a medicine.', 'Controls blood sugar, improves digestion, and boosts milk production in nursing mothers.', 'Controls blood sugar, aids digestion', 'fenugreek.jpg', 'Digestion')
ON CONFLICT DO NOTHING;

-- Sample Remedies
INSERT INTO public.remedies (title, category, ingredients, instructions) VALUES
('Tulsi Tea for Cold & Cough', 'cold', 'Tulsi leaves, Ginger, Water, Honey', 'Boil tulsi leaves and ginger in water for 10 minutes. Strain, add honey, drink warm twice daily.'),
('Ginger Tea for Sore Throat', 'cold', 'Ginger slices, Water, Honey, Lemon', 'Boil ginger in water for 10 minutes. Add honey and lemon. Drink warm to ease throat irritation.'),
('Ashwagandha Milk for Stress', 'stress', 'Ashwagandha powder (1 tsp), Warm milk', 'Mix ashwagandha powder in warm milk. Drink before bed to reduce stress and improve sleep.'),
('Ajwain Water for Indigestion', 'digestion', 'Ajwain seeds (1 tsp), Water', 'Boil ajwain seeds in a glass of water. Strain and drink warm to relieve gas and indigestion.'),
('Neem Paste for Acne', 'skin', 'Fresh neem leaves, Water', 'Crush fresh neem leaves into a paste. Apply to affected areas for 15 minutes then rinse.'),
('Clove Oil for Toothache', 'dental', 'Clove oil, Cotton ball', 'Dab a cotton ball in clove oil and apply to the aching tooth for instant pain relief.'),
('Honey + Ginger for Respiratory', 'respiratory', 'Honey (1 tbsp), Ginger juice (1 tsp)', 'Mix honey and fresh ginger juice. Take once daily to strengthen lungs.'),
('Giloy Juice for Immunity', 'immunity', 'Giloy stem, Water', 'Boil giloy stem in water, strain, and drink regularly to purify blood and boost immunity.')
ON CONFLICT DO NOTHING;

-- Sample Doctors
INSERT INTO public.doctors (name, specialization, email, phone) VALUES
('Dr. Sanjay Algude', 'Homeopathy & Ayurvedic Medicine', 'sanjayalgude1977@herbalcare.com', '+91 9850615151'),
('Dr. Amit Sheth', 'MBBS, Homeopathy & Herbal Wellness', 'amit.sheth@herbalcare.com', '+91 8275960639')
ON CONFLICT DO NOTHING;
