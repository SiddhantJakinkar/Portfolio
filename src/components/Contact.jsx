import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  
  const onSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('');

    // Basic validation
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('Please fill in all fields.');
      setIsSubmitting(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setStatus('Please enter a valid email address.');
      setIsSubmitting(false);
      return;
    }

    try {
      // For now, we'll simulate a successful submission
      // In production, replace this with your actual backend endpoint
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setStatus('Thank you! Your message has been sent successfully. I\'ll get back to you soon.');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus('Sorry, there was an error sending your message. Please try again or contact me directly via email.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.h2 
          className="section__title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          Contact
        </motion.h2>
        <div className="grid grid--2">
          <motion.form 
            className="card form" 
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            whileHover={{ 
              y: -5,
              transition: { duration: 0.2 }
            }}
          >
            <label>
              <span>Name</span>
              <input name="name" value={form.name} onChange={onChange} required />
            </label>
            <label>
              <span>Email</span>
              <input type="email" name="email" value={form.email} onChange={onChange} required />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="4" value={form.message} onChange={onChange} required />
            </label>
            <motion.button 
              className="btn btn--primary" 
              type="submit"
              disabled={isSubmitting}
              whileHover={!isSubmitting ? { scale: 1.05 } : {}}
              whileTap={!isSubmitting ? { scale: 0.95 } : {}}
              transition={{ duration: 0.2 }}
              style={{ 
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? 'not-allowed' : 'pointer'
              }}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </motion.button>
            {status && (
              <motion.p 
                className={`small ${status.includes('Thank you') ? 'success' : 'error'}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {status}
              </motion.p>
            )}
          </motion.form>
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
            <p>Prefer email?</p>
            <motion.a 
              className="btn btn--ghost" 
              href="mailto:jakinkarsiddhant03@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              jakinkarsiddhant03@gmail.com
            </motion.a>
            <p className="muted small">Or reach out directly via social media:</p>
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="btn btn--ghost btn--small">
                LinkedIn
              </a>
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="btn btn--ghost btn--small">
                GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;


