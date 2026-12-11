function Counter() {
    return (
        <div style={{ fontFamily: 'Roboto', width: '250px', backgroundColor: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '15px 8px', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.03),0 8px 20px rgba(0, 0, 0, 0.05)' }}>
            <div style={{ backgroundColor: '#F0F3FA', width: '95%', height: '28vh', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '5px', justifyContent: 'center', alignItems: 'center' }}>
                <p style={{ fontSize: '40px' }}>0</p>
                <div style={{ display: 'flex', gap: '4px' }}>
                    <div style={{ backgroundColor: '#3045C5', color: "white", padding: '12px 24px', borderRadius: '10px', textAlign: 'center' }}>-</div>
                    <div style={{ backgroundColor: '#3045C5', color: "white", padding: '12px 24px', borderRadius: '10px', textAlign: 'center' }}>+</div>
                </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', padding: '4px' }}>
                <h2>Counter</h2>
                <p>State is a component's memory between renders.</p>
                <p><strong>Your task:</strong>Add a reset button and stop at zero.</p>
                <a href="" style={{ color: '#3045C5', fontWeight: '500' }}>Read the react docs</a>
            </div>
        </div>
    )
}

export default Counter;