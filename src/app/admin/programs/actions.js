'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { ADMIN_SESSION_COOKIE, verifyAdminSession } from '@/lib/admin-session';
import { actionFail } from '@/lib/admin-action-result';
import { isRealMonth, prepareClosedSelection } from '@/lib/program-closed-slots.mjs';
import { replaceClosedSlots, saveOpenThrough } from '@/lib/program-closed-slots-store';

async function requireAdmin() {
  const raw = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSession(raw);
}

export async function saveCalendarSettings({ openThrough, dates, months }) {
  if (!(await requireAdmin())) {
    return actionFail('관리자로 로그인한 뒤 다시 시도해 주세요.');
  }
  const text = String(openThrough ?? '').trim();
  if (text && !isRealMonth(text)) {
    return actionFail('마지막 달을 다시 선택해 주세요.');
  }
  const selection = prepareClosedSelection(dates, months);
  if (!selection.ok) return actionFail(selection.error);

  try {
    const slots = await replaceClosedSlots(selection);
    const savedThrough = await saveOpenThrough(text);
    revalidatePath('/admin/programs/closed-dates');
    return {
      ok: true,
      openThrough: savedThrough,
      dates: slots.dates,
      months: slots.months,
    };
  } catch (error) {
    return actionFail(error);
  }
}
