import styles from './Sidebar.module.css';
import Logo from '../../assets/logo.png';
import Avatar from '../../assets/image-avatar.png';
import MoonIcon from '../../assets/icon-moon.png';

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <img src={Logo} alt="Logo" className={styles.logo} />
        <div className={styles.logoBottom}></div>
      </div>
      
      <div className={styles.bottomSection}>
        <button className={styles.themeToggle}>
          <img src={MoonIcon} alt="Toggle Theme" />
        </button>
        <div className={styles.divider}></div>
        <div className={styles.avatarContainer}>
          <img src={Avatar} alt="User Avatar" className={styles.avatar} />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;