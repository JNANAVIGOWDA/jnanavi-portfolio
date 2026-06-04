import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';

const experiences = [
  {
    title: 'Web Development Intern',
    company: 'Edutainer',
    location: 'Bangalore, India',
    period: 'Feb 2026 – May 2026',
    type: 'Internship',
    color: '#8EB69B',
    achievements: [
      'Engineered 10+ responsive, cross-browser web pages using HTML5, CSS3, and JavaScript (ES6+) within agile sprint cycles, improving UI consistency and reducing page-level defects by 40%.',
      'Collaborated in a 4-member development team using Git feature branches, GitHub pull requests, and code reviews — demonstrating strong teamwork and proactive communication.',
      'Implemented adaptive CSS layouts ensuring pixel-accurate rendering across Chrome, Firefox, and Safari, boosting page stability by 35%.',
      'Translated wireframes and design specifications into accessible, responsive web interfaces while following SDLC best practices and meeting sprint delivery targets consistently.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Git', 'GitHub', 'Agile/Scrum'],
  },
  {
    title: 'PHP Intern',
    company: 'Innovant IT Solutions',
    location: 'Shivamogga, India',
    period: 'Jun 2024 – Jul 2024',
    type: 'Internship',
    color: '#DAF1DE',
    achievements: [
      'Designed and developed 5+ full-stack web application modules using Python, PHP, Django, and MySQL with MVC architecture, implementing CRUD operations with clean, maintainable code.',
      'Built and integrated REST API endpoints for form processing and data handling, connecting frontend inputs to MySQL backend with 100% data accuracy across all modules.',
      'Optimized SQL queries using indexing and structured joins, improving data retrieval performance across high-frequency application operations.',
      'Managed codebase on GitHub using feature branches and pull requests, contributing to clean version control workflow within team sprint cycles.',
    ],
    stack: ['Python', 'PHP', 'Django', 'MySQL', 'REST API', 'MVC', 'GitHub'],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="experience">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          <p className="section-label">Career</p>
          <h2 className="section-title">Professional <span>Experience</span></h2>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: 40 }}>
          {/* Vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: 2,
              background: 'linear-gradient(to bottom, var(--c-mid), var(--c-light), transparent)',
              transformOrigin: 'top',
              borderRadius: 2,
            }}
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.2 }}
              style={{ position: 'relative', marginBottom: i < experiences.length - 1 ? 48 : 0 }}
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.2 }}
                style={{
                  position: 'absolute',
                  left: -48,
                  top: 24,
                  width: 16,
                  height: 16,
                  borderRadius: '50%',
                  background: exp.color,
                  border: '3px solid var(--c-darkest)',
                  boxShadow: `0 0 12px ${exp.color}50`,
                  zIndex: 1,
                }}
              />

              <motion.div
                whileHover={{ x: 4 }}
                className="glass-card"
                style={{ padding: '32px' }}
              >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 20 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <span style={{
                        padding: '3px 10px',
                        background: 'rgba(35,83,71,0.5)',
                        border: '1px solid rgba(142,182,155,0.2)',
                        borderRadius: 40,
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--c-light)',
                        letterSpacing: '0.08em',
                      }}>
                        {exp.type}
                      </span>
                    </div>
                    <h3 style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.4rem',
                      fontWeight: 600,
                      color: 'var(--c-lightest)',
                      marginBottom: 4,
                    }}>
                      {exp.title}
                    </h3>
                    <p style={{ fontWeight: 600, color: exp.color, fontSize: '1rem' }}>{exp.company}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: 4 }}>
                      <FiCalendar size={12} />
                      {exp.period}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                      <FiMapPin size={12} />
                      {exp.location}
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                <ul style={{ listStyle: 'none', marginBottom: 24 }}>
                  {exp.achievements.map((a, ai) => (
                    <li key={ai} style={{
                      display: 'flex',
                      gap: 10,
                      color: 'var(--text-muted)',
                      fontSize: '0.9rem',
                      lineHeight: 1.7,
                      marginBottom: 10,
                    }}>
                      <span style={{ color: 'var(--c-light)', flexShrink: 0, marginTop: 5 }}>▸</span>
                      {a}
                    </li>
                  ))}
                </ul>

                {/* Stack */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {exp.stack.map((s) => (
                    <span key={s} style={{
                      padding: '4px 12px',
                      background: 'rgba(22,56,50,0.6)',
                      border: '1px solid rgba(142,182,155,0.15)',
                      borderRadius: 40,
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--c-light)',
                    }}>
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
