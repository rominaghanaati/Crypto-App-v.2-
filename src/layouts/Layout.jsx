import styles from "./Layout.module.css";

function Layout({ children, isChartOpen }) {
  return (
    <>
      <header
        className={`${styles.header} ${
          isChartOpen ? styles.headerNoSticky : null
        }`}
      >
        <div className={styles.headerContent}>
          <h1 className={styles.logo}>Crypto App</h1>
          <nav className={styles.nav}>
            <a href="#" className={styles.navLink}>
              Home
            </a>
            <a href="#" className={styles.navLink}>
              Markets
            </a>
            <a href="#" className={styles.navLink}>
              About
            </a>
          </nav>
        </div>
      </header>

      {children}

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3>Crypto App</h3>
            <p>Track and analyze cryptocurrency prices in real-time</p>
          </div>
          <div className={styles.footerSection}>
            <h4>Resources</h4>
            <ul>
              <li>
                <a href="#">API Documentation</a>
              </li>
              <li>
                <a href="#">GitHub</a>
              </li>
            </ul>
          </div>
          <div className={styles.footerSection}>
            <h4>About</h4>
            <p>Built with React and Recharts</p>
            <p>Data provided by CoinGecko API</p>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>
            &copy; {new Date().getFullYear()} Crypto App. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

export default Layout;
