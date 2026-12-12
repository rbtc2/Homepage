import { DetailShell } from '@/components/partnerships/program-detail/DetailShell';
import { LayoutA } from '@/components/partnerships/program-detail/LayoutA';

export const metadata = {
  title: 'Draft A · A matryoshka of your own',
};

export default function MatryoshkaDraftAPage() {
  return (
    <DetailShell>
      <LayoutA locale="en" />
    </DetailShell>
  );
}
