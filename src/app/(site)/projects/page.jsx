import PageHeader from '@/components/PageHeader';
import ProjectsCatalog from '@/components/projects/ProjectsCatalog';
import { sectionHeader } from '@/lib/page-header';

export const metadata = {
  title: '진행사업 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  description:
    '이주여성이 가진 문화와 솜씨를 교육 콘텐츠로 발전시키고, 전문 강사로 성장하도록 지원하는 양성과정입니다.',
};

export default function ProjectsPage() {
  return (
    <main role="main">
      <PageHeader {...sectionHeader('projects', 'ko', { titleId: 'projects-heading' })} />

      <ProjectsCatalog />
    </main>
  );
}
