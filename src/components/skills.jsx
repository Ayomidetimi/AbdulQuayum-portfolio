import { useState } from 'react';
import './skills.css';

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaLinux,
  FaAws,
  FaNetworkWired,
  FaShieldAlt,
  FaCloud,
  FaWindows
} from 'react-icons/fa';

import {
  SiExpress,
  SiMongodb,
  SiCisco,
} from 'react-icons/si';

import { VscVscode } from 'react-icons/vsc';

function Skills() {
  const skillGroups = [
    {
      title: 'Security & Infrastructure',
      skills: [
        { name: 'Networking', icon: FaNetworkWired },
        { name: 'OSPF', icon: SiCisco },
        { name: 'Cybersecurity', icon: FaShieldAlt },
        { name: 'AWS', icon: FaAws },
        { name: 'Amazon S3', icon: FaCloud },
        { name: 'Linux', icon: FaLinux },
        { name: 'IP Addressing', icon: FaNetworkWired },
        { name: 'Subnetting', icon: FaNetworkWired },
      ],
    },
    {
      title: 'Programming Languages',
      skills: [
        { name: 'HTML', icon: FaHtml5 },
        { name: 'CSS', icon: FaCss3Alt },
        { name: 'JavaScript', icon: FaJs },
      ],
    },
    {
      title: 'Web Tech & Tools',
      skills: [
        { name: 'React.js', icon: FaReact },
        { name: 'Node.js', icon: FaNodeJs },
        { name: 'Express.js', icon: SiExpress },
        { name: 'MongoDB', icon: SiMongodb },
        { name: 'Git', icon: FaGitAlt },
        { name: 'GitHub', icon: FaGithub },
        { name: 'VS Code', icon: VscVscode },
        { name: 'Cisco Packet Tracer', icon: SiCisco },
        { name: 'Microsoft Office', icon: FaWindows },
      ],
    },
  ];

  const [activeSkill, setActiveSkill] = useState(0);

  return (
    <div className="skills-container">
      <div className="skills-intro">
        <p className="skills-label">MY EXPERTISE / 001</p>

        <h2>
          My Core <span>Skills</span>
        </h2>

        <p className="skills-description">
          A growing set of skills and technologies I use to build web
          applications, explore cybersecurity, and understand how digital
          systems work.
        </p>

        <a href="#projects" className="skills-button">
          VIEW PROJECTS
        </a>
      </div>


      <div className="skills-right">
        <div className="skills-slider">
          <div className="skills-slider">
            <div
              className="skills-slides"
              style={{ transform: `translateX(-${activeSkill * 100}%)` }}
            >
              {skillGroups.map((group) => (
                <div className="skills-panel" key={group.title}>
                  <div className="skills-panel-heading">
                    <h3>{group.title}</h3>
                    <span>///</span>
                  </div>

                  <div className="skills-grid">
                    {group.skills.map((skill) => {
                      const Icon = skill.icon;

                      return (
                        <div className="skill-tile" key={skill.name}>
                          <Icon className="skill-icon" />
                          <span>{skill.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="skills-controls">

          <div className="skills-controls">
            <button
              className="slider-arrow"
              onClick={() =>
                setActiveSkill((prev) =>
                  prev === 0 ? skillGroups.length - 1 : prev - 1
                )
              }
              aria-label="Previous skill category"
            >
              ←
            </button>

            <div className="slider-indicators">
              {skillGroups.map((group, index) => (
                <button
                  key={group.title}
                  className={activeSkill === index ? 'active' : ''}
                  onClick={() => setActiveSkill(index)}
                  aria-label={`Show ${group.title}`}
                />
              ))}
            </div>

            <button
              className="slider-arrow"
              onClick={() =>
                setActiveSkill((prev) =>
                  prev === skillGroups.length - 1 ? 0 : prev + 1
                )
              }
              aria-label="Next skill category"
            >
              →
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Skills;
