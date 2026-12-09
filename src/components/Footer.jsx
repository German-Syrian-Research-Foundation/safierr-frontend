import React from 'react';
import SafierrLogo from './SafierrLogo';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <SafierrLogo size={38} />
              <span className="footer-brand__name">SAFIERR</span>
            </div>
            <p className="footer-about">
              Syrian Academic Forum for Innovation, Education, Research and Reform. An
              independent platform coordinated in partnership with DSFG e.V.
            </p>
          </div>

          <div>
            <h4 className="footer-heading">Platform</h4>
            <ul className="footer-links">
              <li><a href="#about">About SAFIERR</a></li>
              <li><a href="#pillars">Strategic Pillars</a></li>
              <li><a href="#program">Conference Program</a></li>
              <li><a href="#speakers">Keynote Speakers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Initiatives</h4>
            <ul className="footer-links">
              <li><a href="#recommendations">Recommendations Tracker</a></li>
              <li><a href="#podcast">SAFIERR Podcast</a></li>
              <li><a href="#academy">SAFIERR Academy</a></li>
              <li><a href="#app">Mobile Application</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-links">
              <li><a href="https://safierr.com" target="_blank" rel="noreferrer">safierr.com</a></li>
              <li><a href="mailto:info@safierr.com">info@safierr.com</a></li>
              <li><span>DSFG e.V. Secretariat</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} SAFIERR. All rights reserved.</span>
          <span>Syrian Academic Forum for Innovation, Education, Research and Reform</span>
        </div>
      </div>
    </footer>
  );
}
