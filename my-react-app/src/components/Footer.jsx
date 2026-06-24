import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        {/* Brand */}
        <div className="footer__brand">
          <span className="footer__logo">⚛</span>
          <p className="footer__tagline">
            Built with React &amp; Vite.<br />Clean structure. Beautiful UI.
          </p>
        </div>

        {/* Links */}
        <div className="footer__col">
          <h4 className="footer__heading">Pages</h4>
          <ul className="footer__list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Tech */}
        <div className="footer__col">
          <h4 className="footer__heading">Tech Stack</h4>
          <ul className="footer__list">
            <li>React 18</li>
            <li>React Router v6</li>
            <li>Vite</li>
            <li>Vanilla CSS</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {year} ReactApp. Made with ❤️ and React.</p>
      </div>
    </footer>
  );
}
