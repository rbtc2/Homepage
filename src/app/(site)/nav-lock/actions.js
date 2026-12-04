'use server';

import { cookies } from 'next/headers';
import { MAX_AGE_SEC, NAV_GATE_COOKIE, signNavGate } from '@/lib/admin-session';
import { adminPasswordMatches } from '@/lib/nav-access';

export async function unlockNavWithAdminPassword(password) {
  const given = String(password ?? '').trim();
  if (!given) {
    return { ok: false, message: '비밀번호를 입력해 주세요.' };
  }
  if (!adminPasswordMatches(given)) {
    return { ok: false, message: '비밀번호가 올바르지 않습니다.' };
  }

  let token;
  try {
    token = await signNavGate();
  } catch {
    return { ok: false, message: '비밀번호 확인을 진행할 수 없습니다. 잠시 후 다시 시도해 주세요.' };
  }

  const cookieStore = await cookies();
  cookieStore.set(NAV_GATE_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: MAX_AGE_SEC,
  });

  return { ok: true };
}
