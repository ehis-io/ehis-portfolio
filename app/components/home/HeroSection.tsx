import Link from 'next/link';
import styles from '../../home.module.css';
import Topology from './Topology';
import SocialLinks from '../SocialLinks';
import { RESUME_LINK, EXPERIENCE_YEARS, TYPING_TEXT } from '../../config/constants';

interface HeroSectionProps {
  typingText: string;
}

const HeroSection = ({ typingText }: HeroSectionProps) => (
  <section className={styles.hero} aria-labelledby="hero-title">
    <div className={styles.copy}>
      <p className={styles.hello}>Hi, I&rsquo;m</p>
      <h1 id="hero-title" className={styles.name}>
        Ehis
        <br />
        Fidelis
      </h1>

      <p className={styles.role}>
        I&rsquo;ve spent the last {EXPERIENCE_YEARS} years building the parts of
        products you never see: payment rails, shipment tracking, the APIs
        behind health apps.
      </p>
      <p className={styles.tagline}>
        Most recently that&rsquo;s{' '}
        <a href="https://dutchmanbridge.com" target="_blank" rel="noopener noreferrer">
          Dutchman Bridge
        </a>{' '}
        and{' '}
        <a href="https://zemfi.ng" target="_blank" rel="noopener noreferrer">
          ZemFi
        </a>
        , which move stablecoins into ordinary bank accounts. I like systems that
        make sense, even when the world doesn&rsquo;t.
      </p>

      <p className={styles.terminal}>
        <span className="sr-only">{TYPING_TEXT}</span>
        <span className={styles.prompt} aria-hidden="true">$</span>
        <span aria-hidden="true">{typingText}</span>
        <span className={styles.cursor} aria-hidden="true" />
      </p>

      <div className={styles.actions}>
        <Link href="/projects" className="btn btn-primary">
          See what I&rsquo;ve built
        </Link>
        <a
          href={RESUME_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          Resume
        </a>
      </div>

      <div className={styles.socials}>
        <SocialLinks />
      </div>
    </div>

    <div className={styles.diagram}>
      <Topology />
    </div>
  </section>
);

export default HeroSection;
