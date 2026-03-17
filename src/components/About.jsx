import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          
          <div className="about-left">
            <span className="tag animate-gsap">About</span>
          </div>

          <div className="about-right">
            <div className="about-header animate-gsap">
              <h2 className="about-title">Leading the future of uncrewed aviation and air mobility systems.</h2>
            </div>

            <div className="about-content">
              <h2 className="about-text animate-gsap">
                I'm Rahul, an Advanced Air Mobility specialist combining technical precision 
                with creative problem-solving in UAV systems and aerial robotics.
              </h2>
              
              <p className="about-subtext animate-gsap">
                Boeing Empowerment Global Scholar at Cranfield University with a proven track record 
                in engineering live mission-critical systems. Certified Remote Pilot (UK CAA A2) 
                with expertise in BVLOS readiness, payload integration, and autonomous flight testing.
              </p>

              <div className="achievements-mini">
                <div className="ach-item animate-gsap">
                  <span className="ach-dot"></span>
                  Awarded Boeing Empowerment Global Scholarship.
                </div>
                <div className="ach-item animate-gsap">
                  <span className="ach-dot"></span>
                  Engineered live video streaming and gimbal control for Indowings.
                </div>
                <div className="ach-item animate-gsap">
                  <span className="ach-dot"></span>
                  UK CAA A2 Certified Remote Pilot & Authorised Drone Operator.
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
