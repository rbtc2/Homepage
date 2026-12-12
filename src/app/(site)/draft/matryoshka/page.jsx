import { DetailShell } from '@/components/partnerships/program-detail/DetailShell';
import { ProgramDetail } from '@/components/partnerships/program-detail/ProgramDetail';

export const metadata = {
  robots: { index: false, follow: false },
  title: '나만의 마트료시카 만들기 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
};

export default function Page() {
  return (
    <DetailShell>
      <ProgramDetail locale="ko" />
    </DetailShell>
  );
}
