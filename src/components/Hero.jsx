import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">Ameer Siyahudeen</h1>
        <h2 className="hero-title">Full Stack Developer</h2>
        <p className="hero-sub">
          Building mobile & web experiences with Flutter and React.
          Based in Kandy, Sri Lanka 🇱🇰
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-secondary">Contact Me</a>
        </div>
      </div>
      <div className="hero-badge">
        <div className="badge-ring">
          <span>AS</span>
        </div>
      </div>
    </section>
  )
}

export default Hero