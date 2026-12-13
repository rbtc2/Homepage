-- 협업 제안 접수번호(WR-P-연도-순번). 첨부파일은 저장하지 않습니다.

CREATE TABLE IF NOT EXISTS public.collaboration_proposal_counters (
  year integer PRIMARY KEY,
  last_seq integer NOT NULL
);

ALTER TABLE public.collaboration_proposal_counters ENABLE ROW LEVEL SECURITY;

GRANT ALL ON TABLE public.collaboration_proposal_counters TO service_role;

CREATE OR REPLACE FUNCTION public.next_collaboration_proposal_seq(target_year integer)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  seq integer;
BEGIN
  INSERT INTO public.collaboration_proposal_counters AS counters (year, last_seq)
  VALUES (target_year, 1)
  ON CONFLICT (year) DO UPDATE
    SET last_seq = counters.last_seq + 1
  RETURNING last_seq INTO seq;
  RETURN seq;
END;
$$;

REVOKE ALL ON FUNCTION public.next_collaboration_proposal_seq(integer) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.next_collaboration_proposal_seq(integer) FROM anon, authenticated;
GRANT EXECUTE ON FUNCTION public.next_collaboration_proposal_seq(integer) TO service_role;
