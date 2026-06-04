import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend, FiMapPin } from 'react-icons/fi';

const contactInfo = [
  {
    icon: <FiMail />,
    label: 'Email',
    value: 'jnanavingowda12@gmail.com',
    href: 'mailto:jnanavingowda12@gmail.com',
    color: '#8EB69B',
  },
  {
    icon: <FiPhone />,
    label: 'Phone',
    value: '+91 7676715045',
    href: 'tel:+917676715045',
    color: '#DAF1DE',
  },
  {
    icon: <FiLinkedin />,
    label: 'LinkedIn',
    value: 'jnanavi-n-gowda',
    href: 'https://www.linkedin.com/in/jnanavi-n-gowda-40b038310/',
    color: '#8EB69B',
  },
  {
    icon: <FiGithub />,
    label: 'GitHub',
    value: 'JNANAVIGOWDA',
    href: 'https://github.com/JNANAVIGOWDA',
    color: '#DAF1DE',
  },
  {
    icon: <FiMapPin />,
    label: 'Location',
    value: 'Bengaluru, India',
    href: null,
    color: '#8EB69B',
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:jnanavingowda12@gmail.com?subject=${encodeURIComponent(formData.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
    window.open(mailtoLink);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 18px',
    background: 'rgba(22,56,50,0.4)',
    border: '1px solid rgba(142,182,155,0.15)',
    borderRadius: 12,
    color: 'var(--c-lightest)',
    fontSize: '0.9rem',
    fontFamily: 'var(--font-body)',
    outline: 'none',
    transition: 'border-color 0.3s',
  };

  return (
    <section id="contact">
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <p className="section-label" style={{ justifyContent: 'center' }}>
            <span style={{ width: 32, height: 1, background: 'var(--c-light)', display: 'block' }} />
            Get In Touch
            <span style={{ width: 32, height: 1, background: 'var(--c-light)', display: 'block' }} />
          </p>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto', fontSize: '0.95rem' }}>
            Open to Software Developer, Full Stack, Python, Web Developer, Data Analyst, and IT Fresher opportunities. Let's build something great together.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 48, alignItems: 'start' }}
          className="contact-grid">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              color: 'var(--c-lightest)',
              marginBottom: 8,
            }}>
              Say Hello 👋
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: 36, lineHeight: 1.8, fontSize: '0.9rem' }}>
              Whether you have a role in mind, a project to discuss, or just want to connect — my inbox is always open.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {contactInfo.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                >
                  {item.href ? (
                    <motion.a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      whileHover={{ x: 4 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                        padding: '14px 20px',
                        background: 'rgba(22,56,50,0.3)',
                        border: '1px solid rgba(142,182,155,0.12)',
                        borderRadius: 12,
                        transition: 'all 0.3s',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(142,182,155,0.35)';
                        e.currentTarget.style.background = 'rgba(35,83,71,0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(142,182,155,0.12)';
                        e.currentTarget.style.background = 'rgba(22,56,50,0.3)';
                      }}
                    >
                      <span style={{ color: item.color, fontSize: '1.1rem' }}>{item.icon}</span>
                      <div>
                        <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>{item.label}</div>
                        <div style={{ color: 'var(--c-lightest)', fontSize: '0.88rem' }}>{item.value}</div>
                      </div>
                    </motion.a>
                  ) : (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      padding: '14px 20px',
                      background: 'rgba(22,56,50,0.3)',
                      border: '1px solid rgba(142,182,155,0.12)',
                      borderRadius: 12,
                    }}>
                      <span style={{ color: item.color, fontSize: '1.1rem' }}>{item.icon}</span>
                      <div>
                        <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 2 }}>{item.label}</div>
                        <div style={{ color: 'var(--c-lightest)', fontSize: '0.88rem' }}>{item.value}</div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card"
            style={{ padding: '36px' }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--c-lightest)', marginBottom: 28 }}>
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(142,182,155,0.4)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(142,182,155,0.15)'}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>Email</label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = 'rgba(142,182,155,0.4)'}
                    onBlur={(e) => e.target.style.borderColor = 'rgba(142,182,155,0.15)'}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>Subject</label>
                <input
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Job opportunity / Project / Just saying hi"
                  style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = 'rgba(142,182,155,0.4)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(142,182,155,0.15)'}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or project..."
                  required
                  rows={5}
                  style={{ ...inputStyle, resize: 'vertical', minHeight: 140 }}
                  onFocus={(e) => e.target.style.borderColor = 'rgba(142,182,155,0.4)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(142,182,155,0.15)'}
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary"
                style={{ justifyContent: 'center', marginTop: 8 }}
              >
                {sent ? '✓ Opening Email Client...' : <><FiSend /> Send Message</>}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
