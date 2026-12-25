import './about.css';
import Profile from '../assets/profile.jpeg'

function About() {
  return (
    <div className="about-layout">

      <div className="about-photo">
        <img src={Profile} alt="Abdulquayum Alimi" />
      </div>

      <div className="about-info">

        <p className="about-label">GET TO KNOW ME / 001</p>

        <h2>Abdulquayum Alimi</h2>

        <p className="about-role">
          Software Developer & Cybersecurity Enthusiast
        </p>

        <p className="about-intro">
          I'm a Chemical Engineering graduate who builds web applications and works on networking and cybersecurity projects. I use software development to create practical solutions while exploring how digital systems communicate and how they can be secured.
        </p>

        <div className="about-focus">
          <div>
            <span>01</span>
            <p>Software Development</p>
          </div>

          <div>
            <span>02</span>
            <p>Networking & Security</p>
          </div>

          <div>
            <span>03</span>
            <p>Cloud Security</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default About;