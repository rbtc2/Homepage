-- 헤더 메뉴 숨김 키. 대분류 id 또는 소메뉴 href. 빈 배열이면 전부 노출.
ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS nav_hidden jsonb NOT NULL DEFAULT '[]'::jsonb;
