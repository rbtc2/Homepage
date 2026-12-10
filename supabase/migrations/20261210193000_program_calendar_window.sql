-- 프로그램 신청 달력을 열어 둘 마지막 달. 비어 있으면 제한 없음.
-- 읽기는 공개, 쓰기는 서버(service_role)만.

CREATE TABLE IF NOT EXISTS public.program_calendar_window (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  open_through text,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT program_calendar_window_open_through_shape CHECK (
    open_through IS NULL OR open_through ~ '^\d{4}-\d{2}$'
  )
);

ALTER TABLE public.program_calendar_window ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read on program_calendar_window" ON public.program_calendar_window;

CREATE POLICY "Allow public read on program_calendar_window"
  ON public.program_calendar_window
  FOR SELECT
  TO anon, authenticated
  USING (true);

GRANT SELECT ON TABLE public.program_calendar_window TO anon, authenticated;
GRANT ALL ON TABLE public.program_calendar_window TO service_role;

INSERT INTO public.program_calendar_window (id, open_through)
SELECT 1, NULL
WHERE NOT EXISTS (SELECT 1 FROM public.program_calendar_window WHERE id = 1);
