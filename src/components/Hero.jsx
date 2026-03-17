import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Linkedin, Twitter, Github, Mail } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.fromTo('.hero-title span', 
        { y: 100, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.1 }
      )
      .fromTo(descRef.current, 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1 }, 
        '-=0.8'
      )
      .fromTo(bottomRef.current, 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1 }, 
        '-=0.8'
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="container">
        <div className="hero-grid">
          
          <div className="hero-left">
            <h1 className="hero-title" ref={titleRef}>
              <span className="highlight" style={{display: 'inline-block'}}>aam &</span>
              <br />
              <span className="highlight" style={{display: 'inline-block'}}>uav</span> <span style={{display: 'inline-block'}}>systems</span>
              <br />
              <span style={{display: 'inline-block'}}>expert</span>
            </h1>
          </div>

          <div className="hero-right">
            <p className="hero-desc" ref={descRef}>
              Innovative Advanced Air Mobility specialist at Cranfield University, 
              bridging autonomous drone design with real-world deployment 
              through technical precision and mission-critical innovation.
            </p>
            
            <div className="hero-right-bottom" ref={bottomRef}>
              <a href="#career" className="btn-start">
                <ArrowUpRight size={20} />
                View Career
              </a>

              <div className="hero-contact">
                <div className="contact-info">
                  <a href="mailto:rahul.tiwari.973@cranfield.ac.uk" className="item">
                    rahul.tiwari.973@cranfield.ac.uk
                  </a>
                  <a href="tel:+4407887150068" className="item">
                    +44 (0) 7887150068
                  </a>
                </div>

                <div className="socials">
                  <a href="https://www.linkedin.com/in/tiwari13/" className="social-icon active" target="_blank" rel="noopener noreferrer">
                    <Linkedin size={20} />
                  </a>
                  <a href="#" className="social-icon">
                    <Github size={20} />
                  </a>
                  <a href="#" className="social-icon">
                    <Twitter size={20} />
                  </a>
                  <a href="mailto:rahul.tiwari.973@cranfield.ac.uk" className="social-icon">
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
