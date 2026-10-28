CREATE TABLE public.intake_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  tier text NOT NULL DEFAULT 'unsure' CHECK (char_length(tier) <= 80),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 5000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.intake_requests TO anon, authenticated;
GRANT ALL ON public.intake_requests TO service_role;
ALTER TABLE public.intake_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can submit intake" ON public.intake_requests FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE TABLE public.giveaway_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  giveaway text NOT NULL DEFAULT 'tcg-drop-1' CHECK (char_length(giveaway) <= 60),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  automate_idea text CHECK (char_length(automate_idea) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (giveaway, email)
);
GRANT INSERT ON public.giveaway_entries TO anon, authenticated;
GRANT ALL ON public.giveaway_entries TO service_role;
ALTER TABLE public.giveaway_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can enter giveaway" ON public.giveaway_entries FOR INSERT TO anon, authenticated WITH CHECK (true);