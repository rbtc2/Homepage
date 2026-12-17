-- 프로그램별 소개서·운영계획서. id는 프로그램 슬러그이며 마트료시카만으로 제한하지 않는다.
-- 읽기는 공개, 쓰기는 서버(service_role)만.
-- 이미 마트료시카만 허용하는 제약으로 만들어 둔 경우도 이 파일 한 번으로 풀어 둔다.

CREATE TABLE IF NOT EXISTS public.program_documents (
  id text PRIMARY KEY,
  brochure_url text,
  brochure_name text,
  brochure_path text,
  plan_url text,
  plan_name text,
  plan_path text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.program_documents
  DROP CONSTRAINT IF EXISTS program_documents_id_check;

ALTER TABLE public.program_documents ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read on program_documents" ON public.program_documents;

CREATE POLICY "Allow public read on program_documents"
  ON public.program_documents
  FOR SELECT
  TO anon, authenticated
  USING (true);

GRANT SELECT ON TABLE public.program_documents TO anon, authenticated;
GRANT ALL ON TABLE public.program_documents TO service_role;
