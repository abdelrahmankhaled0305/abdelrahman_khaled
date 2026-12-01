const projects = [
  {
    number: '01', symbol: '▶', visual: 'movie-visual', label: 'MOVIE EXPLORER', type: 'WEB APPLICATION',
    category: 'FRONT-END DEVELOPMENT', title: 'Movie Explorer',
    description: 'A React-based movie exploration application focused on browsing and discovering movies through a modern web interface.',
    tech: ['React', 'JavaScript', 'CSS'],
  },
  {
    number: '02', symbol: '✳', visual: 'oncology-visual', label: 'ONCOLOGY AI', type: 'TEAM PROJECT',
    category: 'AI & WEB DEVELOPMENT', title: 'Oncology AI',
    description: 'A team project exploring AI-powered skin image analysis through a web application built with React.',
    tech: ['React', 'JavaScript', 'AI Integration'],
  },
  {
    number: '03', symbol: '▦', visual: 'market-visual', label: 'MANAGEMENT SYSTEM', type: 'CONSOLE APPLICATION',
    category: 'OBJECT-ORIENTED PROGRAMMING', title: 'Supermarket Management System',
    description: 'A console-based management system developed as part of my programming and object-oriented development practice.',
    tech: ['C++', 'OOP'],
  },
  {
    number: '04', symbol: '</>', visual: 'cpu-visual', label: 'CPU SCHEDULING', type: 'ACADEMIC PROJECT',
    category: 'DATA STRUCTURES', title: 'CPU Scheduling',
    description: 'An academic project applying data structures and programming concepts to CPU scheduling.',
    tech: ['C++', 'Data Structures'],
  },
];

export default function Projects() {
  return (
    <section id="work" className="projects-section section-container">
      <div className="projects-heading">
        <div>
          <span className="section-label">SELECTED WORK</span>
          <h2>Projects &amp; Experiences.</h2>
        </div>
        <p>A collection of academic and practical projects reflecting my learning journey in software development.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className={`project-visual ${project.visual}`}>
              <span className="visual-number">{project.number}</span>
              <div className="visual-content">
                <span className="visual-symbol">{project.symbol}</span>
                <span>{project.label}</span>
              </div>
              <span className="visual-type">{project.type}</span>
            </div>
            <div className="project-info">
              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((item) => <span key={item}>{item}</span>)}
              </div>
              <div className="project-footer"><span>PROJECT {project.number}</span><span className="project-arrow">↗</span></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
