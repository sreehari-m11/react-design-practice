function Hero() {
    return (
        <div style={{ display: "flex", justifyContent: 'space-between' }}>
            <div style={{ width: '50%', fontFamily: 'Roboto' }}>
                <h1 style={{ fontSize: '50px' }}>Learn React by building components</h1>
                <p style={{ marginTop: '10px' }}>Five small components to build, from a button to a modal. Try each demo, then write your own version.</p>
            </div>
            <div style={{ width: '40%' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', backgroundColor: 'white', border: '2px solid #CDD0E6', padding: '25px 0px', width: '80%', borderRadius: '12px' }}>
                    <div style={{ backgroundColor: '#3045C5', width: '90%', height: '6vh', borderRadius: '12px', margin: 'auto' }}></div>
                    <div style={{ display: 'flex', width: 'full', justifyContent: 'center' }}>
                        <div style={{ width: '30%', height: '34vh', backgroundColor: '#E2E7FB', border: '2px solid #CDD0E6', borderRadius: '12px' }}></div>
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px', width: '60%' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-evenly' }}>
                                <div style={{ backgroundColor: '#F0F3FA', width: '45%', borderRadius: '12px', border: '2px solid #CDD0E6', height: '15vh' }}></div>
                                <div style={{ backgroundColor: '#F0F3FA', width: '45%', borderRadius: '12px', border: '2px solid #CDD0E6', height: '15vh' }}></div>
                            </div>
                            <div style={{ width: '90%', height: '15vh', backgroundColor: '#E2E7FB', border: '2px solid #CDD0E6', borderRadius: '12px', margin: 'auto', display: "flex", justifyContent: 'center', alignItems: 'center' }}>
                                <div style={{ backgroundColor: '#3045C5', width: '120px', height: '6vh', borderRadius: '25px', margin: 'auto' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero;