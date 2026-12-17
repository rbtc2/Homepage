import { cookies } from 'next/headers';
import { ADMIN_SESSION_COOKIE, verifyAdminSession } from '@/lib/admin-session';
import { clearProgramDocument, replaceProgramDocument } from '@/lib/program-document-upload';

export const runtime = 'nodejs';

async function requireAdmin() {
  const raw = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSession(raw);
}

function denied() {
  return Response.json(
    { ok: false, message: '관리자로 로그인한 뒤 다시 시도해 주세요.' },
    { status: 401 }
  );
}

export async function POST(request) {
  try {
    if (!(await requireAdmin())) return denied();
    const formData = await request.formData();
    const result = await replaceProgramDocument({
      programId: String(formData.get('programId') ?? ''),
      kind: String(formData.get('kind') ?? ''),
      file: formData.get('file'),
    });
    return Response.json(result, { status: result.ok ? 200 : 400 });
  } catch (error) {
    const message = error instanceof Error ? error.message : '업로드 처리 중 오류가 났습니다.';
    return Response.json({ ok: false, message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    if (!(await requireAdmin())) return denied();
    const body = await request.json().catch(() => ({}));
    const result = await clearProgramDocument({
      programId: String(body?.programId ?? ''),
      kind: String(body?.kind ?? ''),
    });
    return Response.json(result, { status: result.ok ? 200 : 400 });
  } catch (error) {
    const message = error instanceof Error ? error.message : '파일을 제거하지 못했습니다.';
    return Response.json({ ok: false, message }, { status: 500 });
  }
}
