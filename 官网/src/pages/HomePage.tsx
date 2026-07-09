import styles from './HomePage.module.css';

function HomePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1>欢迎来到契合</h1>
        <p className={styles.subtitle}>
          一个现代化的全栈应用平台
        </p>
      </section>

      <section className={styles.features}>
        <div className={styles.card}>
          <h3>🚀 高效开发</h3>
          <p>基于 React + Vite 构建，极速热更新</p>
        </div>
        <div className={styles.card}>
          <h3>📱 多端适配</h3>
          <p>Web + APP 统一技术栈</p>
        </div>
        <div className={styles.card}>
          <h3>🔒 安全可靠</h3>
          <p>企业级安全防护方案</p>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
