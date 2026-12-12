import { DetailShell } from '@/components/partnerships/program-detail/DetailShell';
import { LayoutC } from '@/components/partnerships/program-detail/LayoutC';

export const metadata = {
  title: 'Draft C · A matryoshka of your own',
};

export default function MatryoshkaDraftCPage() {
  return (
    <DetailShell>
      <LayoutC locale="en" />
    </DetailShell>
  );
}
