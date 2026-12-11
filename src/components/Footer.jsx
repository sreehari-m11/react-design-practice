function Footer() {
    return (
        <div style={{ backgroundColor: '#151827', color: 'white', fontFamily: 'Roboto', padding: '12px 40px' }}>
            <div style={{ display: "flex", justifyContent: 'space-between', padding: '40px' }}>
                <div>
                    <p style={{ fontSize: '30px' }}>React Practice</p>
                    <p>Build one component at a time.</p>
                </div>
                <div style={{ display: 'flex', gap: '30px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <p style={{ fontWeight: '600' }}>Learn</p>
                        <a href="" style={{ color: 'white' }}>Quick Start</a>
                        <a href="" style={{ color: 'white' }}>Thinking in React</a>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <p style={{ fontWeight: '600' }}>Reference</p>
                        <a href="" style={{ color: 'white' }}>Hooks</a>
                        <a href="" style={{ color: 'white' }}>API reference</a>
                    </div>
                </div>
            </div>
            <div style={{ borderTop: '1px solid #CDD0E6', padding: '14px' }}>
                <p style={{ color: 'gray' }}>&copy;2026 React Practice</p>
            </div>
        </div>
    )
}

export default Footer;