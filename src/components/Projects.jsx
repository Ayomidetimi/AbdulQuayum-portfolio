
import { useRef, useState, useEffect } from 'react';
import './project.css';

import SecureFin from '../assets/securefin-login.png';
import Ecommerce from '../assets/ecommerce-preview.png';
import StayNest from '../assets/staynest-preview.png';
import OSPF from '../assets/ospf-network-preview.png';

function Projects() {
  const sliderRef = useRef(null);
  const progressRef = useRef(null);

  const dragRef = useRef({
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
    hasDragged: false,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      image: SecureFin,
      alt: 'SecureFin dashboard preview',
      number: '01 / FINTECH',
      title: 'SecureFin',
      description:
        'A fintech application focused on authentication, account management and secure application development.',
      technologies: ['React', 'Express', 'MongoDB'],
      status: 'IN PROGRESS',
      link: 'https://github.com/Ayomidetimi/Secure-fin',
    },
    {
      image: Ecommerce,
      alt: 'E-commerce website preview',
      number: '02 / E-COMMERCE',
      title: 'E-commerce Website',
      description:
        'An e-commerce website built while following the SuperSimpleDev tutorial, applying frontend development concepts through a practical project.',
      technologies: [],
      link: 'https://github.com/Ayomidetimi/react-ecommerce-app',
    },
    {
      image: StayNest,
      alt: 'StayNest apartment booking website preview',
      number: '03 / WEB APPLICATION',
      title: 'StayNest',
      description:
        'An apartment rental and booking demo featuring property listings, a booking flow, booking confirmation and simulated payments.',
      technologies: ['React', 'Vite', 'CSS'],
      link: 'https://github.com/Ayomidetimi/staynest',
    },
    {
      image: OSPF,
      alt: 'Three-router OSPF network topology',
      number: '04 / NETWORKING',
      title: 'Three-Router OSPF Network',
      description:
        'A network simulation built in Cisco Packet Tracer, connecting three separate LANs through OSPF routing. The lab demonstrates router configuration, network communication and connectivity testing.',
      technologies: ['Cisco Packet Tracer', 'OSPF', 'Networking'],
      link: 'https://github.com/Ayomidetimi/three-router-ospf-network',
    },
  ];

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const updateProgress = () => {
      const maxScroll = slider.scrollWidth - slider.clientWidth;

      const currentProgress = maxScroll > 0
        ? (slider.scrollLeft / maxScroll) * 100
        : 0;

      setProgress(currentProgress);

      const sliderCenter =
        slider.getBoundingClientRect().left + slider.clientWidth / 2;

      const items = slider.querySelectorAll('.project-item');

      let closestIndex = 0;
      let closestDistance = Infinity;

      items.forEach((item, index) => {
        const itemRect = item.getBoundingClientRect();
        const itemCenter = itemRect.left + itemRect.width / 2;
        const distance = Math.abs(sliderCenter - itemCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveProject(closestIndex);
    };

    slider.addEventListener('scroll', updateProgress);
    window.addEventListener('resize', updateProgress);

    updateProgress();

    return () => {
      slider.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;

    dragRef.current.isDragging = true;
    dragRef.current.startX = e.clientX;
    dragRef.current.scrollLeft = sliderRef.current.scrollLeft;
    dragRef.current.hasDragged = false;

    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!dragRef.current.isDragging) return;

    e.preventDefault();

    const distance = e.clientX - dragRef.current.startX;

    if (Math.abs(distance) > 3) {
      dragRef.current.hasDragged = true;
    }

    sliderRef.current.scrollLeft =
      dragRef.current.scrollLeft - distance * 2;
  };

  const stopDragging = () => {
    if (!dragRef.current.isDragging) return;

    dragRef.current.isDragging = false;
    setIsDragging(false);
  };

  const handleClickCapture = (e) => {
    if (dragRef.current.hasDragged) {
      e.preventDefault();
      e.stopPropagation();
      dragRef.current.hasDragged = false;
    }
  };

  const handleProgressClick = (e) => {
    const bar = progressRef.current;
    const slider = sliderRef.current;

    if (!bar || !slider) return;

    const rect = bar.getBoundingClientRect();
    const position = (e.clientX - rect.left) / rect.width;
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    slider.scrollTo({
      left: Math.max(0, Math.min(1, position)) * maxScroll,
      behavior: 'smooth',
    });
  };

  return (
    <div className="projects-container">

      <div className="projects-heading">
        <p>PORTFOLIO / SELECTED WORK</p>

        <h2>
          Things I've<span> built.</span>
        </h2>

        <span>
          A collection of projects, experiments and practical work.
        </span>

        <div className="projects-heading-footer">
          <span>01 — 04</span>
          <span>SELECTED PROJECTS</span>
        </div>
      </div>

      <div className="mobile-projects">
        {projects.map((project, index) => (
          <article className="mobile-project" key={project.number}>

            <div className="mobile-project-heading">
              <span className="mobile-project-index">
                PROJECT / 0{index + 1}
              </span>

              <span className="mobile-project-category">
                {project.number.split('/')[1].trim()}
              </span>
            </div>

            <div className="mobile-project-preview">
              <img src={project.image} alt={project.alt} />
            </div>

            <div className="mobile-project-details">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              {project.technologies.length > 0 && (
                <div className="mobile-project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              )}

              {project.status && (
                <span className="mobile-project-status">
                  {project.status}
                </span>
              )}

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-project-link"
              >
                EXPLORE SOURCE <span>↗</span>
              </a>
            </div>

            <div className="mobile-project-divider"></div>

          </article>
        ))}
      </div>

      <div
        className={`project-slider ${isDragging ? 'is-dragging' : ''}`}
        ref={sliderRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        onClickCapture={handleClickCapture}
        onDragStart={(e) => e.preventDefault()}
      >
        {projects.map((project, index) => (
          <div
            className={`project-item ${
              activeProject === index ? 'active-project' : ''
            }`}
            key={project.number}
          >
            <div className="project-preview">
              <img src={project.image} alt={project.alt} />

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                VIEW SOURCE ↗
              </a>
            </div>

            <div className="project-details">
              <span className="project-number">
                {project.number}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              {project.technologies.length > 0 && (
                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              )}

              {project.status && (
                <span className="project-status">
                  {project.status}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div
        className="project-progress"
        ref={progressRef}
        onClick={handleProgressClick}
      >
        <div
          className="project-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="project-progress-label">
        <span>DRAG TO EXPLORE</span>
        <span>04 PROJECTS</span>
      </div>

    </div>
  );
}

export default Projects;
