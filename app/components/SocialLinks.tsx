import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGithub,
  faLinkedin,
  faMedium,
  faXTwitter,
} from '@fortawesome/free-brands-svg-icons';
import styles from './social-links.module.css';

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/ehis-io', icon: faGithub },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/ehis-fidelis', icon: faLinkedin },
  { label: 'Medium', href: 'https://medium.com/@ehis_io', icon: faMedium },
  { label: 'X (Twitter)', href: 'https://twitter.com/ehis_io', icon: faXTwitter },
];

export default function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`${styles.list} ${className}`}>
      {SOCIALS.map(({ label, href, icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={styles.link}
          >
            <FontAwesomeIcon icon={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
