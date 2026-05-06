import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.section}>
          <h3>Contacto</h3>
          <p>Ubicación: Talca, Chile</p>
          <p>Teléfono: +56 9 1234 5678</p>
          <p>Email: wenoweno@gmail.cl</p>
        </div>
        
        <div className={styles.section}>
          <h3>Síguenos</h3>
          <div className={styles.socials}>
            <a href="#" target="_blank" rel="noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://github.com/Vanquiss" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </div>
      <div className={styles.bottomBar}>
        <p>&copy; 2026 Weno Weno</p>
      </div>
    </footer>
  );
}

export default Footer;