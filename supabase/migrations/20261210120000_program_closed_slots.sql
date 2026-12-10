-- 프로그램 신청 희망 진행일에서 뺄 날짜·월.
-- 읽기는 공개, 쓰기는 서버(service_role)만.

CREATE TABLE IF NOT EXISTS public.program_closed_slots (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  kind text NOT NULL CHECK (kind IN ('date', 'month')),
  value text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT program_closed_slots_value_shape CHECK (
    (kind = 'date' AND value ~ '^\d{4}-\d{2}-\d{2}$')
    OR (kind = 'month' AND value ~ '^\d{4}-\d{2}$')
  ),
  CONSTRAINT program_closed_slots_kind_value_key UNIQUE (kind, value)
);

ALTER TABLE public.program_closed_slots ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read on program_closed_slots" ON public.program_closed_slots;

CREATE POLICY "Allow public read on program_closed_slots"
  ON public.program_closed_slots
  FOR SELECT
  TO anon, authenticated
  USING (true);

GRANT SELECT ON TABLE public.program_closed_slots TO anon, authenticated;
GRANT ALL ON TABLE public.program_closed_slots TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.program_closed_slots_id_seq TO service_role;
