import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiAward } from 'react-icons/fi';

const certifications = [
  {
    title: 'Hands-On Web Development with JavaScript',
    issuer: 'Infosys Springboard',
    year: '2025',
    icon: '🌐',
    color: '#8EB69B',
  },
  {
    title: 'Python for Data Science',
    issuer: 'Infosys Springboard',
    year: '2025',
    icon: '🐍',
    color: '#DAF1DE',
  },
  {
    title: 'HTML and Java',
    issuer: 'EduPyramids / IIT Bombay',
    year: '2025',
    icon: '☕',
    color: '#8EB69B',
  },
  {
    title: 'MongoDB Querying',
    issuer: 'Infosys Springboard',
    year: '2025',
    icon: '🍃',
    color: '#DAF1DE',
  },
  {
    title: 'Google Cloud Computing Foundations',
    issuer: 'VTU MOOC',
    year: '2026',
    icon: '☁️',
    color: '#8EB69B',
  },
  {
    title: 'Artificial Intelligence in Real World',
    issuer: 'UpGrad',
    year: '2025',
    icon: '🤖',
    color: '#DAF1DE',
  },
  {
    title: 'Business Analytics with Excel',
    issuer: 'Simplilearn',
    year: '2025',
    icon: '📊',
    color: '#8EB69B',
  },
  {
    title: 'Power BI for Beginners',
    issuer: 'Simplilearn',
    year: '2025',
    icon: '📈',
    color: '#DAF1DE',
  },
];

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="certifications">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          <p className="section-label">Credentials</p>
          <h2 className="section-title">Certifications & <span>Learning</span></h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 480, fontSize: '0.95rem' }}>
            Continuous learning across web development, data science, cloud, and analytics.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 20,
        }}>
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card"
              style={{ padding: '24px', display: 'flex', gap: 16, alignItems: 'flex-start', position: 'relative', overflow: 'hidden' }}
            >
              {/* Glow accent */}
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: 80,
                height: 80,
                background: `radial-gradient(circle, ${cert.color}15 0%, transparent 70%)`,
                pointerEvents: 'none',
              }} />

              <div style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: `${cert.color}20`,
                border: `1px solid ${cert.color}30`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                flexShrink: 0,
              }}>
                {cert.icon}
              </div>

              <div>
                <h4 style={{
                  fontWeight: 600,
                  color: 'var(--c-lightest)',
                  fontSize: '0.88rem',
                  lineHeight: 1.4,
                  marginBottom: 6,
                }}>
                  {cert.title}
                </h4>
                <p style={{ fontSize: '0.78rem', color: cert.color, marginBottom: 4, fontFamily: 'var(--font-mono)' }}>
                  {cert.issuer}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <FiAward size={10} style={{ color: 'var(--text-muted)' }} />
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{cert.year}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{
            marginTop: 48,
            padding: '24px 32px',
            background: 'rgba(35,83,71,0.2)',
            border: '1px solid rgba(142,182,155,0.15)',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <div style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: 'rgba(142,182,155,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--c-light)',
            fontSize: '1.3rem',
            flexShrink: 0,
          }}>
            <FiAward />
          </div>
          <div>
            <div style={{ fontWeight: 600, color: 'var(--c-lightest)', marginBottom: 2 }}>8 Certifications Earned</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Spanning JavaScript, Python, Cloud Computing, AI, Data Analytics, and more — from Infosys, IIT Bombay, Google, UpGrad, and Simplilearn.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
