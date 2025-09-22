import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiInstagram, FiFacebook } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="hero" className="section hero">
      <div className="hero__bg" aria-hidden="true">
        <span className="orb orb--1" />
        <span className="orb orb--2" />
        <span className="orb orb--3" />
      </div>
      <div className="container hero__inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="hero__content"
        >
          <span className="eyebrow">Hi, I'm</span>
          <h1 className="headline">
            <span className="gradient-text">Siddhant Jakinkar</span>
            <br />
            Computer Science (AIML) Engineering Student | AI & Full Stack Developer
          </h1>
          <p className="subhead">Building modern web experiences with smooth animations and great UX.</p>
          <div className="hero__cta">
            <a href="https://www.linkedin.com/" aria-label="LinkedIn" className="icon" target="_blank" rel="noreferrer"><FiLinkedin /></a>
            <a href="https://www.instagram.com/" aria-label="Instagram" className="icon" target="_blank" rel="noreferrer"><FiInstagram /></a>
            <a href="https://www.facebook.com/" aria-label="Facebook" className="icon" target="_blank" rel="noreferrer"><FiFacebook /></a>
            <a href="https://github.com/" aria-label="GitHub" className="icon" target="_blank" rel="noreferrer"><FiGithub /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          className="hero__avatar"
        >
          <div className="avatar">
            <span className="avatar__ring" />
            <img src="/siddh.png" alt="Avatar" style={{ width: '92%', height: '92%', borderRadius: '50%', objectFit: 'cover' }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;


