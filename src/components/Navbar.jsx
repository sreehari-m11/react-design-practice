function Navbar() {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '22px 58px', alignItems: 'center', fontFamily: 'Roboto' }}>
            <h2>React Practice</h2>
            <nav style={{ display: 'flex', gap: '10px' }}>
                <a href="" style={{ textDecoration: 'none', color: 'black', fontWeight: '500' }}>Components</a>
                <a href="" style={{ textDecoration: 'none', color: 'black', fontWeight: '500' }}>Docs</a>
            </nav>
        </div>
    )
}

export default Navbar