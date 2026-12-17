import { DetailShell } from '@/components/partnerships/program-detail/DetailShell';
import { ProgramDetail } from '@/components/partnerships/program-detail/ProgramDetail';
import { getProgramDocuments } from '@/lib/program-documents';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: '마트료시카의 세계로 떠나는 여행 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
};

export default async function MatryoshkaProgramPage() {
  const documents = await getProgramDocuments('matryoshka');

  return (
    <DetailShell>
      <ProgramDetail locale="ko" documents={documents} />
    </DetailShell>
  );
}
