function Form() {
    return (
        <div style={{ fontFamily: 'Roboto', width: '250px', backgroundColor: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '15px 8px', borderRadius: '12px', boxShadow: '-2px 2px 4px' }}>
            <div style={{ backgroundColor: '#F0F3FA', width: '95%', height: '28vh', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <p>Your name</p>
                    <div style={{ border: '2px solid #CDD0E6', padding: '6px 20px', width: '150px', height: '3.5vh', backgroundColor: 'white', borderRadius: '8px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}></div>
                </div>
                <p style={{ textAlign: 'center' }}>Type to see a greeting</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px', padding: '4px' }}>
                <h2>Form</h2>
                <p>A controlled input takes its value from state.</p>
                <p><strong>Your task:</strong>Show an error when the name is empty.</p>
                <a href="" style={{ color: '#3045C5', fontWeight: '500' }}>Read the react docs</a>
            </div>
        </div>
    )
}

export default Form;