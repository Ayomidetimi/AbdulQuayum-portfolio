
import { useEffect, useState } from 'react';
import './desktop.css';

import About from './About';
import Projects from './Projects';
import Skills from './skills';
import Contact from './contact';
import profileImage from '../assets/profile.jpeg';

function Desktop({ activeWindow, setActiveWindow }) {
  const [showSectionNav, setShowSectionNav] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ['about', 'projects', 'skills', 'contact'];

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById('about');

      if (aboutSection) {
        setShowSectionNav(aboutSection.getBoundingClientRect().top <= 60);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('.desktop-window');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveWindow(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [setActiveWindow]);

  const handleWindowClick = (item) => {
    document.getElementById(item)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });

    setMenuOpen(false);
  };

  return (
    <div className="desktop">
      <header className="desktop-header">
        <div className="header-brand">
          <img src={profileImage} alt="Abdulquayum Alimi" />
          <p className="system-name">QUAYUM.OS</p>
        </div>

        {!showSectionNav && (
          <div className="system-status">
            <span className="status-indicator"></span>
            SYSTEM ONLINE
          </div>
        )}

        {showSectionNav && (
          <nav className="desktop-nav">
            {navItems.map((item) => (
              <button
                key={item}
                className={activeWindow === item ? 'active' : ''}
                onClick={() => handleWindowClick(item)}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </nav>
        )}

        <button
          className={`mobile-menu-button ${menuOpen ? 'menu-active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`mobile-dropdown ${menuOpen ? 'dropdown-open' : ''}`}>
          {navItems.map((item) => (
            <button
              key={item}
              className={activeWindow === item ? 'active' : ''}
              onClick={() => handleWindowClick(item)}
            >
              {item.toUpperCase()}
              {activeWindow === item && <span>●</span>}
            </button>
          ))}
        </nav>
      </header>

      <section className="desktop-content">
        <div className="desktop-intro">
          <div className="welcome">
            <p>PERSONAL PORTFOLIO SYSTEM</p>
            <h1>Welcome, I'm Abdulquayum.</h1>
            <p>Software Developer | Cybersecurity Enthusiast</p>
          </div>

          <div className="desktop-icons">
            {navItems.map((item) => (
              <button
                key={item}
                className={activeWindow === item ? 'active' : ''}
                onClick={() => handleWindowClick(item)}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="desktop-sections">
          <section className="desktop-window" id="about">
            <div className="window-content">
              <About />
            </div>
          </section>

          <section className="desktop-window" id="projects">
            <div className="window-content">
              <Projects />
            </div>
          </section>

          <section className="desktop-window" id="skills">
            <div className="window-content">
              <Skills />
            </div>
          </section>

          <section className="desktop-window" id="contact">
            <div className="window-content">
              <Contact />
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}

export default Desktop;
