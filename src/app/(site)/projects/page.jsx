import PageHeader from '@/components/PageHeader';
import ProjectsCatalog from '@/components/projects/ProjectsCatalog';
import { homeCrumb } from '@/lib/page-header';

export const metadata = {
  title: '진행사업 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  description:
    '월드라이츠가 만들어가는 변화와 현재 진행 중인 공익사업을 소개합니다.',
};

export default function ProjectsPage() {
  return (
    <main className="pp pj" role="main" lang="ko">
      <PageHeader
        locale="ko"
        eyebrow="Our Projects"
        breadcrumbs={[homeCrumb('ko'), { label: '진행사업' }]}
      />
      <ProjectsCatalog />
    </main>
  );
}
