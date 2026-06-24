import React, { useState } from 'react';
import Button from '../components/Button';
import '../styles/App.css';

const contactInfo = [
  { icon: '📧', label: 'Email',    value: 'hello@reactapp.dev' },
  { icon: '🐙', label: 'GitHub',   value: 'github.com/reactapp' },
  { icon: '🔗', label: 'LinkedIn', value: 'linkedin.com/in/reactapp' },
  { icon: '📍', label: 'Location', value: 'India 🇮🇳'           },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    // Simulate sending
    setTimeout(() => setSent(true), 600);
  };

  return (
    <main className="page">
      <h1 className="section-title">Contact</h1>
      <p className="section-sub">Let's build something great together.</p>
      <div className="divider" />

      {/* ── Info cards ───────────────────────── */}
      <div className="cards-grid" style={{ maxWidth: 900, margin: '0 auto 2rem' }}>
        {contactInfo.map(({ icon, label, value }) => (
          <div className="card" key={label} style={{ textAlign: 'center' }}>
            <div className="card__icon">{icon}</div>
            <h3 className="card__title">{label}</h3>
            <p className="card__text">{value}</p>
          </div>
        ))}
      </div>

      {/* ── Form ─────────────────────────────── */}
      <div className="contact-wrapper">
        {sent ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎉</div>
            <h2 style={{ marginBottom: '0.6rem', fontSize: '1.5rem', fontWeight: 800 }}>
              Message Sent!
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Thanks for reaching out. I'll get back to you soon.
            </p>
            <Button variant="outline" onClick={() => { setSent(false); setForm({ name:'', email:'', subject:'', message:'' }); }}>
              Send Another
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.3rem', fontWeight: 700 }}>
              Send a Message
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name" name="name" type="text" placeholder="John Doe"
                  value={form.name} onChange={handleChange} required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email" name="email" type="email" placeholder="john@example.com"
                  value={form.email} onChange={handleChange} required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject" name="subject" type="text" placeholder="Project inquiry..."
                value={form.subject} onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message" name="message" placeholder="Tell me about your project..."
                value={form.message} onChange={handleChange} required
              />
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth>
              🚀 Send Message
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}
