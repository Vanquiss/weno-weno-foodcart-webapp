import NavBar from "../../components/NavBar";

function ProfilePage() {
  return (
    <div className="container">
      <div style={{ boxShadow: '0 2px 5px rgba(0,0,0,0.5)', marginBottom: '20px' }}>
        <NavBar />
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px',
        backgroundColor: '#1e1e1e',
        borderRadius: '10px',
        maxWidth: '600px',
        margin: '0 auto',
        border: '1px solid #ff9800'
      }}>
        <h2 style={{ marginBottom: '20px', color: '#ff9800' }}>Perfil del Desarrollador</h2>
        <div style={{ width: '100px', height: '100px', borderRadius: '50%', backgroundColor: '#333', marginBottom: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <span style={{ fontSize: '2rem' }}>👨‍💻</span>
        </div>
        
        <ul style={{ listStyle: 'none', padding: 0, textAlign: 'center', fontSize: '1.2rem', lineHeight: '2' }}>
          <li><strong>Nombre:</strong> Joaquin Novas Gacitua</li>
          <li><strong>Carrera:</strong> Ingeniería Civil Informática </li>
          <li><strong>Ciudad:</strong> Talca </li>
          <li><strong>GitHub:</strong> <a href="https://github.com/Vanquiss" target="_blank" rel="noreferrer" style={{ color: '#4da6ff' }}>https://github.com/Vanquiss</a></li>
        </ul>
      </div>
    </div>
  );
}

export default ProfilePage;