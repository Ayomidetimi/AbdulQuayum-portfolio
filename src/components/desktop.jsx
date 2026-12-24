import { useEffect, useRef, useState } from 'react';
import './desktop.css';
import About from './About';
import Projects from './Projects';
import Skills from './skills';
import Contact from './contact';

function Desktop({ activeWindow, setActiveWindow }) {

  const [aboutHeaderFixed, setAboutHeaderFixed] = useState(false);
  const aboutHeaderRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const header = aboutHeaderRef.current;

      if (header) {
        const headerTop = header.getBoundingClientRect().top;
        setAboutHeaderFixed(headerTop <= 60);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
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
      {
        threshold: 0.3,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, [setActiveWindow]);

  const handleWindowClick = (item) => {
    setActiveWindow(item);

    const section = document.getElementById(item);

    if (section) {
      const sectionTop = section.getBoundingClientRect().top;
      const scrollPosition = window.scrollY + sectionTop;

      window.scrollTo({
        top: scrollPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="desktop">
      {!aboutHeaderFixed && (
        <header className="desktop-header">
          <p className="system-name">QUAYUM.OS</p>

          <div className="system-status">
            <span className="status-indicator"></span>
            SYSTEM ONLINE
          </div>
        </header>
      )}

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
            <div className="window-header" ref={aboutHeaderRef}>
              <span>ABOUT</span>
              <span>QUAYUM.OS</span>
            </div>

            <div className="window-content">
              <About />
            </div>
          </section>

          <section className="desktop-window" id="projects">
            <div className="window-header">
              <span>PROJECTS</span>
              <span>QUAYUM.OS</span>
            </div>

            <div className="window-content">
              <Projects />
            </div>
          </section>

          <section className="desktop-window" id="skills">
            <div className="window-header">
              <span>SKILLS</span>
              <span>QUAYUM.OS</span>
            </div>

            <div className="window-content">
              <Skills />
            </div>
          </section>

          <section className="desktop-window" id="contact">
            <div className="window-header">
              <span>CONTACT</span>
              <span>QUAYUM.OS</span>
            </div>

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
