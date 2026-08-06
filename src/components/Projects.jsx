import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiChevronDown, FiChevronUp } from 'react-icons/fi';

const projects = [
  {
    title: 'AI-Driven Smart Quiz & Certification System',
    tagline: 'Automated evaluation, dynamic scoring & PDF certificates',
    description: 'A full-stack web application built on Django MVC with MySQL, featuring automated answer evaluation, dynamic result calculation, and PDF certificate generation for quiz completions.',
    highlights: [
      'Architected Django MVC pattern with MySQL database for automated answer evaluation and dynamic result calculation',
      'Designed and exposed REST API endpoints for quiz submission, user session handling, and result retrieval integrated with JavaScript frontend via Fetch API',
      'Implemented PDF certificate generation pipeline triggered automatically on quiz completion',
      'Managed full project lifecycle on GitHub with feature branching, incremental commits, and versioned releases',
    ],
    tech: ['Python', 'Django', 'REST API', 'JavaScript', 'HTML5', 'CSS3', 'MySQL'],
    github: 'https://github.com/JNANAVIGOWDA',
    accent: '#8EB69B',
    icon: '🧠',
  },
  {
  title: 'Enterprise E-Commerce Data Analytics & Forecasting System',
  tagline: 'Business intelligence dashboard with AI-powered sales forecasting',
  description: 'An enterprise-grade analytics platform built with Streamlit that analyzes over 54,000 sales transactions, delivering interactive dashboards, customer insights, and 90-day sales forecasting for strategic business decisions.',
  highlights: [
    'Built an interactive business intelligence dashboard using Streamlit with dynamic KPI visualizations and executive-level reporting',
    'Performed data cleaning, exploratory data analysis (EDA), RFM customer segmentation, cohort analysis, and market basket analysis to uncover actionable business insights',
    'Developed 90-day sales forecasting models using Scikit-learn and integrated SQLite with SQLAlchemy for efficient data management',
    'Automated Excel report generation using OpenPyXL and PDF report creation using FPDF2 for business stakeholders',
  ],
  tech: [
    'Python','Streamlit','Pandas',NumPy','Plotly','SQLite', 'SQLAlchemy','Scikit-learn','OpenPyXL', 'FPDF2'],
  github: 'https://github.com/JNANAVIGOWDA',
  accent: '#4F8EF7',
  icon: '📊',
},
  {
  title: 'Smart Developer Portfolio Builder & Analyzer',
  tagline: 'GitHub-powered portfolio automation & coding analytics',
  description: 'A full-stack application that automatically fetches GitHub repositories and developer activity to generate a professional portfolio with real-time coding statistics and repository insights.',
  highlights: [
    'Integrated the GitHub REST API to automatically retrieve repositories, contribution data, and developer activity',
    'Designed robust data extraction, transformation, and storage workflows using PHP, Python, and MySQL',
    'Built dynamic PHP-powered portfolio pages with JavaScript-based filtering, repository search, and interactive analytics',
    'Implemented automated portfolio generation to showcase coding statistics, featured projects, and GitHub activity in real time',
  ],
  tech: [
    'PHP','Python','MySQL',JavaScript',GitHub REST API'],
  github: 'https://github.com/JNANAVIGOWDA',
  accent: '#F4A261',
  icon: '💻',
},
  {
    title: 'Hospital Management System',
    tagline: 'Multi-role web app for doctors and patients',
    description: 'A comprehensive hospital management platform built with PHP MVC architecture supporting two roles — doctors and patients — with appointment booking, prescription management, and secure session authentication.',
    highlights: [
      'Built multi-role web application for doctors and patients using PHP MVC — implemented secure session-based authentication, appointment booking, and prescription management',
      'Designed responsive Bootstrap 5 UI with role-based page rendering and backend-enforced access control',
      'Comprehensively tested across mobile and desktop viewports for consistency',
      'Structured MySQL schema with relational tables, foreign key constraints, and optimized joins for complex patient and appointment queries',
    ],
    tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
    github: 'https://github.com/JNANAVIGOWDA',
    accent: '#DAF1DE',
    icon: '🏥',
  },
  {
    title: 'Student Attendance Management System',
    tagline: 'Secure role-based attendance tracking',
    description: 'A role-based attendance tracking web application with secure teacher/student login, server-side session management, and parameterized SQL queries to prevent injection attacks.',
    highlights: [
      'Developed role-based attendance tracking with secure teacher/student login and server-side session management',
      'Implemented parameterized SQL queries throughout to prevent SQL injection attacks',
      'Structured MySQL queries for real-time attendance recording and retrieval',
      'Validated across 10+ edge cases for correctness and performance optimization',
    ],
    tech: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
    github: 'https://github.com/JNANAVIGOWDA',
    accent: '#235347',
    icon: '📋',
  },
];

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      style={{ position: 'relative' }}
    >
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="glass-card"
        style={{ padding: '36px', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}
      >
        {/* Background accent */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${project.accent}15 0%, transparent 70%)`,
          pointerEvents: 'none',
        }} />

        {/* Top bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <span style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            background: `${project.accent}20`,
            border: `1px solid ${project.accent}30`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.4rem',
          }}>
            {project.icon}
          </span>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.1, color: 'var(--c-lightest)' }}
            style={{
              color: 'var(--c-light)',
              fontSize: '1.2rem',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <FiGithub />
          </motion.a>
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.25rem',
          fontWeight: 600,
          color: 'var(--c-lightest)',
          marginBottom: 8,
          lineHeight: 1.3,
        }}>
          {project.title}
        </h3>

        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: project.accent, marginBottom: 16, letterSpacing: '0.02em' }}>
          {project.tagline}
        </p>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.8, marginBottom: 20, flexGrow: 1 }}>
          {project.description}
        </p>

        {/* Expandable highlights */}
        <AnimatePresence>
          {expanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              style={{ listStyle: 'none', marginBottom: 20, overflow: 'hidden' }}
            >
              {project.highlights.map((h, i) => (
                <li key={i} style={{
                  display: 'flex',
                  gap: 8,
                  color: 'var(--text-muted)',
                  fontSize: '0.82rem',
                  lineHeight: 1.6,
                  marginBottom: 8,
                }}>
                  <span style={{ color: project.accent, flexShrink: 0 }}>▸</span>
                  {h}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        {/* Tech stack */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
          {project.tech.map((t) => (
            <span key={t} style={{
              padding: '4px 10px',
              background: `${project.accent}15`,
              border: `1px solid ${project.accent}25`,
              borderRadius: 40,
              fontSize: '0.72rem',
              fontFamily: 'var(--font-mono)',
              color: project.accent,
            }}>
              {t}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="btn-outline"
            style={{ fontSize: '0.8rem', padding: '9px 18px' }}
          >
            <FiGithub /> GitHub
          </motion.a>
          <button
            onClick={() => setExpanded(!expanded)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              background: 'none',
              color: 'var(--text-muted)',
              fontSize: '0.78rem',
              fontFamily: 'var(--font-mono)',
              cursor: 'pointer',
              transition: 'color 0.3s',
            }}
          >
            {expanded ? <><FiChevronUp /> Less</> : <><FiChevronDown /> Details</>}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" style={{ background: 'rgba(11,43,38,0.2)' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 500, fontSize: '0.95rem' }}>
            End-to-end applications demonstrating full-stack capability — from database design to responsive UI.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 28,
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{ textAlign: 'center', marginTop: 56 }}
        >
          <p style={{ color: 'var(--text-muted)', marginBottom: 16, fontSize: '0.9rem' }}>
            More projects on GitHub
          </p>
          <motion.a
            href="https://github.com/JNANAVIGOWDA"
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary"
          >
            <FiGithub /> View GitHub Profile
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
