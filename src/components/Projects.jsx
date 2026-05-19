import './Projects.css'

const projects = [
  {
    title: 'CourtBook',
    description: 'Full stack Flutter mobile app for booking sports courts. Features Firebase Auth, role-based routing for admin and players, real-time bookings and dashboards.',
    tech: ['Flutter', 'Firebase', 'Dart'],
    github: 'https://github.com/Ameer-maker823/courtbook',
    live: null,
  },
  {
    title: 'Quotify',
    description: 'A random quote generator web app with genre filtering, dynamic gradients, fade animations and copy to clipboard. Built with React and deployed on Vercel.',
    tech: ['React', 'Vite', 'CSS3'],
    github: 'https://github.com/Ameer-maker823/Quotify',
    live: 'https://quotify-chi.vercel.app',
  },
  {
    title: 'KMC Events',
    description: 'Service-Oriented Architecture REST API for event management. Built with C# and ASP.NET with full CRUD operations.',
    tech: ['C#', 'ASP.NET', 'REST API'],
    github: 'https://github.com/Ameer-maker823/kmc-events',
    live: null,
  },
  {
    title: 'MediCare',
    description: 'Medical appointment booking web app with patient and doctor dashboards, appointment management and prescription system.',
    tech: ['PHP', 'MySQL', 'CSS'],
    github: 'https://github.com/Ameer-maker823/medicare',
    live: null,
  },
]

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="section-tag">Projects</div>
      <h2 className="section-title">What I've Built</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <div className="project-header">
              <h3 className="project-title">{project.title}</h3>
              <div className="project-links">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer" className="project-link live">
                    Live ↗
                  </a>
                )}
              </div>
            </div>
            <p className="project-desc">{project.description}</p>
            <div className="project-tech">
              {project.tech.map((t) => (
                <span className="tech-tag" key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects