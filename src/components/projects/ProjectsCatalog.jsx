const PROJECTS = [
  {
    id: 'migrant-women-instructors',
    index: '01',
    title: '이주여성 문화강사 양성',
    summary: '',
  },
];

export default function ProjectsCatalog() {
  return (
    <div className="pj" lang="ko">
      <ul className="pj-list">
        {PROJECTS.map((project) => (
          <li key={project.id} className="pj-item">
            <p className="pj-item__index">{project.index}</p>
            <h2 className="pj-item__title">{project.title}</h2>
            {project.summary ? <p className="pj-item__summary">{project.summary}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
