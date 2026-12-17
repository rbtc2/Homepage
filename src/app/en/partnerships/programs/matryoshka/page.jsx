import { DetailShell } from '@/components/partnerships/program-detail/DetailShell';
import { ProgramDetail } from '@/components/partnerships/program-detail/ProgramDetail';
import { getMatryoshkaDocuments } from '@/lib/program-documents';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'A journey into the world of matryoshka',
};

export default async function MatryoshkaProgramPage() {
  const documents = await getMatryoshkaDocuments();

  return (
    <DetailShell>
      <ProgramDetail locale="en" documents={documents} />
    </DetailShell>
  );
}
