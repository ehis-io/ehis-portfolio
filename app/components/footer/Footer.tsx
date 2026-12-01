import styles from './footer.module.css';
import SocialLinks from '../SocialLinks';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© {year} Ehis Fidelis</p>
        <SocialLinks />
      </div>
    </footer>
  );
}
