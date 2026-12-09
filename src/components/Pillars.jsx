import React, { useState } from 'react';
import {
  GraduationCap,
  FlaskConical,
  Cpu,
  Landmark,
  Briefcase,
  Sprout,
  ArrowRight,
} from 'lucide-react';
import { PILLARS } from '../data/pillars';
import Modal from './Modal';
import '../styles/Pillars.css';

const ICONS = {
  '01': GraduationCap,
  '02': FlaskConical,
  '03': Cpu,
  '04': Landmark,
  '05': Briefcase,
  '06': Sprout,
};

export default function Pillars() {
  const [selectedPillar, setSelectedPillar] = useState(null);

  return (
    <section id="pillars" className="section section--surface">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Strategic Mandate</span>
          <h2 className="section-title">Six Strategic Reform Pillars</h2>
          <p className="section-lead">
            Each working group operates under a defined mandate covering curriculum
            modernization, scientific research, digital infrastructure, governance, industry
            linkages, and rural academic equity.
          </p>
        </div>

        <div className="pillars-grid">
          {PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.id];
            return (
              <article key={pillar.id} className="pillar-card">
                <div className="pillar-card__top">
                  <span className="pillar-card__num">PILLAR {pillar.id}</span>
                  <Icon size={20} className="pillar-card__icon" />
                </div>
                <h3 className="pillar-card__title">{pillar.title}</h3>
                <p className="pillar-card__summary">{pillar.summary}</p>
                <button
                  type="button"
                  className="pillar-card__link"
                  onClick={() => setSelectedPillar(pillar)}
                >
                  Read Policy Brief <ArrowRight size={15} />
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedPillar)}
        onClose={() => setSelectedPillar(null)}
        title={
          selectedPillar
            ? `Pillar ${selectedPillar.id}: ${selectedPillar.title}`
            : ''
        }
      >
        {selectedPillar && (
          <div>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
              {selectedPillar.summary}
            </p>
            <h4
              style={{
                marginTop: '1.25rem',
                fontSize: '0.875rem',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--color-navy)',
              }}
            >
              Core Objectives
            </h4>
            <ul className="pillar-modal-list">
              {selectedPillar.objectives.map((obj) => (
                <li key={obj}>{obj}</li>
              ))}
            </ul>
          </div>
        )}
      </Modal>
    </section>
  );
}
