import { getSupabaseAdmin } from '@/lib/supabase-admin';
import { isRealMonth, normalizeClosedSlots } from '@/lib/program-closed-slots.mjs';

function missingWindowTable(error) {
  return /program_calendar_window/i.test(error?.message ?? '');
}

export async function listClosedSlots() {
  const { data, error } = await getSupabaseAdmin()
    .from('program_closed_slots')
    .select('kind, value');
  if (error) throw new Error(error.message);
  return normalizeClosedSlots(data);
}

export async function getOpenThrough() {
  const { data, error } = await getSupabaseAdmin()
    .from('program_calendar_window')
    .select('open_through')
    .eq('id', 1)
    .maybeSingle();
  if (error) {
    if (missingWindowTable(error)) return null;
    throw new Error(error.message);
  }
  return isRealMonth(data?.open_through) ? data.open_through : null;
}

export async function listCalendarRules() {
  const [slots, openThrough] = await Promise.all([listClosedSlots(), getOpenThrough()]);
  return { ...slots, openThrough };
}

export async function saveOpenThrough(value) {
  const openThrough = value ? value : null;
  if (openThrough && !isRealMonth(openThrough)) {
    throw new Error('마지막 달을 다시 선택해 주세요.');
  }
  const { error } = await getSupabaseAdmin()
    .from('program_calendar_window')
    .upsert(
      {
        id: 1,
        open_through: openThrough,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );
  if (error) {
    if (missingWindowTable(error)) {
      throw new Error('달력 기간을 저장할 데이터베이스 변경이 아직 적용되지 않았습니다.');
    }
    throw new Error(error.message);
  }
  return openThrough;
}

export async function replaceClosedSlots({ dates, months }) {
  const admin = getSupabaseAdmin();
  const current = await listClosedSlots();
  const nextDates = new Set(dates);
  const nextMonths = new Set(months);
  const currentDates = new Set(current.dates);
  const currentMonths = new Set(current.months);
  const removeDates = current.dates.filter((value) => !nextDates.has(value));
  const removeMonths = current.months.filter((value) => !nextMonths.has(value));
  const addDates = dates.filter((value) => !currentDates.has(value));
  const addMonths = months.filter((value) => !currentMonths.has(value));

  if (removeDates.length > 0) {
    const { error } = await admin
      .from('program_closed_slots')
      .delete()
      .eq('kind', 'date')
      .in('value', removeDates);
    if (error) throw new Error(error.message);
  }
  if (removeMonths.length > 0) {
    const { error } = await admin
      .from('program_closed_slots')
      .delete()
      .eq('kind', 'month')
      .in('value', removeMonths);
    if (error) throw new Error(error.message);
  }
  if (addMonths.length > 0) {
    const { error } = await admin
      .from('program_closed_slots')
      .insert(addMonths.map((value) => ({ kind: 'month', value })));
    if (error) throw new Error(error.message);
  }
  if (addDates.length > 0) {
    const { error } = await admin
      .from('program_closed_slots')
      .insert(addDates.map((value) => ({ kind: 'date', value })));
    if (error) throw new Error(error.message);
  }

  return listClosedSlots();
}
