import { AdminHub } from '@/components/admin/AdminHub';
import { getMatryoshkaDocumentsAdmin } from '@/lib/program-documents';
import ProgramDocumentsCard from './ProgramDocumentsCard';

export const dynamic = 'force-dynamic';
export const metadata = { title: '개요 | 프로그램 설정 | 관리자' };

export default async function AdminProgramsPage() {
  const loaded = await getMatryoshkaDocumentsAdmin();

  return (
    <>
      <AdminHub
        title="프로그램 설정"
        subtitle="신청자가 보는 프로그램 규칙과 소개 자료를 여기서 바꿉니다."
        links={[
          {
            href: '/admin/programs/quote',
            title: '견적 규칙',
            desc: '수업 단가, 인원 구간, 지역 교통비, 장소 대관을 바꿉니다.',
          },
          {
            href: '/admin/programs/closed-dates',
            title: '일정 설정',
            desc: '희망 진행일에서 뺄 날짜와, 달력이 열리는 마지막 달을 정합니다.',
          },
        ]}
      />
      <ProgramDocumentsCard
        initial={loaded.documents}
        ready={loaded.ready}
        loadMessage={loaded.message}
      />
    </>
  );
}
