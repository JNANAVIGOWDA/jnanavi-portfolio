import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const skillCategories = [
  {
    category: 'Programming Languages',
    emoji: '⌨️',
    skills: ['Python', 'JavaScript (ES6+)', 'PHP', 'Java', 'SQL'],
  },
  {
    category: 'Frontend',
    emoji: '🎨',
    skills: ['React', 'HTML5', 'CSS3', 'Bootstrap 5', 'Responsive Web Design'],
  },
  {
    category: 'Backend',
    emoji: '⚙️',
    skills: ['Django', 'Flask', 'PHP MVC', 'REST API', 'MVC Architecture', 'SDLC'],
  },
  {
    category: 'Database',
    emoji: '🗄️',
    skills: ['MySQL', 'Schema Design', 'CRUD Operations', 'SQL Joins', 'Query Optimization', 'Indexing'],
  },
  {
    category: 'Tools & Platforms',
    emoji: '🛠️',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'JIRA', 'Linux/Unix', 'XAMPP', 'Docker (Fundamentals)', 'Power BI', 'MongoDB'],
  },
  {
    category: 'Practices',
    emoji: '📋',
    skills: ['Agile/Scrum', 'REST API Design', 'Role-Based Access Control', 'Session Management', 'Code Reviews', 'Feature Branching'],
  },
];

function SkillPill({ skill, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.35, delay }}
      whileHover={{ scale: 1.05, borderColor: 'rgba(142,182,155,0.5)' }}
      style={{
        display: 'inline-block',
        padding: '7px 14px',
        background: 'rgba(35,83,71,0.3)',
        border: '1px solid rgba(142,182,155,0.15)',
        borderRadius: 40,
        fontSize: '0.82rem',
        color: 'var(--c-lightest)',
        fontFamily: 'var(--font-mono)',
        letterSpacing: '0.02em',
        cursor: 'default',
        transition: 'all 0.3s',
      }}
    >
      {skill}
    </motion.span>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" style={{ background: 'rgba(11,43,38,0.2)' }}>
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <p className="section-label" style={{ justifyContent: 'center' }}>
            <span style={{ width: 32, height: 1, background: 'var(--c-light)', display: 'block' }} />
            Technical Skills
            <span style={{ width: 32, height: 1, background: 'var(--c-light)', display: 'block' }} />
          </p>
          <h2 className="section-title">The <span>Tools</span> I Work With</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 500, margin: '0 auto', fontSize: '0.95rem' }}>
            A versatile skill set spanning the full development lifecycle — from UI to database.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 24,
        }}>
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card"
              style={{ padding: '28px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                <span style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: 'rgba(35,83,71,0.5)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.1rem',
                }}>
                  {cat.emoji}
                </span>
                <h3 style={{
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  color: 'var(--c-light)',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}>
                  {cat.category}
                </h3>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {cat.skills.map((skill, si) => (
                  <SkillPill key={skill} skill={skill} delay={ci * 0.06 + si * 0.04} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
