import { DetailShell } from '@/components/partnerships/program-detail/DetailShell';
import { LayoutB } from '@/components/partnerships/program-detail/LayoutB';

export const metadata = {
  title: 'Draft B · A matryoshka of your own',
};

export default function MatryoshkaDraftBPage() {
  return (
    <DetailShell>
      <LayoutB locale="en" />
    </DetailShell>
  );
}
