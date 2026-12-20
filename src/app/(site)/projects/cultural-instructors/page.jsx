import PageHeader from '@/components/PageHeader';
import { detailHeader } from '@/lib/page-header';

export const metadata = {
  title: '이주여성 문화강사 양성과정 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  description:
    '이주여성이 가진 문화적 경험을 전문 문화강사 활동으로 이어가는 양성과정을 소개합니다.',
};

export default function CulturalInstructorsProjectPage() {
  return (
    <main className="pp pj" role="main" lang="ko">
      <PageHeader {...detailHeader('projects', 'ko', '이주여성 문화강사 양성과정')} />
    </main>
  );
}
