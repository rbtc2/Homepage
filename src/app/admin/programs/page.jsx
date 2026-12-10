import { AdminHub } from '@/components/admin/AdminHub';
import { listCalendarRules } from '@/lib/program-closed-slots-store';

export const dynamic = 'force-dynamic';

export const metadata = { title: '개요 | 프로그램 설정 | 관리자' };

function formatMonthLabel(value) {
  const [year, month] = value.split('-');
  return `${year}년 ${Number(month)}월`;
}

function closedStatus(rules) {
  if (!rules) return '일정을 불러오지 못했습니다.';
  const windowLabel = rules.openThrough
    ? `${formatMonthLabel(rules.openThrough)}까지 열려 있습니다`
    : '미래로 계속 열려 있습니다';
  return `${windowLabel} · 막힌 월 ${rules.months.length}개 · 막힌 날짜 ${rules.dates.length}개`;
}

export default async function AdminProgramsPage() {
  let rules = null;
  try {
    rules = await listCalendarRules();
  } catch {
    rules = null;
  }

  return (
    <AdminHub
      title="프로그램 설정"
      subtitle="신청자가 보는 프로그램 규칙을 여기서 바꿉니다."
      links={[
        {
          href: '/admin/programs/closed-dates',
          title: '불가 일정',
          status: closedStatus(rules),
          desc: '희망 진행일에서 뺄 날짜와, 달력이 열리는 마지막 달을 정합니다.',
        },
      ]}
    />
  );
}
