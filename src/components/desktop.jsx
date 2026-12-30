
import { useEffect, useState } from 'react';
import './desktop.css';

import About from './About';
import Projects from './Projects';
import Skills from './skills';
import Contact from './contact';

function Desktop({ activeWindow, setActiveWindow }) {
  const [showSectionNav, setShowSectionNav] = useState(false);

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
  };

  return (
    <div className="desktop">
      <header className="desktop-header">
        {!showSectionNav ? (
          <>
            <p className="system-name">QUAYUM.OS</p>

            <div className="system-status">
              <span className="status-indicator"></span>
              SYSTEM ONLINE
            </div>
          </>
        ) : (
          <nav className="desktop-nav">
            {['about', 'projects', 'skills', 'contact'].map((item) => (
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
      </header>

      <section className="desktop-content">
        <div className="desktop-intro">
          <div className="welcome">
            <p>PERSONAL PORTFOLIO SYSTEM</p>
            <h1>Welcome, I'm Abdulquayum.</h1>
            <p>Software Developer | Cybersecurity Enthusiast</p>
          </div>

          <div className="desktop-icons">
            {['about', 'projects', 'skills', 'contact'].map((item) => (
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
