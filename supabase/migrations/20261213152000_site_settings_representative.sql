-- 푸터에 표시하는 대표자명을 조은재로 맞춘다.
UPDATE public.site_settings
SET
  representative_name = '조은재',
  updated_at = now()
WHERE id = 1;
