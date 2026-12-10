import ClosedDatesEditor from './ClosedDatesEditor';
import { seoulTodayIso } from '@/lib/program-closed-slots.mjs';
import { getOpenThrough, listClosedSlots } from '@/lib/program-closed-slots-store';

export const dynamic = 'force-dynamic';
export const metadata = { title: '불가 일정 | 프로그램 설정 | 관리자' };

export default async function ClosedDatesPage() {
  let slots = null;
  let openThrough = null;
  try {
    [slots, openThrough] = await Promise.all([listClosedSlots(), getOpenThrough()]);
  } catch (error) {
    console.error('closed dates admin load failed', error instanceof Error ? error.message : 'error');
  }

  return <ClosedDatesEditor initial={slots} openThrough={openThrough} today={seoulTodayIso()} />;
}
