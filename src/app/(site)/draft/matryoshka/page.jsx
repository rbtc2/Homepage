import { Chooser } from '@/components/partnerships/program-detail/Chooser';

export const metadata = {
  title: '나만의 마트료시카 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Chooser locale="ko" />;
}
