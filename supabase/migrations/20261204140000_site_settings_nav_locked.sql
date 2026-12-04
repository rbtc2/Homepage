-- 비밀번호가 걸린 소메뉴 href. 빈 배열이면 비밀번호 없음.
ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS nav_locked jsonb NOT NULL DEFAULT '[]'::jsonb;
