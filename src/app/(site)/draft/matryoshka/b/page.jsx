import { DetailShell } from '@/components/partnerships/program-detail/DetailShell';
import { LayoutB } from '@/components/partnerships/program-detail/LayoutB';

export const metadata = {
  title: '안 B · 나만의 마트료시카 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <DetailShell>
      <LayoutB locale="ko" />
    </DetailShell>
  );
}
