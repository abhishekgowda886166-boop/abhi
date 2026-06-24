import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import '../styles/App.css';

const features = [
  {
    icon: '⚛️',
    title: 'React 18',
    text: 'Built on the latest React with concurrent features, hooks, and fast rendering.',
  },
  {
    icon: '⚡',
    title: 'Vite Powered',
    text: 'Lightning-fast dev server and optimized production builds in milliseconds.',
  },
  {
    icon: '🗺️',
    title: 'React Router v6',
    text: 'Declarative, client-side routing with nested routes and active link states.',
  },
  {
    icon: '🎨',
    title: 'Vanilla CSS',
    text: 'A clean, custom design system with CSS variables, gradients, and animations.',
  },
  {
    icon: '📦',
    title: 'Modular Structure',
    text: 'Components, pages, styles, and assets are neatly separated for scalability.',
  },
  {
    icon: '📱',
    title: 'Responsive',
    text: 'Every layout adapts beautifully from mobile phones to ultrawide monitors.',
  },
];

export default function Home() {
  return (
    <main className="page">
      {/* ── Hero ─────────────────────────────── */}
      <section className="hero">
        <span className="hero__badge">⚛ React + Vite Starter</span>
        <h1 className="hero__title">
          Build Beautiful<br />React Apps Fast
        </h1>
        <p className="hero__sub">
          A complete project scaffold with components, routing, pages, and a
          stunning design system — ready to extend.
        </p>
        <div className="hero__actions">
          <Link to="/about">
            <Button variant="primary" size="lg">Explore About</Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" size="lg">Get in Touch</Button>
          </Link>
        </div>
      </section>

      {/* ── Features grid ────────────────────── */}
      <section>
        <h2 className="section-title">What's Inside</h2>
        <p className="section-sub">Everything you need to ship fast.</p>
        <div className="divider" />
        <div className="cards-grid">
          {features.map(({ icon, title, text }) => (
            <div className="card" key={title}>
              <div className="card__icon">{icon}</div>
              <h3 className="card__title">{title}</h3>
              <p className="card__text">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
