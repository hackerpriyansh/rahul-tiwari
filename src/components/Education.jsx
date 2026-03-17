import React from 'react';
import { GraduationCap, Calendar, MapPin, Target } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: "MSc in Advanced Air Mobility Systems",
      university: "Cranfield University",
      period: "Oct 2025 — Oct 2026",
      location: "Cranfield, UK",
      description: "Focusing on next-generation technologies shaping urban air mobility, covering UAV design, air traffic management, and regulatory systems. It blends advanced academic learning with practical research and industry collaboration, equipping graduates to lead innovation in the rapidly evolving air mobility landscape."
    },
    {
      degree: "Bachelor of Computer Applications",
      university: "Christ University",
      period: "Sep 2021 — Jul 2024",
      location: "Delhi, India",
      description: "A comprehensive foundation in computer science, programming, and software development. Emphasizing emerging technologies such as artificial intelligence, cloud computing, and web development through industry-oriented projects."
    }
  ];

  return (
    <section className="education" id="education">
      <div className="container">
        <div className="education-grid">
          
          <div className="education-left">
            <span className="tag animate-gsap">Education</span>
          </div>

          <div className="education-right">
            <div className="education-header animate-gsap">
              <h2 className="education-main-title animate-gsap">Academic Foundations</h2>
              <p className="education-intro animate-gsap">
                Bridging advanced computer science with cutting-edge aerospace engineering 
                to build the future of autonomous flight.
              </p>
            </div>

            <div className="education-list">
              {educationData.map((edu, index) => (
                <div key={index} className="education-card animate-gsap">
                  <div className="edu-card-top">
                    <div className="edu-icon-circle">
                      <GraduationCap size={24} strokeWidth={1.5} />
                    </div>
                    <div className="edu-meta">
                      <span className="edu-period animate-gsap">
                        <Calendar size={14} /> {edu.period}
                      </span>
                      <span className="edu-location">
                        <MapPin size={14} /> {edu.location}
                      </span>
                    </div>
                  </div>

                  <div className="edu-content">
                    <h3 className="edu-degree animate-gsap">{edu.degree}</h3>
                    <h4 className="edu-university animate-gsap">{edu.university}</h4>
                    <p className="edu-desc animate-gsap">{edu.description}</p>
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

export default Education;
