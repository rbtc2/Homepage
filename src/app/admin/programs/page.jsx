import { AdminHub } from '@/components/admin/AdminHub';

export const metadata = { title: '개요 | 프로그램 설정 | 관리자' };

export default function AdminProgramsPage() {
  return (
    <AdminHub
      title="프로그램 설정"
      subtitle="신청자가 보는 프로그램 규칙을 여기서 바꿉니다."
      links={[
        {
          href: '/admin/programs/closed-dates',
          title: '일정 설정',
          desc: '희망 진행일에서 뺄 날짜와, 달력이 열리는 마지막 달을 정합니다.',
        },
      ]}
    />
  );
}
