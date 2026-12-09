import React, { useState } from 'react';
import { CheckCircle2, Smartphone } from 'lucide-react';
import SafierrLogo from './SafierrLogo';
import '../styles/MobileApp.css';

export default function MobileApp() {
  const [activeTab, setActiveTab] = useState('schedule');

  return (
    <section id="app" className="section section--navy">
      <div className="container app-grid">
        <div>
          <span className="section-eyebrow">Official Companion Application</span>
          <h2 className="section-title">SAFIERR Mobile Application</h2>
          <p className="section-lead">
            Access conference agendas, digital delegate credentials, real-time recommendation
            updates, and Academy announcements directly from your mobile device.
          </p>

          <ul className="app-features">
            <li>
              <CheckCircle2 size={18} />
              <span>Personalized conference itinerary and speaker session reminders.</span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>Digital QR accreditation badge for on-site check-in and working groups.</span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>Direct notifications on policy milestone updates and Academy calls.</span>
            </li>
          </ul>

          <div className="store-links">
            <a
              href="https://apps.apple.com/"
              target="_blank"
              rel="noreferrer"
              className="store-btn"
            >
              <Smartphone size={22} />
              <span>
                <span className="store-btn__small">Download on the</span>
                <span className="store-btn__name">App Store (iOS)</span>
              </span>
            </a>

            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noreferrer"
              className="store-btn"
            >
              <Smartphone size={22} />
              <span>
                <span className="store-btn__small">Get it on</span>
                <span className="store-btn__name">Google Play (Android)</span>
              </span>
            </a>
          </div>
        </div>

        <div className="phone-frame" aria-label="SAFIERR App Interactive Preview">
          <div className="phone-frame__header">
            <div className="phone-frame__brand">
              <SafierrLogo size={24} />
              <span>SAFIERR</span>
            </div>
            <span style={{ fontSize: '0.7rem', color: '#94A3B8' }}>v2.4</span>
          </div>

          <div className="phone-frame__tabs">
            {['schedule', 'pass', 'alerts'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`phone-tab ${activeTab === tab ? 'phone-tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="phone-frame__body">
            {activeTab === 'schedule' && (
              <div>
                <div className="phone-item">
                  <div className="phone-item__title">09:00 · Opening Keynote</div>
                  <div className="phone-item__sub">Main Auditorium · SAFIERR-TECH</div>
                </div>
                <div className="phone-item">
                  <div className="phone-item__title">11:30 · Accreditation Panel</div>
                  <div className="phone-item__sub">Senate Hall · Policy Forum</div>
                </div>
              </div>
            )}

            {activeTab === 'pass' && (
              <div className="phone-pass">
                <div className="phone-pass__qr">QR PASS</div>
                <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--color-navy)' }}>
                  Accredited Delegate
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-subtle)' }}>
                  ID: SAF-2027-0418
                </div>
              </div>
            )}

            {activeTab === 'alerts' && (
              <div>
                <div className="phone-item">
                  <div className="phone-item__title">REC-01 Milestone Updated</div>
                  <div className="phone-item__sub">Pilot faculties reached 75% progress.</div>
                </div>
                <div className="phone-item">
                  <div className="phone-item__title">Academy Call Open</div>
                  <div className="phone-item__sub">2027 Co-Supervision Fellowship.</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
