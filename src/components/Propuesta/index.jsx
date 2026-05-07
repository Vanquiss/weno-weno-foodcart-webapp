function Propuesta({ titulo, descripcion, bannerImg }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#2a2a2a',
      borderRadius: '10px',
      padding: '20px',
      margin: '20px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.6)',
      flexWrap: 'wrap'
    }}>
      <div style={{ flex: '1 1 300px', paddingRight: '20px' }}>
        <h2 style={{ color: '#ff9800', marginBottom: '10px' }}>{titulo}</h2>
        <p style={{ lineHeight: '1.5' }}>{descripcion}</p>
      </div>
      <div style={{ flex: '1 1 200px' }}>
        
        <img 
          src={bannerImg || "https://www.foodandwine.com/thmb/AXQrZFQFokSdqz8ScYwK2teq5vY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Best-10-Food-Truck-Cities-in-America-San-Francisco-FT-BLOG0423-c5d401ee37ad4eeeaa0b3fb8f632ad7d.jpg"} 
          alt="Promoción" 
          style={{ width: '100%', borderRadius: '8px', objectFit: 'cover' }} 
        />
      </div>
    </div>
  );
}

export default Propuesta;