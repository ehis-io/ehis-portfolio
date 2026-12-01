'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import styles from './light-mode.module.css';
import { useTheme } from '../hooks/theme-context';

const MAX_DODGES = 15;

export default function LightModePage() {
  const [position, setPosition] = useState({ top: 55, left: 50 });
  const [dodges, setDodges] = useState(0);
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const goingLight = theme === 'dark';

  const dodge = () => {
    if (!goingLight || dodges >= MAX_DODGES) return;
    setPosition({
      top: Math.floor(Math.random() * 60) + 25,
      left: Math.floor(Math.random() * 80) + 10,
    });
    setDodges((d) => d + 1);
  };

  const handleClick = () => {
    setTheme(goingLight ? 'light' : 'dark');
    router.push('/');
  };

  return (
    <div className={styles.stage}>
      <div className={styles.copy}>
        <p className={styles.quote}>
          {goingLight
            ? '“Behold the dreaded light mode. Only the worthy may click the sun to awaken it.”'
            : '“You have seen the light. Click the moon to return to the dark.”'}
        </p>
        {goingLight && dodges > 0 && (
          <p className={styles.hint}>
            {dodges >= MAX_DODGES
              ? 'Fine. It will hold still now.'
              : `Dodged ${dodges} of ${MAX_DODGES} times.`}
          </p>
        )}
      </div>

      <button
        type="button"
        aria-label={goingLight ? 'Enable light mode' : 'Enable dark mode'}
        className={styles.button}
        style={{ top: `${position.top}%`, left: `${position.left}%` }}
        onMouseEnter={dodge}
        onClick={handleClick}
      >
        <FontAwesomeIcon icon={goingLight ? faSun : faMoon} />
      </button>
    </div>
  );
}
