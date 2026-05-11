import './Hero.css';

export default function Hero() {
    return (
        <section className="hero">
            <div className="hero-container container">

                {/* Badge */}
                <div className="hero-badge">
                    <span className="badge-new">NEW</span>
                    <span className="badge-text">Workflows for self-updating knowledge management</span>
                    <svg className="badge-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </div>

                {/* Title & Description */}
                <h1 className="hero-title">
                    The Intelligent<br />
                    Knowledge Platform
                </h1>

                <p className="hero-description">
                    Helping teams create and maintain world-class<br />
                    documentation built for both humans and AI
                </p>

                {/* Input Bar */}
                <div className="hero-input-bar">
                    <input type="email" placeholder="Email address" className="hero-input" />
                    <button className="hero-btn-start" onClick={() => window.open('https://mintlify.com/start', '_blank')}>
                        Start now
                    </button>
                </div>

                {/* Dashboard Mock Graphic Image wrapper */}
                <div className="dashboard-mock-wrapper">
                    <img src="/hero-mock.png" alt="Mintlify Dashboard" className="hero-dashboard-img" />
                </div>

            </div>
        </section>
    );
}
