import { useState } from 'react';

const navItems = [
  ['Showcase', '#showcase'],
  ['About', '#about'],
  ['Projects', '#work'],
  ['Graphic Design', '#graphic-design'],
  ['Contact', '#contact'],
];

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section id="home" className="hero-section">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          ABDELRAHMAN<span>.</span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map(([label, href]) => (
            <a
              key={href}
              className={href === '#contact' ? 'nav-contact' : ''}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      <div className="hero-circle circle-one" />
      <div className="hero-circle circle-two" />
      <div className="hero-content">
        <span className="hero-label">SOFTWARE ENGINEERING STUDENT</span>
        <h1>Turning ideas into <span className="text-accent">digital experiences.</span></h1>
        <p>
          I'm Abdelrahman Khaled, a Front-end Developer and Graphic Designer
          passionate about building modern web applications and creating
          meaningful visual content.
        </p>
        <div className="hero-actions">
          <a href="#showcase" className="btn-primary">Explore My Work <span>↓</span></a>
          <a href="#about" className="btn-secondary">More About Me</a>
          <a href="#contact" className="btn-secondary">Let's Connect <span>↗</span></a>
        </div>
        <div className="hero-socials">
          <a href="mailto:abdelrahman.khaled0305@gmail.com">Email</a>
          <span />
          <a href="tel:+201151715622">Phone</a>
          <span />
          <a href="https://wa.me/201151715622" target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </div>
      <div className="hero-bottom-decoration">
        <span>SCROLL TO EXPLORE</span>
        <div />
      </div>
    </section>
  );
}
