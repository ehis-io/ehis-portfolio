import styles from './about.module.css';
import { RESUME_LINK } from '../config/constants';

export default function About() {
  return (
    <div className="page">
      <div className={styles.layout}>
        <header className={styles.intro}>
          <h1 className="page-title">About</h1>
          <p className={styles.note}>the short version</p>
        </header>

        <div className={styles.prose}>
          <p className={styles.lead}>
            I&rsquo;m a backend engineer. I like the unglamorous parts: the
            ledger that has to balance, the queue that can&rsquo;t drop a
            message, the API that has to stay up at 2am.
          </p>
          <p>
            Most of my work is in Go, Python and NestJS. I&rsquo;ve built a
            real estate auction platform with live bidding, tracking for a
            logistics company moving thousands of shipments a month, and the
            backend and machine learning pipeline for a health app. These days
            I spend most of my time on stablecoin settlement: getting USDT and
            USDC into ordinary bank accounts and making sure every transfer can
            be reconciled afterwards.
          </p>
          <p>
            I care more about things working than looking clever. Good systems
            should be boring to operate.
          </p>

          <h2 className={styles.subhead}>When I&rsquo;m not at a terminal</h2>
          <p>
            I play guitar (badly enough to keep practicing), watch the markets
            more than I probably should, poke at security puzzles, and read
            philosophy. Blockchain started as a hobby and turned into a job.
          </p>

          <h2 className={styles.subhead}>Tools I reach for</h2>
          <p className={styles.tools}>
            Go, Python, TypeScript and NestJS on the backend. PostgreSQL and
            Redis for data. WebSockets when things need to be live. Solidity
            when it has to be on-chain, and Flutter or React when I need a
            front end.
          </p>

          <p className={styles.resume}>
            Want the formal version?{' '}
            <a href={RESUME_LINK} target="_blank" rel="noopener noreferrer">
              Read my resume
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
