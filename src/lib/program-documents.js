import { supabase } from '@/lib/supabase';
import { getSupabaseAdmin } from '@/lib/supabase-admin';

export const MATRYOSHKA_PROGRAM_ID = 'matryoshka';

const EMPTY = { brochure: null, plan: null };

function missingDocumentsTable(error) {
  const message = error?.message ?? '';
  return (
    error?.code === '42P01' ||
    error?.code === 'PGRST205' ||
    /program_documents/i.test(message) ||
    /schema cache/i.test(message)
  );
}

/** 공개 페이지에 실을 수 있는 첨부 URL만 통과시킨다. */
export function publicProgramFile(file) {
  const raw = String(file?.url ?? '').trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    if (!url.pathname.includes('/storage/v1/object/public/attachments/program-documents/')) {
      return null;
    }
    const name = String(file?.name ?? '')
      .replace(/[/\\<>:"|?*\x00-\x1f]/g, '')
      .trim()
      .slice(0, 180);
    return { url: url.href, name };
  } catch {
    return null;
  }
}

function mapRow(data) {
  return {
    brochure: publicProgramFile({ url: data?.brochure_url, name: data?.brochure_name }),
    plan: publicProgramFile({ url: data?.plan_url, name: data?.plan_name }),
  };
}

export async function getMatryoshkaDocuments() {
  const { data, error } = await supabase
    .from('program_documents')
    .select('brochure_url, brochure_name, plan_url, plan_name')
    .eq('id', MATRYOSHKA_PROGRAM_ID)
    .maybeSingle();

  if (error || !data) return EMPTY;
  return mapRow(data);
}

export async function getMatryoshkaDocumentsAdmin() {
  try {
    const { data, error } = await getSupabaseAdmin()
      .from('program_documents')
      .select('brochure_url, brochure_name, plan_url, plan_name')
      .eq('id', MATRYOSHKA_PROGRAM_ID)
      .maybeSingle();

    if (error) {
      if (missingDocumentsTable(error)) {
        return {
          ready: false,
          documents: EMPTY,
          message: '첨부 파일을 저장할 데이터베이스 변경이 아직 적용되지 않았습니다.',
        };
      }
      return {
        ready: false,
        documents: EMPTY,
        message: error.message || '첨부 파일을 불러오지 못했습니다.',
      };
    }

    return { ready: true, documents: mapRow(data), message: '' };
  } catch (error) {
    const message = error instanceof Error ? error.message : '첨부 파일을 불러오지 못했습니다.';
    return { ready: false, documents: EMPTY, message };
  }
}
