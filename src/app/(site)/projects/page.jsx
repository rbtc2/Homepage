import ProjectsCatalog from '@/components/projects/ProjectsCatalog';

export const metadata = {
  title: '진행사업 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
  description: '월드라이츠 진행사업. 이주여성 문화강사 양성.',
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
