import { Link } from 'react-router-dom';
import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.inner}>
          <Link to="/" className={styles.logo}>
            契合
          </Link>
          <nav className={styles.nav}>
            <Link to="/" className={styles.navLink}>首页</Link>
            <Link to="/about" className={styles.navLink}>关于</Link>
            <Link to="/login" className={styles.btnLogin}>登录</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
