import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { PODCAST_EPISODES } from '../data/podcast';
import '../styles/Podcast.css';

export default function Podcast() {
  const [activeEpisode, setActiveEpisode] = useState(PODCAST_EPISODES[0]);

  return (
    <section id="podcast" className="section section--surface">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">SAFIERR Media</span>
          <h2 className="section-title">SAFIERR Podcast Episodes</h2>
          <p className="section-lead">
            Long-form video interviews with Syrian scholars, university deans, and policy
            experts examining practical pathways for educational and scientific renewal.
          </p>
        </div>

        <div className="podcast-grid">
          <div className="podcast-player-card">
            <div className="podcast-video-frame">
              <iframe
                src={`https://www.youtube.com/embed/${activeEpisode.youtubeId}`}
                title={activeEpisode.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="podcast-player-body">
              <div className="podcast-player-meta">
                <span>{activeEpisode.number}</span>
                <span>{activeEpisode.date}</span>
                <span>{activeEpisode.duration}</span>
              </div>
              <h3 className="podcast-player-title">{activeEpisode.title}</h3>
              <p className="podcast-player-desc">{activeEpisode.description}</p>
            </div>
          </div>

          <aside className="podcast-playlist" aria-label="Podcast Episodes">
            <div className="podcast-playlist__header">
              <span>Episode Archive</span>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                YouTube <ExternalLink size={13} />
              </a>
            </div>

            {PODCAST_EPISODES.map((ep) => (
              <button
                key={ep.id}
                type="button"
                className={`podcast-item ${
                  ep.id === activeEpisode.id ? 'podcast-item--active' : ''
                }`}
                onClick={() => setActiveEpisode(ep)}
              >
                <span className="podcast-item__ep">{ep.number}</span>
                <span>
                  <span className="podcast-item__title" style={{ display: 'block' }}>
                    {ep.title}
                  </span>
                  <span className="podcast-item__guest">
                    {ep.guest} · {ep.duration}
                  </span>
                </span>
              </button>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
