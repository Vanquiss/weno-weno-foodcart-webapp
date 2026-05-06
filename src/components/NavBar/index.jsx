import { Link } from "react-router-dom";
import styles from "./NavBar.module.css";
import logo from "../../assets/logo.png"
function NavBar() {
  return (
    <header className={styles.header}>
      <div className={styles.brandContainer}>
        
        <div className={styles.logoCircle}>
          <img 
            src={logo}
            alt="weno weno logo" 
          />
        </div>
        
        
        <div className={styles.nameBadge}>
          <h1 className={styles.businessName}>Weno Weno</h1>
        </div>
      </div>

      <nav className={styles.nav}>
        <ul className={styles.navList}>
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/profile">Perfil</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default NavBar;