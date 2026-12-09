import React, { useState } from 'react';
import { Calendar, Globe } from 'lucide-react';
import { ACADEMY_EVENTS } from '../data/academy';
import Modal from './Modal';
import '../styles/Academy.css';

const CATEGORIES = ['All', 'Workshops', 'Fellowships', 'Competitions', 'Policy Labs'];

export default function Academy() {
  const [category, setCategory] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const filtered =
    category === 'All'
      ? ACADEMY_EVENTS
      : ACADEMY_EVENTS.filter((item) => item.category === category);

  const openModal = (event) => {
    setSelectedEvent(event);
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="academy" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Capacity Building</span>
          <h2 className="section-title">SAFIERR Academy</h2>
          <p className="section-lead">
            Structured workshops, fellowships, student competitions, and policy labs organized
            throughout the academic year to strengthen institutional and research capabilities.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter Academy programs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${category === cat ? 'filter-btn--active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="academy-grid">
          {filtered.map((event) => (
            <article key={event.id} className="academy-card">
              <div className="academy-card__top">
                <span className="academy-card__cat">{event.category}</span>
                <span className="academy-card__status">{event.status}</span>
              </div>
              <h3 className="academy-card__title">{event.title}</h3>
              <p className="academy-card__desc">{event.description}</p>
              <div className="academy-card__meta">
                <div className="academy-card__meta-row">
                  <Calendar size={14} />
                  <span>{event.date}</span>
                </div>
                <div className="academy-card__meta-row">
                  <Globe size={14} />
                  <span>{event.format}</span>
                </div>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => openModal(event)}
              >
                Apply / Register
              </button>
            </article>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent ? `Register: ${selectedEvent.title}` : ''}
      >
        {selectedEvent && (
          <div>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
              {selectedEvent.date} · {selectedEvent.format}
            </p>
            {submitted ? (
              <div className="enroll-success">
                Application recorded. The SAFIERR Academy secretariat will contact you with
                syllabus details and session credentials.
              </div>
            ) : (
              <form className="enroll-form" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="applicant-name">Full Name</label>
                  <input id="applicant-name" type="text" required placeholder="Dr. / Eng. Full Name" />
                </div>
                <div className="form-field">
                  <label htmlFor="applicant-email">Institutional Email</label>
                  <input id="applicant-email" type="email" required placeholder="name@university.edu" />
                </div>
                <div className="form-field">
                  <label htmlFor="applicant-affiliation">University or Organization</label>
                  <input id="applicant-affiliation" type="text" required placeholder="Faculty / Institution" />
                </div>
                <button type="submit" className="btn btn--cerulean">
                  Submit Registration
                </button>
              </form>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
