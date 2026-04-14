import React from 'react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Resume Analyzer</h4>
          <p>Powered by AI to help you create a better resume</p>
        </div>

        <div className="footer-section">
          <h5>About</h5>
          <p>Get instant feedback on your resume and actionable insights to stand out to recruiters.</p>
        </div>

        <div className="footer-section">
          <h5>Features</h5>
          <ul>
            <li>AI-powered analysis</li>
            <li>Instant feedback</li>
            <li>Score rating</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} Resume Analyzer. All rights reserved.</p>
      </div>
    </footer>
  );
}
