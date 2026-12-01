'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faXmark, faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import styles from './nav.module.css';
import { useTheme } from '../../hooks/theme-context';
import Logo from './Logo';
import { RESUME_LINK } from '../../config/constants';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

const normalize = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p);

export default function Navbar() {
  const { theme } = useTheme();
  const pathname = normalize(usePathname() || '/');
  const [isOpen, setIsOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setIsOpen(false), [pathname]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Logo />

        <nav
          id="site-nav"
          aria-label="Main"
          className={`${styles.nav} ${isOpen ? styles.open : ''}`}
        >
          <ul className={styles.links}>
            {LINKS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`${styles.link} ${active ? styles.active : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href={RESUME_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-ghost ${styles.mobileResume}`}
          >
            Resume
          </a>
        </nav>

        <div className={styles.actions}>
          <Link
            href="/light-mode"
            className={styles.iconButton}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            <FontAwesomeIcon icon={theme === 'dark' ? faSun : faMoon} />
          </Link>

          <a
            href={RESUME_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-primary ${styles.resume}`}
          >
            Resume
          </a>

          <button
            type="button"
            className={`${styles.iconButton} ${styles.hamburger}`}
            onClick={() => setIsOpen((o) => !o)}
            aria-expanded={isOpen}
            aria-controls="site-nav"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            <FontAwesomeIcon icon={isOpen ? faXmark : faBars} />
          </button>
        </div>
      </div>
    </header>
  );
}
