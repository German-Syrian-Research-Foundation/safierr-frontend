import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, ArrowRight, FileText } from 'lucide-react';
import '../styles/Hero.css';

const TARGET_DATE = new Date('2027-10-16T09:00:00Z').getTime();

function getTimeRemaining() {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeRemaining()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <div className="hero__meta">
            <span>Institutional Policy Platform</span>
            <span className="hero__meta-divider" />
            <span>In Partnership with DSFG e.V.</span>
          </div>
          <h1 className="hero__title">
            Syrian Academic Forum for Innovation, Education, Research and Reform
          </h1>
          <p className="hero__subtitle">
            Convening Syrian scholars, university administrators, and international academic
            partners to design evidence-based higher education reform, track policy milestones,
            and strengthen research capacity.
          </p>
          <div className="hero__actions">
            <a href="#recommendations" className="btn btn--accent">
              View Reform Progress <ArrowRight size={16} />
            </a>
            <a href="#program" className="btn btn--outline-light">
              <FileText size={16} /> Explore Conference Program
            </a>
          </div>
        </div>

        <aside className="hero__panel" aria-label="Next Annual Summit Countdown">
          <div className="hero__panel-label">Annual Academic Forum</div>
          <h2 className="hero__panel-title">SAFIERR Annual Summit 2027</h2>

          <div className="countdown-grid">
            {[
              { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
              { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
              { label: 'Mins', value: String(timeLeft.minutes).padStart(2, '0') },
              { label: 'Secs', value: String(timeLeft.seconds).padStart(2, '0') },
            ].map((cell) => (
              <div key={cell.label} className="countdown-cell">
                <span className="countdown-cell__value">{cell.value}</span>
                <span className="countdown-cell__label">{cell.label}</span>
              </div>
            ))}
          </div>

          <div className="hero__details">
            <div className="hero__detail-row">
              <Calendar size={16} />
              <span>October 16–18, 2027 · Hybrid Plenary & Working Groups</span>
            </div>
            <div className="hero__detail-row">
              <MapPin size={16} />
              <span>Berlin, Germany & Regional Partner Campuses</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
