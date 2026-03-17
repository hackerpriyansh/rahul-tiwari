import React from 'react';
import { 
  Plane, 
  Code, 
  Layers, 
  Cloud, 
  Cpu, 
  BookOpen
} from 'lucide-react';

const Skills = () => {
  const skillGroups = [
    {
      category: "UAV & AAM Operations",
      icon: <Plane size={20} />,
      items: ["Mission planning", "BVLOS readiness", "Payload integration", "LiDAR mapping", "Flight testing"]
    },
    {
      category: "Programming & Data",
      icon: <Code size={20} />,
      items: ["Python", "C++", "MATLAB", "Simulink", "Power BI"]
    },
    {
      category: "Design & Simulation",
      icon: <Layers size={20} />,
      items: ["AutoCAD", "SolidWorks", "ANSYS Fluent"]
    },
    {
      category: "Cloud & Software",
      icon: <Cloud size={20} />,
      items: ["AWS (EC2, S3, Kinesis, IVS)", "REST APIs", "CRM automation"]
    },
    {
      category: "Systems Integration",
      icon: <Cpu size={20} />,
      items: ["Hardware–Software sync", "Sensor interfacing", "Telemetry workflows"]
    },
    {
      category: "Professional Interests",
      icon: <BookOpen size={20} />,
      items: ["Digitisation in Aerospace", "Aviation Tech", "Aerial Robotics"]
    }
  ];

  return (
    <section className="skills-v2" id="skills">
      <div className="container">
        <div className="skills-layout">
          
          <div className="skills-left">
            <span className="tag">Expertise</span>
          </div>

          <div className="skills-right">
            <div className="skills-header">
              <h2 className="skills-main-title animate-gsap">Capabilities & Specialized Interests</h2>
              <p className="skills-intro animate-gsap">
                A multidisciplinary approach to aerial robotics, combining advanced flight 
                operations with robust software engineering and cloud-integrated systems.
              </p>
            </div>

            <div className="skills-list">
              {skillGroups.map((group, index) => (
                <div key={index} className="skill-row animate-gsap">
                  <div className="skill-row-info">
                    <div className="skill-icon-wrap">{group.icon}</div>
                    <h3 className="animate-gsap">{group.category}</h3>
                  </div>
                  <div className="skill-row-tags">
                    {group.items.map((item, idx) => (
                      <span key={idx} className="minimal-tag">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
