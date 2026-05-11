import './Customers.css';

export default function Customers() {
    return (
        <section className="customers">
            <div className="container">
                <div className="logos-grid">
                    <div className="logo-item" style={{ fontFamily: 'sans-serif', fontWeight: 800, letterSpacing: '2px' }}>ANTHROP\C</div>
                    <div className="logo-item" style={{ color: '#0052FF', fontWeight: 700, fontSize: '1.5rem' }}>coinbase</div>
                    <div className="logo-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px' }}>
                            <div style={{ width: '8px', height: '8px', backgroundColor: '#F25022' }}></div>
                            <div style={{ width: '8px', height: '8px', backgroundColor: '#7FBA00' }}></div>
                            <div style={{ width: '8px', height: '8px', backgroundColor: '#00A4EF' }}></div>
                            <div style={{ width: '8px', height: '8px', backgroundColor: '#FFB900' }}></div>
                        </div>
                        Microsoft
                    </div>
                    <div className="logo-item" style={{ fontFamily: 'serif', fontWeight: 400, fontStyle: 'italic', fontSize: '1.5rem' }}>perplexity</div>

                    <div className="logo-item" style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <span style={{ color: '#FF7A59' }}>Hub</span>Spot
                    </div>
                    <div className="logo-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                        <div style={{ background: '#fff', color: '#000', padding: '2px 6px', borderRadius: '4px', border: '1px solid #ccc' }}>N</div>
                        Notion
                    </div>
                    <div className="logo-item" style={{ color: '#003087', fontWeight: 700, fontStyle: 'italic', fontSize: '1.4rem' }}>
                        <span style={{ color: '#0079C1' }}>Pay</span>Pal
                    </div>
                    <div className="logo-item" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                        <span style={{ color: '#FF4F4F', fontSize: '1.2rem' }}>♥</span> Lovable
                    </div>
                </div>
            </div>
        </section>
    );
}
