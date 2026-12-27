import './skills.css';

function Skills() {
  return (
    <div className="skills-container">
      <div className="skills-heading">
        <p>CAPABILITIES / 001</p>

        <h2>
          My technical
          <span> toolkit.</span>
        </h2>

        <span>
          Technologies and tools I use while building, learning and exploring.
        </span>
      </div>

      <div className="skill-group">
        <div className="skill-group-heading">
          <span>01</span>
          <h3>Frontend Development</h3>
        </div>

        <div className="skill-list">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React.js</span>
        </div>
      </div>

      <div className="skill-group">
        <div className="skill-group-heading">
          <span>02</span>
          <h3>Backend Development</h3>
        </div>

        <div className="skill-list">
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MongoDB</span>
        </div>
      </div>

      <div className="skill-group">
        <div className="skill-group-heading">
          <span>03</span>
          <h3>Cybersecurity & Networking</h3>
        </div>

        <div className="skill-list">
          <span>Networking Fundamentals</span>
          <span>IP Addressing</span>
          <span>Subnetting</span>
          <span>OSPF</span>
          <span>Cybersecurity Fundamentals</span>
        </div>
      </div>

      <div className="skill-group">
        <div className="skill-group-heading">
          <span>04</span>
          <h3>Cloud & Infrastructure</h3>
        </div>

        <div className="skill-list">
          <span>AWS</span>
          <span>Amazon S3</span>
          <span>Cloud Storage</span>
          <span>Access Control</span>
        </div>
      </div>

      <div className="skill-group">
        <div className="skill-group-heading">
          <span>05</span>
          <h3>Tools & Platforms</h3>
        </div>

        <div className="skill-list">
          <span>Git</span>
          <span>GitHub</span>
          <span>VS Code</span>
          <span>Cisco Packet Tracer</span>
          <span>Microsoft Office</span>
          <span>Linux (Learning)</span>
        </div>
      </div>
    </div>
  );
}

export default Skills;