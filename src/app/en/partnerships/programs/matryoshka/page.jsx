import { DetailShell } from '@/components/partnerships/program-detail/DetailShell';
import { ProgramDetail } from '@/components/partnerships/program-detail/ProgramDetail';
import { getProgramDocuments } from '@/lib/program-documents';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'A journey into the world of matryoshka',
};

export default async function MatryoshkaProgramPage() {
  const documents = await getProgramDocuments('matryoshka');

  return (
    <DetailShell>
      <ProgramDetail locale="en" documents={documents} />
    </DetailShell>
  );
}
