-- 프로그램 신청 견적의 수업 단가, 교통비, 장소 대관.
-- 읽기는 공개, 쓰기는 서버(service_role)만.

CREATE TABLE IF NOT EXISTS public.program_quote_rules (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  rules jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT program_quote_rules_object CHECK (jsonb_typeof(rules) = 'object')
);

ALTER TABLE public.program_quote_rules ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read on program_quote_rules" ON public.program_quote_rules;

CREATE POLICY "Allow public read on program_quote_rules"
  ON public.program_quote_rules
  FOR SELECT
  TO anon, authenticated
  USING (true);

GRANT SELECT ON TABLE public.program_quote_rules TO anon, authenticated;
GRANT ALL ON TABLE public.program_quote_rules TO service_role;
