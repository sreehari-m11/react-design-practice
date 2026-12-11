function Todo() {
    return (
        <div style={{ fontFamily: 'Roboto', width: '250px', backgroundColor: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '15px 8px', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.03),0 8px 20px rgba(0, 0, 0, 0.05)' }}>
            <div style={{ backgroundColor: '#F0F3FA', width: '95%', height: '28vh', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '4px' }}>
                    <div style={{ border: '2px solid #CDD0E6', padding: '6px 20px', borderRadius: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}><p style={{ color: 'gray' }}>New task</p></div>
                    <div style={{ backgroundColor: '#3045C5', color: "white", padding: '12px 18px', borderRadius: '10px', textAlign: 'center' }}>Add    </div>
                </div>
                <ul>
                    <li>Learn props</li>
                    <li>Practice state</li>
                </ul>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', padding: '4px' }}>
                <h2>Todo List</h2>
                <p>Render arrays with map and give each item a key.</p>
                <p><strong>Your task:</strong>Let people delete an item.</p>
                <a href="" style={{ color: '#3045C5', fontWeight: '500' }}>Read the react docs</a>
            </div>
        </div>
    )
}

export default Todo;