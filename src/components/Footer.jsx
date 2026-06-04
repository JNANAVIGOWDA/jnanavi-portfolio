import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { icon: <FiGithub />, href: 'https://github.com/JNANAVIGOWDA', label: 'GitHub' },
  { icon: <FiLinkedin />, href: 'https://www.linkedin.com/in/jnanavi-n-gowda-40b038310/', label: 'LinkedIn' },
  { icon: <FiMail />, href: 'mailto:jnanavingowda12@gmail.com', label: 'Email' },
];

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(142,182,155,0.1)',
      background: 'var(--c-dark)',
      padding: '60px 0 32px',
    }}>
      <div className="container">
        {/* Top row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          gap: 48,
          alignItems: 'start',
          marginBottom: 48,
        }}
          className="footer-grid">
          {/* Brand */}
          <div>
            <a href="#hero" style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.8rem',
              fontWeight: 700,
              color: 'var(--c-lightest)',
              display: 'block',
              marginBottom: 12,
            }}>
              JN<span style={{ color: 'var(--c-light)' }}>.</span>
            </a>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.7, maxWidth: 260 }}>
              MCA Graduate & Software Developer from Bengaluru, building full-stack web solutions with Python, Django, and React.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--c-light)',
              marginBottom: 20,
            }}>
              Navigation
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4, color: 'var(--c-lightest)' }}
                    style={{
                      fontSize: '0.88rem',
                      color: 'var(--text-muted)',
                      transition: 'color 0.3s',
                    }}
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Resume */}
          <div style={{ textAlign: 'right' }}>
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--c-light)',
              marginBottom: 20,
            }}>
              Connect
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginBottom: 20 }}>
              {socials.map(({ icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  title={label}
                  whileHover={{ y: -3, color: 'var(--c-lightest)' }}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: 'rgba(35,83,71,0.3)',
                    border: '1px solid rgba(142,182,155,0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--c-light)',
                    fontSize: '1rem',
                    transition: 'all 0.3s',
                  }}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
            <motion.a
              href="/Jnanavi_Resume.pdf"
              download
              whileHover={{ scale: 1.04 }}
              className="btn-primary"
              style={{ fontSize: '0.82rem', padding: '10px 20px' }}
            >
              Download Resume
            </motion.a>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: 'rgba(142,182,155,0.08)', marginBottom: 28 }} />

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
            © {new Date().getFullYear()} Jnanavi N N. All rights reserved.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: 4 }}>
            Built with <FiHeart style={{ color: 'var(--c-light)', fontSize: '0.7rem' }} /> using React + Vite
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .footer-grid > div:last-child { text-align: left !important; }
          .footer-grid > div:last-child > div { justify-content: flex-start !important; }
        }
      `}</style>
    </footer>
  );
}
