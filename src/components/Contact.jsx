import './Contact.css'

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="section-tag">Contact</div>
      <h2 className="section-title">Let's Work Together</h2>
      <p className="contact-sub">
        I'm currently available for freelance projects. 
        Whether you need a mobile app, web app, or API — let's talk!
      </p>

      <div className="contact-cards">
        <a href="mailto:Siyahudeenameer@email.com" className="contact-card">
          <span className="contact-icon">✉️</span>
          <span className="contact-label">Email</span>
          <span className="contact-value">Siyahudeenameer@email.com</span>
        </a>
        <a href="https://github.com/Ameer-maker823" target="_blank" rel="noreferrer" className="contact-card">
          <span className="contact-icon">🐙</span>
          <span className="contact-label">GitHub</span>
          <span className="contact-value">Ameer-maker823</span>
        </a>
        <a href="https://www.upwork.com/freelancers/~018281e5b2e7b6a31a" target="_blank" rel="noreferrer" className="contact-card">
          <span className="contact-icon">💼</span>
          <span className="contact-label">Upwork</span>
          <span className="contact-value">Ameer S.</span>
        </a>
        <a href="https://www.linkedin.com/in/ameer-siyahudeen-95a0b13a3" target="_blank" rel="noreferrer" className="contact-card">
          <span className="contact-icon">🔗</span>
          <span className="contact-label">LinkedIn</span>
          <span className="contact-value">Ameer Siyahudeen</span>
        </a>
      </div>

      <div className="contact-footer">
        <p>Designed & Built by Ameer Siyahudeen</p>
      </div>
    </section>
  )
}

export default Contact