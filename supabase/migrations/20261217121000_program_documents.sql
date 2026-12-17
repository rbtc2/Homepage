-- 마트료시카 프로그램 페이지의 소개서·운영계획서.
-- 읽기는 공개, 쓰기는 서버(service_role)만.

CREATE TABLE IF NOT EXISTS public.program_documents (
  id text PRIMARY KEY,
  brochure_url text,
  brochure_name text,
  brochure_path text,
  plan_url text,
  plan_name text,
  plan_path text,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT program_documents_id_check CHECK (id = 'matryoshka')
);

ALTER TABLE public.program_documents ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read on program_documents" ON public.program_documents;

CREATE POLICY "Allow public read on program_documents"
  ON public.program_documents
  FOR SELECT
  TO anon, authenticated
  USING (true);

GRANT SELECT ON TABLE public.program_documents TO anon, authenticated;
GRANT ALL ON TABLE public.program_documents TO service_role;
