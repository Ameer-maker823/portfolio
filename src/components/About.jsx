import './About.css'

function About() {
  return (
    <section id="about" className="about">
      <div className="section-tag">About Me</div>
      <div className="about-content">
        <div className="about-text">
          <h2>Who I am</h2>
          <p>
            I'm a Full Stack Developer from Kandy, Sri Lanka, specializing 
            in building mobile and web applications. I completed my Higher 
            Diploma in Computing & Software Engineering at ICBT Campus Kandy.
          </p>
          <p>
            I love turning ideas into real, functional products. From Flutter 
            mobile apps to React web apps, I enjoy working across the full 
            stack and learning new technologies along the way.
          </p>
          <p>
            Currently available for freelance projects on Upwork — 
            let's build something great together!
          </p>
        </div>
        <div className="about-cards">
          <div className="info-card">
            <span className="card-number">4+</span>
            <span className="card-label">Projects Built</span>
          </div>
          <div className="info-card">
            <span className="card-number">2</span>
            <span className="card-label">Years Learning</span>
          </div>
          <div className="info-card">
            <span className="card-number">8+</span>
            <span className="card-label">Technologies</span>
          </div>
          <div className="info-card">
            <span className="card-number">🇱🇰</span>
            <span className="card-label">Kandy, Sri Lanka</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About