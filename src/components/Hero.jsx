import { motion } from 'framer-motion';
import { FiArrowDown, FiDownload, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] },
});

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 80,
      }}
    >
      {/* Ambient background blobs */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '10%',
            right: '10%',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(35,83,71,0.5) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{
            position: 'absolute',
            bottom: '15%',
            left: '5%',
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(22,56,50,0.6) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
        {/* Grid pattern overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(142,182,155,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(142,182,155,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: '60px',
          alignItems: 'center',
        }}
          className="hero-grid">

          {/* Text content */}
          <div>
            <motion.div {...fadeUp(0.2)} style={{ marginBottom: 20 }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--c-light)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}>
                <span style={{ width: 32, height: 1, background: 'var(--c-light)', display: 'block' }} />
                Available for opportunities
                <span style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: '#8EB69B',
                  boxShadow: '0 0 8px #8EB69B',
                  animation: 'pulse 2s infinite',
                }} />
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.3)} style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.8rem, 6vw, 5rem)',
              fontWeight: 700,
              lineHeight: 1.05,
              color: 'var(--c-lightest)',
              marginBottom: 8,
              letterSpacing: '-0.02em',
            }}>
              Jnanavi
            </motion.h1>
            <motion.h1 {...fadeUp(0.35)} style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.8rem, 6vw, 5rem)',
              fontWeight: 700,
              lineHeight: 1.05,
              color: 'var(--c-light)',
              marginBottom: 24,
              fontStyle: 'italic',
              letterSpacing: '-0.02em',
            }}>
              N N
            </motion.h1>

            <motion.div {...fadeUp(0.4)} style={{ marginBottom: 12 }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '1rem',
                color: 'var(--c-light)',
                letterSpacing: '0.05em',
              }}>
                &lt; Software Developer /&gt;
              </span>
            </motion.div>

            <motion.p {...fadeUp(0.45)} style={{
              fontSize: '1.1rem',
              color: 'var(--text-muted)',
              maxWidth: 520,
              lineHeight: 1.8,
              marginBottom: 40,
              fontWeight: 300,
            }}>
              MCA graduate passionate about building elegant, full-stack web solutions.
              Bridging Python, Django, React & data to craft products that make an impact.
            </motion.p>

            {/* Role tags */}
            <motion.div {...fadeUp(0.5)} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 40 }}>
              {['Full Stack Dev', 'Python Dev', 'Web Developer', 'Data Analyst', 'React Dev'].map((role) => (
                <span key={role} style={{
                  padding: '6px 14px',
                  background: 'rgba(35,83,71,0.4)',
                  border: '1px solid rgba(142,182,155,0.2)',
                  borderRadius: 40,
                  fontSize: '0.78rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--c-light)',
                  letterSpacing: '0.03em',
                }}>
                  {role}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div {...fadeUp(0.55)} style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 48 }}>
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary"
              >
                <FiArrowDown /> View Projects
              </motion.a>
              <motion.a
                href="/Jnanavi_Resume.pdf"
                download
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn-outline"
              >
                <FiDownload /> Download Resume
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn-outline"
              >
                <FiMail /> Contact Me
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div {...fadeUp(0.6)} style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em' }}>FIND ME ON</span>
              {[
                { icon: <FiGithub />, href: 'https://github.com/JNANAVIGOWDA', label: 'GitHub' },
                { icon: <FiLinkedin />, href: 'https://www.linkedin.com/in/jnanavi-n-gowda-40b038310/', label: 'LinkedIn' },
                { icon: <FiMail />, href: 'mailto:jnanavingowda12@gmail.com', label: 'Email' },
              ].map(({ icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -3, color: 'var(--c-lightest)' }}
                  title={label}
                  style={{
                    color: 'var(--c-light)',
                    fontSize: '1.25rem',
                    display: 'flex',
                    transition: 'color 0.3s',
                  }}
                >
                  {icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
            style={{ position: 'relative' }}
            className="hero-photo-wrap"
          >
            {/* Outer glow ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: -6,
                borderRadius: '50%',
                background: 'conic-gradient(from 0deg, #051F20, #235347, #8EB69B, #235347, #051F20)',
                zIndex: 0,
              }}
            />
            {/* Pulse ring */}
            <motion.div
              animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                inset: -20,
                borderRadius: '50%',
                border: '1px solid rgba(142,182,155,0.3)',
                zIndex: 0,
              }}
            />
            {/* Photo container */}
            <div style={{
              position: 'relative',
              width: 280,
              height: 280,
              borderRadius: '50%',
              overflow: 'hidden',
              border: '4px solid var(--c-dark)',
              zIndex: 1,
            }}>
              <img
                src="/profile.jpg"
                alt="Jnanavi N N"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
              />
            </div>
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              style={{
                position: 'absolute',
                bottom: 10,
                right: -20,
                background: 'var(--c-mid)',
                border: '1px solid rgba(142,182,155,0.3)',
                borderRadius: 12,
                padding: '8px 14px',
                backdropFilter: 'blur(10px)',
                zIndex: 2,
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--c-light)', marginBottom: 2 }}>EXPERIENCE</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--c-lightest)', fontWeight: 600 }}>2 Internships</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'absolute',
          bottom: 40,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.2em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ color: 'var(--c-light)', fontSize: '1.2rem' }}
        >
          <FiArrowDown />
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .hero-photo-wrap { display: flex; justify-content: center; order: -1; }
          .hero-photo-wrap > div { width: 200px !important; height: 200px !important; }
        }
      `}</style>
    </section>
  );
}
