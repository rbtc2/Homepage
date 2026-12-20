import PageHeader from '@/components/PageHeader';
import CulturalInstructorsDetail from '@/components/projects/CulturalInstructorsDetail';
import { detailHeader } from '@/lib/page-header';

export const revalidate = 60;

export const metadata = {
  title: '이주여성 문화강사 양성과정 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  description:
    '이주여성의 문화적 경험을 전문 교육 콘텐츠로 발전시키는 월드라이츠의 문화강사 양성과정. 사업 목적, 교육과정, 지원 내용과 활동 현장을 확인하세요.',
};

export default function CulturalInstructorsProjectPage() {
  return (
    <main className="pp pj pj-detail" role="main" lang="ko">
      <PageHeader
        locale="ko"
        breadcrumbs={detailHeader('projects', 'ko', '이주여성 문화강사 양성과정').breadcrumbs}
      />
      <CulturalInstructorsDetail />
    </main>
  );
}
