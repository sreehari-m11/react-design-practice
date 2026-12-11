function Navbar() {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '22px 58px', alignItems: 'center', fontFamily: 'Roboto', borderBottom: '1px solid rgba(0, 0, 0, 0.05)', boxShadow: '0 2px 4px -1px rgba(0, 0, 0, 0.04),0 4px 10px -2px rgba(0, 0, 0, 0.03)' }}>
            <h2>React Practice</h2>
            <nav style={{ display: 'flex', gap: '10px' }}>
                <a href="" style={{ textDecoration: 'none', color: 'black', fontWeight: '500' }}>Components</a>
                <a href="" style={{ textDecoration: 'none', color: 'black', fontWeight: '500' }}>Docs</a>
            </nav>
        </div>
    )
}

export default Navbar