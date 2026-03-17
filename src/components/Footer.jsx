import React from 'react';
import { ArrowUpRight, Linkedin, Github, Mail, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-top animate-gsap">
          <div className="footer-left">
            <h2 className="footer-heading animate-gsap">Let's create something amazing together</h2>
            <a href="mailto:rahul.tiwari.973@cranfield.ac.uk" className="footer-email animate-gsap">
              rahul.tiwari.973@cranfield.ac.uk
              <ArrowUpRight size={32} />
            </a>
          </div>
          
          <div className="footer-right">
            <div className="footer-socials">
              <a href="https://linkedin.com/in/tiwari13/" target="_blank" rel="noopener noreferrer">
                <Linkedin size={20} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <Twitter size={20} />
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <Github size={20} />
              </a>
              <a href="mailto:rahul.tiwari.973@cranfield.ac.uk">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-mid">
          <div className="footer-logo">Rahul Tiwari</div>
          <nav className="footer-nav">
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#career">Career</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>© Copyright 2026 | Design & Developed By TinguMediaCo.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
