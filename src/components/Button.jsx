function Button() {
    return (
        <div style={{ fontFamily: 'Roboto', width: '250px', backgroundColor: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '15px 8px', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.03),0 8px 20px rgba(0, 0, 0, 0.05)' }}>
            <div style={{ backgroundColor: '#F0F3FA', width: '95%', height: '28vh', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '5px', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ backgroundColor: '#3045C5', color: "white", padding: '12px 24px', borderRadius: '10px', textAlign: 'center' }}>Save</div>
                <div style={{ backgroundColor: '#white', border: '2px solid #3045C5', color: "#3045C5", padding: '10px 24px', borderRadius: '10px', textAlign: 'center' }}>Cancel</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', padding: '4px' }}>
                <h2>Button</h2>
                <p>Props let a parent component pass values to a child.</p>
                <p><strong>Your task:</strong>Add a variant prop with primary and outline styles.</p>
                <a href="" style={{ color: '#3045C5', fontWeight: '500' }}>Read the react docs</a>
            </div>
        </div>
    )
}

export default Button;