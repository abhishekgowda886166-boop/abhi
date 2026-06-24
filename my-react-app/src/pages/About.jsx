import React from 'react';
import Button from '../components/Button';
import '../styles/App.css';

const skills = [
  'React', 'JavaScript', 'CSS3', 'HTML5',
  'Vite', 'Node.js', 'Git', 'REST APIs',
  'Responsive Design', 'Component Architecture',
];

const timeline = [
  { year: '2021', event: 'Started learning web development.' },
  { year: '2022', event: 'Built first full-stack project.' },
  { year: '2023', event: 'Specialized in React & modern frontend.' },
  { year: '2024', event: 'Contributing to open-source projects.' },
];

export default function About() {
  return (
    <main className="page">
      <h1 className="section-title">About Me</h1>
      <p className="section-sub">The story behind the code.</p>
      <div className="divider" />

      {/* ── About grid ───────────────────────── */}
      <div className="about-grid">
        <div className="about-img">👨‍💻</div>

        <div className="about-text">
          <h2>Hi, I'm a React Developer</h2>
          <p>
            I'm passionate about crafting beautiful, fast, and accessible web
            experiences. I love turning complex problems into clean, elegant
            solutions using modern JavaScript and React.
          </p>
          <p>
            This project demonstrates a scalable React folder structure — with
            reusable components, page-level routing, global styles, and a
            polished design system.
          </p>
          <div className="skills-list">
            {skills.map((s) => (
              <span className="skill-tag" key={s}>{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Timeline ─────────────────────────── */}
      <section style={{ marginTop: '4rem' }}>
        <h2 className="section-title">Timeline</h2>
        <div className="divider" />
        <div className="timeline">
          {timeline.map(({ year, event }) => (
            <div className="timeline__item" key={year}>
              <span className="timeline__year">{year}</span>
              <div className="timeline__dot" />
              <p className="timeline__event">{event}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────── */}
      <section style={{ textAlign: 'center', marginTop: '4rem' }}>
        <h2 style={{ marginBottom: '0.8rem', fontSize: '1.6rem', fontWeight: 800 }}>
          Want to collaborate?
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          I'm always open to exciting new projects.
        </p>
        <Button variant="primary" size="lg" onClick={() => (window.location.href = '/contact')}>
          Let's Talk
        </Button>
      </section>
    </main>
  );
}
