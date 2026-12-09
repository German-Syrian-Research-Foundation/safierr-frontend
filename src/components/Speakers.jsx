import React from 'react';
import { SPEAKERS } from '../data/speakers';
import '../styles/Speakers.css';

export default function Speakers() {
  return (
    <section id="speakers" className="section section--surface">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Academic Leadership</span>
          <h2 className="section-title">Keynote Speakers & Working Group Chairs</h2>
          <p className="section-lead">
            Distinguished scholars, policy researchers, and university leaders guiding SAFIERR
            deliberations and implementation reviews.
          </p>
        </div>

        <div className="speakers-grid">
          {SPEAKERS.map((speaker) => (
            <article key={speaker.name} className="speaker-card">
              <div className="speaker-card__monogram" aria-hidden="true">
                {speaker.initials}
              </div>
              <h3 className="speaker-card__name">{speaker.name}</h3>
              <div className="speaker-card__role">{speaker.role}</div>
              <div className="speaker-card__org">{speaker.organization}</div>
              <p className="speaker-card__topic">{speaker.topic}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
