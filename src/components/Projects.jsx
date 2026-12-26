import './project.css';
import SecureFin from '../assets/securefin-login.png';
import Ecommerce from '../assets/ecommerce-preview.png';
import StayNest from '../assets/staynest-preview.png';
import OSPF from '../assets/ospf-network-preview.png';

function Projects() {
  return (
    <div className="projects-container">

      <div className="projects-heading">
        <p>PORTFOLIO / SELECTED WORK</p>
        <h2>
          Things I've
          <span> built.</span>
        </h2>
        <span>A collection of projects, experiments and practical work.</span>

        <div className="projects-heading-footer">
          <span>01 — 04</span>
          <span>SELECTED PROJECTS</span>
        </div>
      </div>

      <div className="project-item">

        <div className="project-preview">
          <img src={SecureFin} alt="SecureFin dashboard preview" />

          <a
            href="https://github.com/Ayomidetimi/Secure-fin"
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            VIEW SOURCE ↗
          </a>
        </div>

        <div className="project-details">
          <span className="project-number">01 / FINTECH</span>

          <h3>SecureFin</h3>

          <p>
            A fintech application focused on authentication,
            account management and secure application development.
          </p>

          <div className="project-tech">
            <span>React</span>
            <span>Express</span>
            <span>MongoDB</span>
          </div>

          <span className="project-status">IN PROGRESS</span>

        </div>

      </div>

      <div className="project-item">

        <div className="project-preview">
          <img
            src={Ecommerce}
            alt="E-commerce website preview"
          />

          <a
            href="https://github.com/Ayomidetimi/react-ecommerce-app"
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            VIEW SOURCE ↗
          </a>
        </div>

        <div className="project-details">
          <span className="project-number">02 / E-COMMERCE</span>

          <h3>E-commerce Website</h3>

          <p>
            An e-commerce website built while following the
            SuperSimpleDev tutorial, applying frontend development
            concepts through a practical project.
          </p>

        </div>

      </div>

      <div className="project-item">

        <div className="project-preview">
          <img
            src={StayNest}
            alt="StayNest apartment booking website preview"
          />

          <a
            href="https://github.com/Ayomidetimi/staynest"
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            VIEW SOURCE ↗
          </a>
        </div>

        <div className="project-details">
          <span className="project-number">03 / WEB APPLICATION</span>

          <h3>StayNest</h3>

          <p>
            An apartment rental and booking demo featuring property
            listings, a booking flow, booking confirmation and
            simulated payments.
          </p>

          <div className="project-tech">
            <span>React</span>
            <span>Vite</span>
            <span>CSS</span>
          </div>
        </div>

      </div>

      <div className="project-item">

        <div className="project-preview">
          <img
            src={OSPF}
            alt="Three-router OSPF network topology in Cisco Packet Tracer"
          />

          <a
            href="https://github.com/Ayomidetimi/three-router-ospf-network"
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            VIEW SOURCE ↗
          </a>
        </div>

        <div className="project-details">
          <span className="project-number">04 / NETWORKING</span>

          <h3>Three-Router OSPF Network</h3>

          <p>
            A network simulation built in Cisco Packet Tracer,
            connecting three separate LANs through OSPF routing.
            The lab demonstrates router configuration, network
            communication and connectivity testing.
          </p>

          <div className="project-tech">
            <span>Cisco Packet Tracer</span>
            <span>OSPF</span>
            <span>Networking</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Projects;