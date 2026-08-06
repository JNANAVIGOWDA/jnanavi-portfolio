import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiBook, FiCalendar, FiMapPin, FiStar } from 'react-icons/fi';

const education = [
  {
    degree: 'Master of Computer Applications',
    short: 'MCA',
    institution: 'Atria Institute of Technology',
    location: 'Hebbal, Bengaluru',
    period: '2024 – June 2026',
    gpa: '8.7 / 10',
    highlights: [
      'Specialized in Full Stack Web Development & Software Engineering',
      'Hands-on projects using Python, Django, React, MySQL',
      'Completed internship at Edutainer during final semester',
    ],
    color: '#8EB69B',
    gradient: 'linear-gradient(135deg, rgba(35,83,71,0.4), rgba(22,56,50,0.2))',
  },
  {
    degree: 'Bachelor of Computer Applications',
    short: 'BCA',
    institution: 'Sahyadri Science College',
    location: 'Shivamogga, Karnataka',
    period: '2021 – Aug 2024',
    gpa: '8.2 / 10',
    highlights: [
      'Strong foundation in Computer Science fundamentals',
      'PHP & MySQL internship at Innovant IT Solutions',
      'Coursework in DBMS, Algorithms, OOP, Operating Systems',
    ],
    color: '#DAF1DE',
    gradient: 'linear-gradient(135deg, rgba(22,56,50,0.4), rgba(11,43,38,0.2))',
  },
];

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="education" style={{ background: 'rgba(11,43,38,0.2)' }}>
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          <p className="section-label">Academic</p>
          <h2 className="section-title">My <span>Education</span></h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 32 }}>
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="glass-card"
              style={{ padding: '36px', position: 'relative', overflow: 'hidden' }}
            >
              {/* Background gradient */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: edu.gradient,
                pointerEvents: 'none',
              }} />

              {/* Degree badge */}
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 16px',
                  background: `${edu.color}20`,
                  border: `1px solid ${edu.color}40`,
                  borderRadius: 40,
                  marginBottom: 20,
                }}>
                  <FiBook size={12} style={{ color: edu.color }} />
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: edu.color,
                    letterSpacing: '0.08em',
                    fontWeight: 500,
                  }}>
                    {edu.short}
                  </span>
                </div>

                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: 'var(--c-lightest)',
                  marginBottom: 6,
                  lineHeight: 1.3,
                }}>
                  {edu.degree}
                </h3>

                <p style={{ fontWeight: 600, color: edu.color, fontSize: '1rem', marginBottom: 16 }}>
                  {edu.institution}
                </p>

                {/* Meta info */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    <FiMapPin size={12} />
                    {edu.location}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    <FiCalendar size={12} />
                    {edu.period}
                  </div>
                </div>

                {/* GPA */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 20px',
                  background: `${edu.color}15`,
                  border: `1px solid ${edu.color}25`,
                  borderRadius: 12,
                  marginBottom: 24,
                }}>
                  <FiStar size={14} style={{ color: edu.color }} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>GPA</span>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    color: edu.color,
                    marginLeft: 4,
                  }}>
                    {edu.gpa}
                  </span>
                </div>

                {/* Highlights */}
                <ul style={{ listStyle: 'none' }}>
                  {edu.highlights.map((h, hi) => (
                    <li key={hi} style={{
                      display: 'flex',
                      gap: 8,
                      color: 'var(--text-muted)',
                      fontSize: '0.85rem',
                      lineHeight: 1.6,
                      marginBottom: 8,
                    }}>
                      <span style={{ color: edu.color, flexShrink: 0 }}>▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
