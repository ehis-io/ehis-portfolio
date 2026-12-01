import Link from 'next/link';
import styles from './nav.module.css';

const Logo = () => (
  <Link className={styles.brand} href="/" aria-label="Ehis Fidelis, home">
    <svg
      className={styles.brandMark}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      aria-hidden="true"
    >
      <path
        d="M45 32 H138 V48 H72 V86 H132 V102 H72 V140 H138 V156 H45 Z"
        fill="currentColor"
      />
      <circle cx="160" cy="148" r="12" fill="currentColor" />
    </svg>
    <span>Ehis Fidelis</span>
  </Link>
);

export default Logo;
