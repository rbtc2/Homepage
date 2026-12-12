import { DetailShell } from '@/components/partnerships/program-detail/DetailShell';
import { ProgramDetail } from '@/components/partnerships/program-detail/ProgramDetail';

export const metadata = {
  title: 'A matryoshka of your own',
};

export default function MatryoshkaProgramPage() {
  return (
    <DetailShell>
      <ProgramDetail locale="en" />
    </DetailShell>
  );
}
