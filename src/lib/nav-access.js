import { cookies } from 'next/headers';
import { timingSafeEqual } from 'node:crypto';
import {
  ADMIN_SESSION_COOKIE,
  NAV_GATE_COOKIE,
  verifyAdminSession,
  verifyNavGate,
} from '@/lib/admin-session';
import { getNavHiddenState } from '@/lib/site-settings';

/** 관리자 비밀번호와 같은지 확인합니다. 값은 로그에 남기지 않습니다. */
export function adminPasswordMatches(input) {
  const expected = String(process.env.ADMIN_PASSWORD ?? '').trim();
  const given = String(input ?? '').trim();
  const expectedBuf = Buffer.from(expected);
  const givenBuf = Buffer.from(given);
  if (expectedBuf.length === 0 || expectedBuf.length !== givenBuf.length) {
    if (expectedBuf.length > 0) timingSafeEqual(expectedBuf, expectedBuf);
    return false;
  }
  return timingSafeEqual(expectedBuf, givenBuf);
}

/** 비밀번호가 꺼져 있거나, 관리자이거나, 이번 브라우저에서 이미 통과했으면 true. */
export async function canReadNavSection(href) {
  const { lockedKeys } = await getNavHiddenState();
  if (!lockedKeys.includes(href)) return true;
  const cookieStore = await cookies();
  if (await verifyAdminSession(cookieStore.get(ADMIN_SESSION_COOKIE)?.value)) return true;
  return verifyNavGate(cookieStore.get(NAV_GATE_COOKIE)?.value);
}
