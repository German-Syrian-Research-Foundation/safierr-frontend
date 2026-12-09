import React, { useState } from 'react';
import { Calendar, MapPin, Download } from 'lucide-react';
import { PROGRAM_TRACKS, OFFICIAL_REPORTS } from '../data/program';
import '../styles/Program.css';

export default function Program() {
  const [activeTrackId, setActiveTrackId] = useState(PROGRAM_TRACKS[0].id);
  const currentTrack =
    PROGRAM_TRACKS.find((t) => t.id === activeTrackId) || PROGRAM_TRACKS[0];

  return (
    <section id="program" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Conference Program & Publications</span>
          <h2 className="section-title">Forums, Working Tracks & Official Reports</h2>
          <p className="section-lead">
            Explore scheduled plenary sessions across SAFIERR-TECH, the Policy Forum, and
            SAFIERR-REEF, alongside downloadable institutional reports.
          </p>
        </div>

        <div className="program-layout">
          <div>
            <div className="program-tabs" role="tablist" aria-label="Program Tracks">
              {PROGRAM_TRACKS.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={track.id === activeTrackId}
                  className={`program-tab ${
                    track.id === activeTrackId ? 'program-tab--active' : ''
                  }`}
                  onClick={() => setActiveTrackId(track.id)}
                >
                  {track.label}
                </button>
              ))}
            </div>

            <div className="program-track-meta">
              <span>
                <Calendar size={15} /> {currentTrack.date}
              </span>
              <span>
                <MapPin size={15} /> {currentTrack.location}
              </span>
            </div>

            <div className="session-list">
              {currentTrack.sessions.map((session) => (
                <article key={session.title} className="session-item">
                  <div className="session-item__time">{session.time}</div>
                  <div>
                    <span className="session-item__type">{session.type}</span>
                    <h3 className="session-item__title">{session.title}</h3>
                    <p className="session-item__speaker">{session.speaker}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="reports-sidebar" aria-label="Official Reports">
            <h3 className="reports-sidebar__title">Official Reports</h3>
            <p className="reports-sidebar__desc">
              Peer-reviewed policy documents and conference proceedings published by SAFIERR.
            </p>
            <div className="report-list">
              {OFFICIAL_REPORTS.map((report) => (
                <div key={report.title} className="report-card">
                  <div className="report-card__year">{report.year}</div>
                  <div className="report-card__name">{report.title}</div>
                  <div className="report-card__footer">
                    <span>{report.pages}</span>
                    <a href={report.href} className="report-card__download">
                      <Download size={14} /> Access
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
