import ClosedDatesEditor from './ClosedDatesEditor';
import { seoulTodayIso } from '@/lib/program-closed-slots.mjs';
import { listClosedSlots } from '@/lib/program-closed-slots-store';

export const dynamic = 'force-dynamic';
export const metadata = { title: '불가 일정 | 프로그램 설정 | 관리자' };

export default async function ClosedDatesPage() {
  let slots = null;
  try {
    slots = await listClosedSlots();
  } catch (error) {
    console.error('closed dates admin load failed', error instanceof Error ? error.message : 'error');
  }

  return <ClosedDatesEditor initial={slots} today={seoulTodayIso()} />;
}
