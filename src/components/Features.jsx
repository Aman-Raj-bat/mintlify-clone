import './Features.css';

export default function Features() {
    return (
        <section className="features-lower-section">
            <div className="container">

                {/* Built for the intelligence age */}
                <div className="features-header">
                    <h2 className="section-title">Built for the intelligence age</h2>
                    <p className="section-desc">
                        Integrate AI into every part of your docs lifecycle. Woven into how your<br />
                        knowledge is written, maintained, and understood by both users and LLMs.
                    </p>
                </div>

                <div className="features-grid-mintlify">
                    {/* Card 1: LLMS.TXT & MCP */}
                    <div className="mintlify-feature-card">
                        <div className="feature-card-text">
                            <div className="feature-tag">LLMS.TXT & MCP</div>
                            <h3>Built for both people and AI</h3>
                            <p>Ensure your product shows up in the AI workflows users already rely on. We support llms.txt, MCP, and whatever comes next.</p>
                        </div>
                        <div className="feature-visual-placeholder">
                            <div className="mock-floating-window"></div>
                        </div>
                    </div>

                    {/* Card 2: AGENT */}
                    <div className="mintlify-feature-card">
                        <div className="feature-card-text">
                            <div className="feature-tag">AGENT</div>
                            <h3>Self-updating knowledge management</h3>
                            <p>Draft, edit, and maintain content with a context-aware agent. Move faster and more consistently without the documentation debt.</p>
                        </div>
                        <div className="feature-visual-placeholder">
                            <div className="mock-nodes"></div>
                        </div>
                    </div>

                    {/* Card 3: ASSISTANT (Full width) */}
                    <div className="mintlify-feature-card full-span">
                        <div className="feature-card-text align-center">
                            <div className="feature-tag">ASSISTANT</div>
                            <h3>Intelligent assistance for your users</h3>
                            <p>Turn every documentation visit into a guided conversation. Your<br />AI assistant understands context and delivers what users need.</p>
                        </div>
                        <div className="feature-visual-placeholder tall">
                            <div className="mock-chat-interface"></div>
                        </div>
                    </div>
                </div>

                {/* Enterprise Reinvention block */}
                <div className="enterprise-block">
                    <div className="enterprise-text">
                        <span className="feature-tag">ENTERPRISE-REINVENTION</span>
                        <h2>Bring intelligence to enterprise knowledge.</h2>
                    </div>
                    <div className="enterprise-visual">
                        {/* Placeholder for enterprise graphic */}
                    </div>
                </div>

                {/* Secondary Social Proof */}
                <div className="social-proof-secondary">
                    <p className="social-proof-title">Loved by your favorite companies</p>
                    <div className="secondary-logos-grid">
                        <div className="logo-item" style={{ fontFamily: 'sans-serif', fontWeight: 800, letterSpacing: '2px' }}>ANTHROP\C</div>
                        <div className="logo-item" style={{ fontWeight: 700, fontSize: '1.5rem' }}>coinbase</div>
                        <div className="logo-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                            <div style={{ display: 'flex', gap: '2px', flexWrap: 'wrap', width: '18px' }}>
                                <div style={{ width: '8px', height: '8px', backgroundColor: 'currentColor' }}></div>
                                <div style={{ width: '8px', height: '8px', backgroundColor: 'currentColor' }}></div>
                                <div style={{ width: '8px', height: '8px', backgroundColor: 'currentColor' }}></div>
                                <div style={{ width: '8px', height: '8px', backgroundColor: 'currentColor' }}></div>
                            </div>
                            Microsoft
                        </div>
                        <div className="logo-item" style={{ fontFamily: 'serif', fontWeight: 400, fontStyle: 'italic', fontSize: '1.5rem' }}>perplexity</div>
                        <div className="logo-item" style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                            HubSpot
                        </div>
                        <div className="logo-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                            <div style={{ padding: '2px 6px', border: '1px solid currentColor', borderRadius: '4px' }}>N</div>
                            Notion
                        </div>
                        <div className="logo-item" style={{ fontWeight: 700, fontStyle: 'italic', fontSize: '1.4rem' }}>PayPal</div>
                        <div className="logo-item" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                            Lovable
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
