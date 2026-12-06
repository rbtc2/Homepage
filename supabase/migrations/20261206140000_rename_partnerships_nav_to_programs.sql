-- 파트너십 소메뉴 href를 프로그램 경로로 바꿉니다. 숨김·비밀번호 키도 같이 옮깁니다.
UPDATE public.site_settings
SET
  nav_hidden = COALESCE((
    SELECT jsonb_agg(
      CASE
        WHEN elem #>> '{}' = '/partnerships' THEN to_jsonb('/partnerships/programs'::text)
        ELSE elem
      END
    )
    FROM jsonb_array_elements(nav_hidden) AS elem
  ), '[]'::jsonb),
  nav_locked = COALESCE((
    SELECT jsonb_agg(
      CASE
        WHEN elem #>> '{}' = '/partnerships' THEN to_jsonb('/partnerships/programs'::text)
        ELSE elem
      END
    )
    FROM jsonb_array_elements(nav_locked) AS elem
  ), '[]'::jsonb);
