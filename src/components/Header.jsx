import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={isMenuOpen ? 'menu-open' : ''}>
      <div className="container">
        <div className="logo">Rahul Tiwari</div>
        
        <nav className={isMenuOpen ? 'active' : ''}>
          <ul>
            <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
            <li><a href="#career" onClick={() => setIsMenuOpen(false)}>Career</a></li>
            <li><a href="#education" onClick={() => setIsMenuOpen(false)}>Education</a></li>
            <li><a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a></li>
            <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
          </ul>
        </nav>

        <div className="header-right">
          <a href="#contact" className="btn-pill desktop-only">
            <ArrowUpRight size={18} />
            Let's Discuss
          </a>

          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <div className="scroll-progress"></div>
    </header>
  );
};

export default Header;
