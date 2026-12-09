import React from 'react';
import '../styles/About.css';

const METRICS = [
  { value: '450+', label: 'Participating Scholars' },
  { value: '6', label: 'Strategic Reform Pillars' },
  { value: '32', label: 'Partner Institutions' },
  { value: '18', label: 'Published Policy Briefs' },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About the Forum</span>
          <h2 className="section-title">
            Advancing Evidence-Based Higher Education Reform
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-body">
            <p>
              SAFIERR (Syrian Academic Forum for Innovation, Education, Research and Reform)
              serves as an independent scholarly platform uniting academics inside Syria and
              across the global diaspora. Through structured working groups, annual conferences,
              and public progress tracking, the forum translates research into actionable
              institutional policy.
            </p>
            <p>
              Rather than concluding with conference declarations, SAFIERR maintains year-round
              accountability through its Recommendations Progress Tracker, open-access reports,
              the SAFIERR Podcast, and capacity-building programs under SAFIERR Academy.
            </p>
          </div>

          <div className="about-callout">
            <div className="about-callout__label">Institutional Partnership</div>
            <h3 className="about-callout__title">Organized with DSFG e.V.</h3>
            <p className="about-callout__text">
              Coordinated in partnership with the German-Syrian Research Society (DSFG e.V.),
              ensuring rigorous academic governance, European university liaison, and
              transparent documentation of all working-group outputs.
            </p>
          </div>
        </div>

        <div className="metrics-bar">
          {METRICS.map((item) => (
            <div key={item.label} className="metric-item">
              <div className="metric-item__value">{item.value}</div>
              <div className="metric-item__label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
