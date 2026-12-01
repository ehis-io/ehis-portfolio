'use client';

import { useState } from 'react';
import { FaWhatsapp, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import styles from './contact.module.css';
import SocialLinks from '../components/SocialLinks';

const EMAIL = 'meelisfidelis@gmail.com';

export default function ContactPage() {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  // Assembled at runtime to keep the number out of simple scrapers.
  const phoneNumber = `+234${'706'}${'046'}${'4123'}`;

  const handlePhone = async () => {
    if (!revealed) {
      setRevealed(true);
      return;
    }
    try {
      await navigator.clipboard.writeText(phoneNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="page">
      <div className={styles.layout}>
        <header>
          <h1 className="page-title">Get in touch</h1>
          <p className="page-lead">
            Have a system that needs building, or one that needs fixing? Reach
            me any of these ways and I&rsquo;ll get back to you.
          </p>
          <div className={styles.socials}>
            <SocialLinks />
          </div>
        </header>

        <ul className={styles.channels}>
          <li>
            <a
              href="https://wa.me/2347060464123"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.channel}
            >
              <FaWhatsapp className={styles.icon} aria-hidden="true" />
              <span className={styles.label}>
                WhatsApp
                <span className={styles.value}>Fastest way to reach me</span>
              </span>
              <span className={styles.action}>Start a chat</span>
            </a>
          </li>

          <li>
            <a href={`mailto:${EMAIL}`} className={styles.channel}>
              <FaEnvelope className={styles.icon} aria-hidden="true" />
              <span className={styles.label}>
                Email
                <span className={styles.value}>{EMAIL}</span>
              </span>
              <span className={styles.action}>Write an email</span>
            </a>
          </li>

          <li>
            <button type="button" className={styles.channel} onClick={handlePhone}>
              <FaPhoneAlt className={styles.icon} aria-hidden="true" />
              <span className={styles.label}>
                Phone
                <span className={styles.value}>
                  {revealed ? phoneNumber : 'Hidden to reduce spam'}
                </span>
              </span>
              <span className={styles.action} aria-live="polite">
                {!revealed ? 'Show number' : copied ? 'Copied' : 'Copy number'}
              </span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
