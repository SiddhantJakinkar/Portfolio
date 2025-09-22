import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const projects = [
  {
    title: 'College Canteen Website',
    description:
      'A digitalized canteen system for easy ordering, menu management, and billing.',
    tags: ['HTML', 'Bootstrap', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    links: { live: '#', repo: '#' },
  },
  {
    title: 'AI Health Assistant',
    description:
      'Multi-agent AI assistant for health queries, symptom checking, and wellness support.',
    tags: ['React', 'Node.js', 'MongoDB', 'Python'],
    links: { live: '#', repo: '#' },
  },
  {
    title: 'Disaster Preparedness Platform',
    description:
      'Interactive platform for schools/colleges to prepare for natural disasters with drills and training modules.',
    tags: ['Fullstack', 'Simulation', 'Education'],
    links: { live: '#', repo: '#' },
  },
];

const cardVariants = {
  initial: { y: 16, opacity: 0 },
  animate: (i) => ({ y: 0, opacity: 1, transition: { delay: i * 0.08 } }),
};

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section__title">Projects</h2>
        <div className="grid grid--cards">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              custom={i}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              className="card project"
            >
              <div className="project__header">
                <h3>{p.title}</h3>
                <div className="project__links">
                  <a href={p.links.repo} aria-label="Repository" target="_blank" rel="noreferrer"><FiGithub /></a>
                  <a href={p.links.live} aria-label="Live demo" target="_blank" rel="noreferrer"><FiExternalLink /></a>
                </div>
              </div>
              <p className="muted">{p.description}</p>
              <div className="tags">
                {p.tags.map(t => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;


