import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const Career = () => {
  const [hoveredIndex, setHoveredIndex] = useState(0);

  const careerPhases = [
    {
      number: "01",
      title: "Advanced Air Mobility Systems",
      organization: "Cranfield University",
      description: "Leading a multidisciplinary team to design vertiport infrastructure and operational concepts for electric air taxi operations, reducing travel time by 80%.",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=800&auto=format&fit=crop" // Placeholder for UAV/AAM
    },
    {
      number: "02",
      title: "Operations & Project Lead",
      organization: "Expo Revolution",
      description: "Coordinated UAV-focused technology exhibitions, managing site logistics, safety buffers, and technical briefings for enterprise drone buyers.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop" // Business/Operation strategy vibe
    },
    {
      number: "03",
      title: "Software Development Intern",
      organization: "Indowings",
      description: "Developed a live Partner Portal used by 100+ clients and optimized QGroundControl interfaces for 25% faster mission setups.",
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=800&auto=format&fit=crop" // Placeholder for engineering
    }
  ];

  return (
    <section className="career" id="career">
      <div className="container">
        <div className="career-header animate-gsap">
          <span className="tag">Career</span>
          <h2 className="career-main-title">Professional milestones & key contributions</h2>
        </div>
        
        <div className="career-list">
          {careerPhases.map((phase, index) => (
            <div 
              key={index} 
              className={`career-item animate-gsap ${hoveredIndex === index ? 'active' : ''}`}
              onMouseEnter={() => setHoveredIndex(index)}
            >
              <div className="career-item-number animate-gsap">{phase.number}</div>
              
              <div className="career-item-body">
                <div className="career-item-content">
                  <div className="career-item-header">
                    <h3 className="animate-gsap">{phase.title}</h3>
                    <span className="org-name animate-gsap">{phase.organization}</span>
                  </div>
                  <p className="career-item-desc animate-gsap">{phase.description}</p>
                </div>

                <div className="career-item-image-wrap animate">
                  <img 
                    src={phase.image} 
                    alt={phase.title} 
                    className="career-item-image" 
                    crossOrigin="anonymous"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Career;
