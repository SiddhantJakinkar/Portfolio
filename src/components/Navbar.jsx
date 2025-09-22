import React, { useState } from 'react';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Navbar = ({ theme, onToggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#hero" className="brand" onClick={handleNavClick}>
          <span className="brand__dot" />
          <span className="brand__text">Siddhant Jakinkar</span>
        </a>

        <nav className={`nav__links ${isOpen ? 'is-open' : ''}`} aria-label="Primary">
          <a href="#hero" onClick={handleNavClick} className="nav__link">Home</a>
          <a href="#about" onClick={handleNavClick} className="nav__link">About</a>
          <a href="#skills" onClick={handleNavClick} className="nav__link">Skills</a>
          <a href="#projects" onClick={handleNavClick} className="nav__link">Projects</a>
          <a href="#contact" onClick={handleNavClick} className="nav__link">Contact</a>
        </nav>

        <div className="nav__controls">
          <motion.button 
            className="btn btn--icon theme-toggle hide-sm" 
            onClick={onToggleTheme} 
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              key={theme}
              initial={{ rotate: -180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 180, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </motion.div>
          </motion.button>
          
          <motion.button
            className="btn btn--icon mobile-menu show-sm"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsOpen(o => !o)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? <FiX /> : <FiMenu />}
            </motion.div>
          </motion.button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;


