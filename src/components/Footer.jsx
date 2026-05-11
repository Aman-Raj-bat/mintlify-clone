import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer-section">
            <div className="container">
                {/* CTA Block */}
                <div className="footer-cta">
                    <h2 className="cta-title">Make documentation your winning advantage</h2>
                    <div className="cta-buttons">
                        <button className="btn-primary" onClick={() => window.open('https://mintlify.com/start', '_blank')}>Start for free</button>
                        <button className="btn-secondary" onClick={() => window.open('https://mintlify.com/contact', '_blank')}>Contact sales</button>
                    </div>
                </div>

                {/* Footer Links Grid */}
                <div className="footer-links-grid">
                    <div className="footer-col">
                        <h3>Explore</h3>
                        <a href="#">Startups</a>
                        <a href="#">Enterprise</a>
                        <a href="#">Switch</a>
                        <a href="#">OSS Program</a>
                        <a href="#">Sandbox</a>
                    </div>
                    <div className="footer-col">
                        <h3>Resources</h3>
                        <a href="#">Customers</a>
                        <a href="#">Blog</a>
                        <a href="#">Pricing</a>
                        <a href="#">Guides</a>
                        <a href="#">Feature Requests</a>
                        <a href="#">Library</a>
                        <a href="#">Wiki</a>
                        <a href="#">Agent Score</a>
                    </div>
                    <div className="footer-col">
                        <h3>Documentation</h3>
                        <a href="#">Getting Started</a>
                        <a href="#">API Reference</a>
                        <a href="#">Components</a>
                        <a href="#">Changelog</a>
                    </div>
                    <div className="footer-col">
                        <h3>Company</h3>
                        <a href="#">Careers</a>
                        <a href="#">Wall of Love</a>
                    </div>
                    <div className="footer-col">
                        <h3>Legal</h3>
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                        <a href="#">Security</a>
                        <a href="#">DSR</a>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <div className="footer-logo-block">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12" fill="#00C875" opacity="0.8" />
                            <path d="M22 12C22 17.52 17.52 22 12 22C12 22 15 19 15 12C15 5 12 2 12 2C17.52 2 22 6.48 22 12Z" fill="#10B981" />
                        </svg>
                        <span className="logo-text">mintlify</span>
                    </div>

                    <div className="footer-legal">
                        <span>© Copyright {new Date().getFullYear()} Mintlify, Inc.</span>
                    </div>

                    <div className="footer-socials">
                        <a href="#" aria-label="LinkedIn">In</a>
                        <a href="#" aria-label="X">X</a>
                        <a href="#" aria-label="GitHub">Git</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
