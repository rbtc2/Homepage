import ProjectsCatalog from '@/components/projects/ProjectsCatalog';

export const metadata = {
  title: '진행사업 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  description:
    '이주여성이 가진 문화와 솜씨를 교육 콘텐츠로 발전시키고, 전문 강사로 성장하도록 지원하는 양성과정입니다.',
};

export default function ProjectsPage() {
  return (
    <main role="main">
      <div className="page-header">
        <div className="page-header__inner">
          <p className="page-header__label">단체 사업</p>
          <h1 className="page-header__title" id="projects-heading">
            진행사업
          </h1>
        </div>
      </div>

      <ProjectsCatalog />
    </main>
  );
}
