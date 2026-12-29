import './contact.css';

import {
  FaLinkedinIn,
  FaGithub,
} from 'react-icons/fa';

import { FaXTwitter } from 'react-icons/fa6';

function Contact() {
  return (
    <section className="contact-container">

      <div className="contact-content">
        <p className="contact-label">GET IN TOUCH</p>

        <h1>
          LET'S BUILD
          <br />
          SOMETHING <span>GREAT.</span>
        </h1>

        <p className="contact-description">
          Have an opportunity, a project, or just want to connect?
          My inbox is always open.
        </p>

        <a
          className="contact-email"
          href="mailto:quayumalimi81@gmail.com"
        >
          quayumalimi81@gmail.com
          <span>↗</span>
        </a>

        <div className="contact-socials">
          <a
            href="https://www.linkedin.com/in/quayumalimi/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://x.com/quayumalimi1?s=11"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
          >
            <FaXTwitter />
          </a>

          <a
            href="https://github.com/Ayomidetimi"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </div>
      </div>

      <footer className="contact-footer">
        <span>© 2026 ABDULQUAYUM ALIMI</span>
        <span>BUILT WITH PURPOSE.</span>
      </footer>

    </section>
  );
}

export default Contact;