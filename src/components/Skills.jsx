import './Skills.css'

const skills = [
  { name: 'Flutter', level: 85, color: '#06b6d4' },
  { name: 'Dart', level: 80, color: '#06b6d4' },
  { name: 'Firebase', level: 75, color: '#3b82f6' },
  { name: 'React', level: 50, color: '#06b6d4' },
  { name: 'JavaScript', level: 45, color: '#3b82f6' },
  { name: 'Java', level: 70, color: '#06b6d4' },
  { name: 'C#', level: 70, color: '#3b82f6' },
  { name: 'ASP.NET', level: 65, color: '#06b6d4' },
  { name: 'PHP', level: 60, color: '#3b82f6' },
  { name: 'MySQL', level: 72, color: '#06b6d4' },
  { name: 'REST API', level: 75, color: '#3b82f6' },
  { name: 'Git', level: 70, color: '#06b6d4' },
]

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="section-tag">Skills</div>
      <h2 className="section-title">What I Work With</h2>
      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percent">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div
                className="skill-fill"
                style={{ width: `${skill.level}%`, background: `linear-gradient(90deg, ${skill.color}, #3b82f6)` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills