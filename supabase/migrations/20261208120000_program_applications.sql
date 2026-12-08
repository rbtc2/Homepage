-- 파트너십 프로그램 신청. 개인정보가 있으므로 공개 읽기/쓰기는 막고
-- 서버(service_role)에서만 저장합니다.

CREATE TABLE IF NOT EXISTS public.program_applications (
  id BIGSERIAL PRIMARY KEY,
  program TEXT NOT NULL,
  group_type TEXT NOT NULL,
  headcount INTEGER NOT NULL CHECK (headcount >= 0 AND headcount <= 9999),
  age_groups TEXT[] NOT NULL,
  region TEXT NOT NULL,
  venue TEXT NOT NULL,
  preferred_date DATE,
  organization TEXT NOT NULL DEFAULT '',
  applicant_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS program_applications_created_at_idx
  ON public.program_applications (created_at DESC);

ALTER TABLE public.program_applications ENABLE ROW LEVEL SECURITY;

GRANT ALL ON TABLE public.program_applications TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.program_applications_id_seq TO service_role;
