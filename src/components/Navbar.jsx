import './Navbar.css';

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-container container">
                <a href="/" className="logo-container">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12" fill="#00C875" opacity="0.8" />
                        <path d="M22 12C22 17.52 17.52 22 12 22C12 22 15 19 15 12C15 5 12 2 12 2C17.52 2 22 6.48 22 12Z" fill="#10B981" />
                        <path d="M12 2C12 2 9 5 9 12C9 19 12 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2Z" fill="#030816" />
                    </svg>
                    <span className="logo-text">mintlify</span>
                </a>

                <div className="nav-links desktop-only">
                    <a href="#" className="nav-item">Resources</a>
                    <a href="#" className="nav-item">Documentation</a>
                    <a href="#" className="nav-item">Customers</a>
                    <a href="#" className="nav-item">Blog</a>
                    <a href="#" className="nav-item">Pricing</a>
                </div>

                <div className="navbar-right desktop-only">
                    <a href="#" className="nav-contact">Contact sales</a>
                    <button className="nav-btn-primary" onClick={() => window.open('https://mintlify.com/start', '_blank')}>
                        Start for free
                    </button>
                </div>
            </div>
        </nav>
    );
}
