'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { ADMIN_SESSION_COOKIE, verifyAdminSession } from '@/lib/admin-session';
import { actionFail } from '@/lib/admin-action-result';
import { isRealIsoDate, isRealMonth } from '@/lib/program-closed-slots.mjs';
import { getSupabaseAdmin } from '@/lib/supabase-admin';
import { listClosedSlots, saveOpenThrough } from '@/lib/program-closed-slots-store';

async function requireAdmin() {
  const raw = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSession(raw);
}

function saved(slots) {
  revalidatePath('/admin/programs/closed-dates');
  return { ok: true, dates: slots.dates, months: slots.months };
}

export async function toggleClosedDate(value) {
  if (!(await requireAdmin())) {
    return actionFail('관리자로 로그인한 뒤 다시 시도해 주세요.');
  }
  if (!isRealIsoDate(value)) {
    return actionFail('날짜를 다시 선택해 주세요.');
  }

  const month = value.slice(0, 7);
  const admin = getSupabaseAdmin();
  const current = await listClosedSlots();
  if (current.months.includes(month)) {
    return actionFail('이 달은 전체가 막혀 있습니다. 월을 연 뒤에 날짜를 바꿀 수 있습니다.');
  }

  if (current.dates.includes(value)) {
    const { error } = await admin
      .from('program_closed_slots')
      .delete()
      .eq('kind', 'date')
      .eq('value', value);
    if (error) return actionFail(error.message);
  } else {
    const { error } = await admin
      .from('program_closed_slots')
      .insert({ kind: 'date', value });
    if (error && error.code !== '23505') return actionFail(error.message);
  }

  return saved(await listClosedSlots());
}

export async function toggleClosedMonth(value) {
  if (!(await requireAdmin())) {
    return actionFail('관리자로 로그인한 뒤 다시 시도해 주세요.');
  }
  if (!isRealMonth(value)) {
    return actionFail('월을 다시 선택해 주세요.');
  }

  const admin = getSupabaseAdmin();
  const current = await listClosedSlots();
  if (current.months.includes(value)) {
    const { error } = await admin
      .from('program_closed_slots')
      .delete()
      .eq('kind', 'month')
      .eq('value', value);
    if (error) return actionFail(error.message);
    return saved(await listClosedSlots());
  }

  const { error: deleteDatesError } = await admin
    .from('program_closed_slots')
    .delete()
    .eq('kind', 'date')
    .like('value', `${value}-%`);
  if (deleteDatesError) return actionFail(deleteDatesError.message);

  const { error } = await admin
    .from('program_closed_slots')
    .insert({ kind: 'month', value });
  if (error && error.code !== '23505') {
    return actionFail(error.message);
  }

  return saved(await listClosedSlots());
}

export async function setCalendarOpenThrough(value) {
  if (!(await requireAdmin())) {
    return actionFail('관리자로 로그인한 뒤 다시 시도해 주세요.');
  }
  const text = String(value ?? '').trim();
  if (text && !isRealMonth(text)) {
    return actionFail('마지막 달을 다시 선택해 주세요.');
  }
  try {
    const openThrough = await saveOpenThrough(text);
    revalidatePath('/admin/programs/closed-dates');
    return { ok: true, openThrough };
  } catch (error) {
    return actionFail(error);
  }
}
