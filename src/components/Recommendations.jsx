import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { RECOMMENDATIONS } from '../data/recommendations';
import '../styles/Recommendations.css';

const CATEGORIES = ['All', 'Governance', 'Research', 'Digital', 'Rural Equity'];

export default function Recommendations() {
  const [category, setCategory] = useState('All');
  const [selectedMilestones, setSelectedMilestones] = useState(() =>
    Object.fromEntries(RECOMMENDATIONS.map((rec) => [rec.id, 0]))
  );

  const filtered =
    category === 'All'
      ? RECOMMENDATIONS
      : RECOMMENDATIONS.filter((rec) => rec.category === category);

  const handleSelectMilestone = (recId, index) => {
    setSelectedMilestones((prev) => ({ ...prev, [recId]: index }));
  };

  return (
    <section id="recommendations" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Policy Accountability</span>
          <h2 className="section-title">Recommendations Progress Tracker</h2>
          <p className="section-lead">
            Select any milestone node along a recommendation’s progress bar to inspect
            verification dates, implementation status, and working-group notes.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter recommendations">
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

        <div className="rec-list">
          {filtered.map((rec) => {
            const activeIdx = selectedMilestones[rec.id] ?? 0;
            const activeMilestone = rec.milestones[activeIdx] || rec.milestones[0];

            return (
              <article key={rec.id} className="rec-card">
                <div className="rec-card__header">
                  <div>
                    <div className="rec-card__meta">
                      <span className="rec-card__code">{rec.id}</span>
                      <span className="rec-card__category">{rec.category}</span>
                    </div>
                    <h3 className="rec-card__title">{rec.title}</h3>
                    <p className="rec-card__desc">{rec.description}</p>
                  </div>
                  <div className="rec-card__percent">{rec.progress}%</div>
                </div>

                <div className="milestone-track-wrap">
                  <div className="milestone-track">
                    <div
                      className="milestone-track__fill"
                      style={{ width: `${rec.progress}%` }}
                    />
                    {rec.milestones.map((ms, idx) => (
                      <button
                        key={ms.label}
                        type="button"
                        className={`milestone-node milestone-node--${ms.status} ${
                          idx === activeIdx ? 'milestone-node--selected' : ''
                        }`}
                        style={{ left: `${ms.position}%` }}
                        onClick={() => handleSelectMilestone(rec.id, idx)}
                        aria-label={`Milestone ${ms.label} (${ms.status})`}
                      >
                        {ms.status === 'completed' && <Check size={12} />}
                        <span className="milestone-node__label">{ms.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="milestone-detail">
                  <div>
                    <div className="milestone-detail__title">
                      {activeMilestone.label} — {activeMilestone.date}
                    </div>
                    <p className="milestone-detail__note">{activeMilestone.note}</p>
                  </div>
                  <span
                    className={`milestone-detail__badge milestone-detail__badge--${activeMilestone.status}`}
                  >
                    {activeMilestone.status.replace('-', ' ')}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
