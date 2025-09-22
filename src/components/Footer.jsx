import React from 'react';
import { FiGithub, FiLinkedin, FiDownload } from 'react-icons/fi';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__left">
          <span>© {year} Siddhant Jakinkar | Built with React + Tailwind + Framer Motion</span>
        </div>
        <div className="footer__right">
          <a href="/resume.pdf" className="btn btn--small btn--ghost" download>
            <FiDownload /> <span>Resume</span>
          </a>
          <a href="https://github.com/" aria-label="GitHub" target="_blank" rel="noreferrer" className="icon">
            <FiGithub />
          </a>
          <a href="https://linkedin.com/" aria-label="LinkedIn" target="_blank" rel="noreferrer" className="icon">
            <FiLinkedin />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


