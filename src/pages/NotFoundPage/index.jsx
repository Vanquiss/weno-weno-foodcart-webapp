

import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '4rem', color: '#ff9800', marginBottom: '10px' }}>404</h1>
      <h2 style={{ marginBottom: '20px' }}>Ruta no encontrada</h2>
      <p style={{ marginBottom: '30px', color: '#a0a0a0' }}>
        No hay tocomples aqui.
      </p>
      <Link to="/" style={{
        padding: '10px 20px',
        backgroundColor: '#ff9800',
        color: '#121212',
        textDecoration: 'none',
        borderRadius: '5px',
        fontWeight: 'bold'
      }}>
        Volver al Inicio
      </Link>
    </div>
  );
}

export default NotFoundPage;