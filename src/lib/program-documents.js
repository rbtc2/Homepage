import { PROGRAMS, programById } from '@/lib/program-catalog';
import { supabase } from '@/lib/supabase';
import { getSupabaseAdmin } from '@/lib/supabase-admin';

const EMPTY = { brochure: null, plan: null };
const SELECT_PUBLIC = 'id, brochure_url, brochure_name, plan_url, plan_name';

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
export function publicProgramFile(file, programId) {
  const raw = String(file?.url ?? '').trim();
  const id = String(programId ?? '').trim();
  if (!raw || !programById(id)) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    const marker = `/storage/v1/object/public/attachments/program-documents/${id}/`;
    if (!url.pathname.includes(marker)) return null;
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
  const id = data?.id;
  return {
    brochure: publicProgramFile({ url: data?.brochure_url, name: data?.brochure_name }, id),
    plan: publicProgramFile({ url: data?.plan_url, name: data?.plan_name }, id),
  };
}

export async function getProgramDocuments(programId) {
  if (!programById(programId)) return EMPTY;
  const { data, error } = await supabase
    .from('program_documents')
    .select(SELECT_PUBLIC)
    .eq('id', programId)
    .maybeSingle();

  if (error || !data) return EMPTY;
  return mapRow(data);
}

export async function listProgramDocumentsAdmin() {
  const programs = PROGRAMS.map((program) => ({
    id: program.id,
    short: program.short,
    title: program.title,
    status: program.status,
    documents: EMPTY,
  }));

  try {
    const { data, error } = await getSupabaseAdmin().from('program_documents').select(SELECT_PUBLIC);

    if (error) {
      if (missingDocumentsTable(error)) {
        return {
          ready: false,
          programs,
          message: '첨부 파일을 저장할 데이터베이스 변경이 아직 적용되지 않았습니다.',
        };
      }
      return {
        ready: false,
        programs,
        message: error.message || '첨부 파일을 불러오지 못했습니다.',
      };
    }

    const byId = new Map((data ?? []).map((row) => [row.id, mapRow(row)]));
    return {
      ready: true,
      message: '',
      programs: programs.map((program) => ({
        ...program,
        documents: byId.get(program.id) ?? EMPTY,
      })),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : '첨부 파일을 불러오지 못했습니다.';
    return { ready: false, programs, message };
  }
}
