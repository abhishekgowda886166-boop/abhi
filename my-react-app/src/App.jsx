import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home    from './pages/Home';
import About   from './pages/About';
import Contact from './pages/Contact';
import './styles/App.css';

/* ── Timeline styles (used in About.jsx) ──── */
const style = `
  .timeline {
    position: relative;
    max-width: 600px;
    margin: 0 auto;
  }
  .timeline::before {
    content: '';
    position: absolute;
    left: 80px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(to bottom, var(--primary), var(--secondary));
    border-radius: 2px;
  }
  .timeline__item {
    display: grid;
    grid-template-columns: 70px 20px 1fr;
    gap: 0 1rem;
    align-items: center;
    margin-bottom: 2rem;
  }
  .timeline__year {
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--primary);
    text-align: right;
  }
  .timeline__dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--primary);
    box-shadow: 0 0 0 3px rgba(108,99,255,0.25);
    justify-self: center;
  }
  .timeline__event {
    font-size: 0.92rem;
    color: var(--text-muted);
    line-height: 1.6;
  }
`;

export default function App() {
  return (
    <>
      {/* Inject timeline styles globally */}
      <style>{style}</style>

      <Navbar />

      <Routes>
        <Route path="/"        element={<Home    />} />
        <Route path="/about"   element={<About   />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}
