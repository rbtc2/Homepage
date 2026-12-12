import { DetailShell } from '@/components/partnerships/program-detail/DetailShell';
import { LayoutA } from '@/components/partnerships/program-detail/LayoutA';

export const metadata = {
  title: '안 A · 나만의 마트료시카 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
};

export default function MatryoshkaDraftAPage() {
  return (
    <DetailShell>
      <LayoutA locale="ko" />
    </DetailShell>
  );
}
