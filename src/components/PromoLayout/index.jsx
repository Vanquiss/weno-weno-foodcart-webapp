import styles from './PromoLayout.module.css';
import imagenCombo from '../../assets/combo-completo-papas.png';

function PromoLayout() {
  return (
    <div className={styles.layoutContainer}>

      <div className={styles.leftBox}>

        <img src={imagenCombo} alt="Combo" className={styles.promoImage} />
        <h2 style={{ color: '#ff9800', marginBottom: '15px' }}>Combo Completo + Papas + Bebida</h2>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '15px' }}>
          Porque sabemos exactamente lo que necesitas para cerrar el día. Lleva <strong> 1 Completo Italiano + 1 Porción de Papas Fritas grande</strong> a un precio especial.
        </p>
       
      </div>
      
      <div className={styles.rightColumn}>
      
        <div className={styles.topRightBox}>
          <h2 style={{ color: '#ff9800', fontSize: '1.4rem', marginBottom: '15px' }}> Donde Encontrarnos</h2>
          
         
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #333', paddingBottom: '5px' }}>
              <span style={{ color: '#a0a0a0' }}>Horario:</span>
              <strong>Mar - Dom | 18:00 a 02:00</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #333', paddingBottom: '5px' }}>
              <span style={{ color: '#a0a0a0' }}>Ubicación:</span>
              <strong>Sector Oriente, Talca</strong>
            </div>
          </div>
          
          <p style={{ lineHeight: '1.5', fontSize: '0.95rem' }}>
            Estacionamiento disponible y la plancha siempre caliente.
          </p>
        </div>
        
        
        <div className={styles.bottomRightBox}>
          <h2 style={{ color: '#ff9800', fontSize: '1.4rem', marginBottom: '10px' }}> Rapidez y Calidad</h2>
          <p style={{ lineHeight: '1.5', marginBottom: '15px' }}>
            Trabajamos con panaderías locales para asegurar una marraqueta siempre crujiente y palta Hass triturada frente a ti. 
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <span style={{ backgroundColor: '#333', padding: '5px 10px', borderRadius: '4px', fontSize: '0.85rem' }}>Redcompra</span>
            <span style={{ backgroundColor: '#333', padding: '5px 10px', borderRadius: '4px', fontSize: '0.85rem' }}>Transferencia</span>
            <span style={{ backgroundColor: '#333', padding: '5px 10px', borderRadius: '4px', fontSize: '0.85rem' }}>Efectivo</span>
            <span style={{ backgroundColor: '#333', padding: '5px 10px', borderRadius: '4px', fontSize: '0.85rem' }}><strong>Proximamente</strong> Junaeb</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PromoLayout;