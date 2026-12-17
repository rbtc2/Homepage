import { randomUUID } from 'crypto';
import { revalidatePath } from 'next/cache';
import { resolveAttachmentDisplayName } from '@/lib/attachment-display-name';
import { resolveUploadMeta } from '@/lib/editor-attachment-upload';
import { programById } from '@/lib/program-catalog';
import { publicProgramFile } from '@/lib/program-documents';
import { getSupabaseAdmin } from '@/lib/supabase-admin';

const BUCKET = 'attachments';
const MAX_BYTES = 20 * 1024 * 1024;
const KINDS = new Set(['brochure', 'plan']);

const COLUMNS = {
  brochure: { url: 'brochure_url', name: 'brochure_name', path: 'brochure_path' },
  plan: { url: 'plan_url', name: 'plan_name', path: 'plan_path' },
};

function fail(message) {
  return { ok: false, message };
}

function revalidateProgramDocuments(program) {
  revalidatePath('/admin/programs');
  revalidatePath('/admin/programs/manage');
  for (const path of program?.paths ?? []) revalidatePath(path);
}

function mapDocuments(data, programId) {
  return {
    brochure: publicProgramFile({ url: data?.brochure_url, name: data?.brochure_name }, programId),
    plan: publicProgramFile({ url: data?.plan_url, name: data?.plan_name }, programId),
  };
}

function storageErrorMessage(error) {
  const message = error?.message ?? '';
  if (/program_documents_id_check|check constraint/i.test(message)) {
    return '이 프로그램을 저장하려면 데이터베이스 변경을 한 번 더 적용해 주세요.';
  }
  if (/program_documents|schema cache/i.test(message)) {
    return '첨부 파일을 저장할 데이터베이스 변경이 아직 적용되지 않았습니다. Supabase에 마이그레이션을 적용한 뒤 다시 시도해 주세요.';
  }
  return '';
}

async function readRow(supabase, programId) {
  const { data, error } = await supabase
    .from('program_documents')
    .select('brochure_url, brochure_name, brochure_path, plan_url, plan_name, plan_path')
    .eq('id', programId)
    .maybeSingle();
  if (error) {
    return { error: storageErrorMessage(error) || error.message || '첨부 파일을 불러오지 못했습니다.' };
  }
  return { row: data };
}

async function removeStored(supabase, programId, path) {
  const prefix = `program-documents/${programId}/`;
  if (!path || !String(path).startsWith(prefix)) return;
  const { error } = await supabase.storage.from(BUCKET).remove([path]);
  if (error) console.error('program document remove failed', error.message);
}

function adminClient() {
  try {
    return { supabase: getSupabaseAdmin() };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { error: message || '서버 설정을 확인해 주세요.' };
  }
}

export async function replaceProgramDocument({ programId, kind, file }) {
  const program = programById(programId);
  if (!program) return fail('프로그램을 다시 선택해 주세요.');
  if (!KINDS.has(kind)) return fail('바꿀 파일을 다시 선택해 주세요.');
  if (!file || typeof file === 'string' || !('size' in file)) {
    return fail('파일을 선택해 주세요.');
  }
  if (file.size > MAX_BYTES) return fail('파일 크기는 20MB 이하여야 합니다.');

  const meta = resolveUploadMeta(file);
  if (!meta) {
    return fail('PDF, Word, Excel, PowerPoint, ZIP, HWP 파일만 올릴 수 있습니다.');
  }

  const client = adminClient();
  if (client.error) return fail(client.error);
  const { supabase } = client;

  const existing = await readRow(supabase, program.id);
  if (existing.error) return fail(existing.error);

  const storagePath = `program-documents/${program.id}/${kind}/${Date.now()}-${randomUUID()}.${meta.ext}`;
  const buf = Buffer.from(await file.arrayBuffer());
  const { error: uploadError } = await supabase.storage.from(BUCKET).upload(storagePath, buf, {
    contentType: meta.mime,
    upsert: false,
  });

  if (uploadError) {
    const message = uploadError.message || '업로드에 실패했습니다.';
    if (/bucket not found|does not exist/i.test(message)) {
      return fail('Storage 버킷(attachments)이 없습니다. 마이그레이션을 적용한 뒤 다시 시도해 주세요.');
    }
    if (/mime|content type|not allowed/i.test(message)) {
      return fail(`Storage가 이 파일 형식을 허용하지 않습니다. (${meta.mime})`);
    }
    return fail(message);
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKET).getPublicUrl(storagePath);
  const fileName = resolveAttachmentDisplayName('', file.name || `첨부파일.${meta.ext}`, meta.ext);
  const columns = COLUMNS[kind];
  const previousPath = existing.row?.[columns.path] ?? '';

  const { data, error } = await supabase
    .from('program_documents')
    .upsert(
      {
        id: program.id,
        [columns.url]: publicUrl,
        [columns.name]: fileName,
        [columns.path]: storagePath,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    )
    .select('id, brochure_url, brochure_name, plan_url, plan_name')
    .single();

  if (error) {
    await removeStored(supabase, program.id, storagePath);
    return fail(storageErrorMessage(error) || error.message || '파일을 저장하지 못했습니다.');
  }

  if (previousPath && previousPath !== storagePath) {
    await removeStored(supabase, program.id, previousPath);
  }

  revalidateProgramDocuments(program);
  return { ok: true, programId: program.id, documents: mapDocuments(data, program.id) };
}

export async function clearProgramDocument({ programId, kind }) {
  const program = programById(programId);
  if (!program) return fail('프로그램을 다시 선택해 주세요.');
  if (!KINDS.has(kind)) return fail('제거할 파일을 다시 선택해 주세요.');

  const client = adminClient();
  if (client.error) return fail(client.error);
  const { supabase } = client;

  const existing = await readRow(supabase, program.id);
  if (existing.error) return fail(existing.error);

  const columns = COLUMNS[kind];
  const previousPath = existing.row?.[columns.path] ?? '';
  const { data, error } = await supabase
    .from('program_documents')
    .upsert(
      {
        id: program.id,
        [columns.url]: null,
        [columns.name]: null,
        [columns.path]: null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    )
    .select('id, brochure_url, brochure_name, plan_url, plan_name')
    .single();

  if (error) {
    return fail(storageErrorMessage(error) || error.message || '파일을 제거하지 못했습니다.');
  }

  await removeStored(supabase, program.id, previousPath);
  revalidateProgramDocuments(program);
  return { ok: true, programId: program.id, documents: mapDocuments(data, program.id) };
}
