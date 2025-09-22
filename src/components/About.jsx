import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.h2 
          className="section__title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          About Me
        </motion.h2>
        <div className="grid grid--2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p>
              I am Siddhant Jakinkar, a 3rd-year Computer Science Engineering student passionate about
              building impactful web and AI applications. I enjoy turning ideas into real-world
              projects, solving problems, and continuously learning new technologies. I actively
              participate in hackathons and collaborative projects to enhance my skills and deliver
              meaningful solutions.
            </p>
            <h4 className="h5" style={{ marginTop: 16 }}>Highlights</h4>
            <ul className="facts">
              <li>Full‑stack web projects with clean UI and smooth UX</li>
              <li>Exploring AI/ML for practical, real‑world use‑cases</li>
              <li>Hackathon and team collaboration experience</li>
              <li>Open to internships and collaborations</li>
            </ul>
            <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
              <motion.a 
                href="#projects" 
                className="btn btn--primary btn--small"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                View Projects
              </motion.a>
              <motion.a 
                href="#contact" 
                className="btn btn--ghost btn--small"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                Get in Touch
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            className="card"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            whileHover={{ 
              y: -5,
              transition: { duration: 0.2 }
            }}
          >
            <h3 className="h5" style={{ marginTop: 0 }}>Quick Info</h3>
            <ul className="facts">
              <li>Based on Earth</li>
              <li>Computer Science Engineering (3rd Year)</li>
              <li>Focus: Web Development, AI/ML</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;


