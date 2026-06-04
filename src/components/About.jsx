import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCode, FiLayers, FiTrendingUp, FiUser } from 'react-icons/fi';

const highlights = [
  { icon: <FiCode />, label: 'Full Stack', desc: 'Python, Django, React, REST APIs' },
  { icon: <FiLayers />, label: 'MCA Graduate', desc: 'GPA 8.5 · Atria Institute of Technology' },
  { icon: <FiTrendingUp />, label: 'Data Analytics', desc: 'SQL, Power BI, Business Analytics' },
  { icon: <FiUser />, label: 'Team Player', desc: 'Agile/Scrum, Git workflows, Code Reviews' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" ref={ref}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}
          className="about-grid">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <p className="section-label">About Me</p>
              <h2 className="section-title">Crafting Code with <span>Purpose</span></h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 }}
              style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: 20, fontSize: '1rem' }}
            >
              I'm an MCA graduate from Atria Institute of Technology, Bengaluru with a deep passion for building scalable, well-engineered software. My expertise spans full-stack web development — from crafting pixel-perfect frontends with React to architecting robust backends with Django and REST APIs.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              style={{ color: 'var(--text-muted)', lineHeight: 1.9, marginBottom: 32, fontSize: '1rem' }}
            >
              Through two internships and a portfolio of end-to-end projects, I've developed hands-on experience with real-world software engineering practices — including agile workflows, version control, SQL optimization, and role-based security. I thrive in collaborative environments and am eager to contribute to impactful engineering teams.
            </motion.p>

            {/* Career objective callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="glass-card"
              style={{ padding: '24px', borderLeft: '3px solid var(--c-light)' }}
            >
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1rem',
                color: 'var(--c-lightest)',
                fontStyle: 'italic',
                lineHeight: 1.8,
              }}>
                "Seeking roles as Software Developer, Full Stack Developer, Python Developer, Web Developer, Data Analyst, or Associate Software Engineer — where I can contribute meaningfully from day one."
              </p>
            </motion.div>
          </div>

          {/* Right: Highlight cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-card"
                style={{ padding: '28px 24px' }}
              >
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: 'rgba(35,83,71,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--c-light)',
                  fontSize: '1.2rem',
                  marginBottom: 16,
                }}>
                  {h.icon}
                </div>
                <div style={{ fontWeight: 600, color: 'var(--c-lightest)', marginBottom: 6, fontSize: '0.95rem' }}>{h.label}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{h.desc}</div>
              </motion.div>
            ))}

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="glass-card"
              style={{ padding: '28px 24px', gridColumn: '1 / -1', display: 'flex', gap: '40px', justifyContent: 'space-around' }}
            >
              {[
                { num: '3+', label: 'Projects Built' },
                { num: '2', label: 'Internships' },
                { num: '8+', label: 'Certifications' },
                { num: '8.5', label: 'MCA GPA' },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: 'var(--c-light)',
                    lineHeight: 1,
                    marginBottom: 4,
                  }}>{s.num}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
