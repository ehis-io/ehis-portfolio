import styles from './project.module.css';

type Project = {
  title: string;
  description?: string;
  stack: string[];
  imageUrl?: string;
  link: string;
  /** Logos are letterboxed instead of cropped */
  logo?: boolean;
};

const projects: Project[] = [
  {
    title: 'Dutchman Bridge',
    description:
      'Settlement rails between stablecoins and fiat: an API for off-ramping USDT, USDC and cNGN to bank accounts in African markets, with verification, pricing, custody and a double-entry ledger built in.',
    stack: ['Node.js', 'React', 'Web3', 'Blockchain'],
    imageUrl: '/ehis-portfolio/projects/dutchman_bridge_site.jpg',
    link: 'https://dutchmanbridge.com',
  },
  {
    title: 'ZemFi',
    imageUrl: '/ehis-portfolio/projects/zemfi_site.jpg',
    description:
      'Cross-border payments settled in USDT and USDC: pay bank accounts abroad, get paid by international clients, and hold a dollar-pegged balance in between.',
    stack: ['Stablecoins', 'Payments'],
    link: 'https://zemfi.ng',
  },
  {
    title: 'HerSync',
    description:
      'AI-powered menstrual health app with a NestJS and Python backend: personalized cycle prediction and anomaly detection.',
    stack: ['Node.js', 'Python', 'PostgreSQL'],
    imageUrl:
      'https://res.cloudinary.com/podcast-file/image/upload/v1747433667/hersync_lb32te.jpg',
    link: 'https://hersync.app',
  },
  {
    title: 'Wasset',
    description:
      'Designed and built the backend for a real estate platform in NestJS, with real-time bidding and notifications.',
    stack: ['Node.js', 'PostgreSQL'],
    imageUrl:
      'https://res.cloudinary.com/podcast-file/image/upload/v1747434729/logo-new_ye2pth.webp',
    logo: true,
    link: 'https://thewaseet.com',
  },
  {
    title: 'Abaru Logistics',
    description:
      'Order management APIs handling 4,000+ shipments a month, plus real-time tracking over WebSockets and Redis that cut ETA errors by 35%.',
    stack: ['Node.js', 'PostgreSQL', 'Redis', 'WebSockets'],
    imageUrl:
      'https://res.cloudinary.com/podcast-file/image/upload/v1747433153/abaru_logo_ixflzf.jpg',
    link: 'https://abaru.io',
  },
  {
    title: 'Trade Assist',
    description:
      'A Flutter trading companion with stop-loss, take-profit and position-size calculators, performance analytics, and a Go backend for sync and auth.',
    stack: ['Flutter', 'Go'],
    imageUrl:
      'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=800',
    link: '',
  },
  {
    title: 'MomentsX',
    description:
      'An AI-powered hosting and ticketing platform for special experiences and social events, with personalized recommendations.',
    stack: ['Node.js', 'PostgreSQL'],
    imageUrl: 'https://momentsxnately.com/wp-content/uploads/2025/02/MS1.png',
    link: 'https://momentsxnately.com',
  },
  {
    title: 'Tafipal',
    description:
      'A ticketing platform for booking experiences like tours and social events.',
    stack: ['Node.js', 'PostgreSQL'],
    imageUrl:
      'https://res.cloudinary.com/tafi-cloud/image/upload/v1672161120/email-template/Tafipal_ALONE_rvgoi1.png',
    logo: true,
    link: 'https://tafipal.com',
  },
  {
    title: 'Dutch Token Swap',
    description:
      'Full-stack DeFi app for staking, yield farming, borrowing and lending, valuing positions with Chainlink price feeds and issuing rewards.',
    stack: ['Solidity', 'Python', 'React'],
    imageUrl:
      'https://res.cloudinary.com/podcast-file/image/upload/v1747432797/web-image_bl8bk2.png',
    link: 'https://github.com/ehis-io/dutch_token_farm',
  },
  {
    title: 'web3.py',
    description:
      'Contributions to the Python interface for interacting with Ethereum and its ecosystem.',
    stack: ['Python'],
    imageUrl: '/ehis-portfolio/projects/web3_python_graphic_1780909783606.png',
    link: 'https://github.com/ehis-io/web3.py',
  },
  {
    title: 'MG30 Screen Simulator',
    description: 'A screen simulator for the MG30 guitar processor, compatible with firmware v5.',
    stack: ['JavaScript'],
    imageUrl: '/ehis-portfolio/projects/mg30_pedal_logo_1780924700585.png',
    link: 'https://github.com/ehis-io/native-app',
  },
  {
    title: 'streaming-mobile',
    description: 'Mobile interface for a streaming application.',
    stack: ['HTML', 'CSS'],
    imageUrl: '/ehis-portfolio/projects/streaming_mobile_ui_1780909813802.png',
    link: 'https://github.com/ehis-io/streaming-mobile',
  },
  // TODO: add description, stack, image and link
  {
    title: 'Smart Will',
    imageUrl: '/ehis-portfolio/projects/smart_will_cover.svg',
    stack: [],
    link: '',
  },
  {
    title: 'V Monie',
    imageUrl: '/ehis-portfolio/projects/v_monie_cover.svg',
    stack: [],
    link: 'https://vmonieweb.ng',
  },
];

const linkLabel = (link: string) =>
  link.includes('github.com') ? 'View source' : 'Visit site';

export default function ProjectsPage() {
  return (
    <div className="page">
      <header className={styles.header}>
        <h1 className="page-title">Projects</h1>
        <p className="page-lead">
          Things I&rsquo;ve built or helped build, from payment rails and
          logistics APIs to health and trading apps.
        </p>
      </header>

      <ul className={styles.grid}>
        {projects.map((p, i) => (
          <li
            key={p.title}
            className={`${styles.card} ${i === 0 ? styles.featured : ''}`}
          >
            <div className={`${styles.media} ${p.logo ? styles.logo : ''}`}>
              {p.imageUrl ? (
                <img src={p.imageUrl} alt="" loading={i < 3 ? 'eager' : 'lazy'} />
              ) : (
                <span className={styles.placeholder} aria-hidden="true">
                  {p.title
                    .split(/\s+/)
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 2)}
                </span>
              )}
            </div>

            <div className={styles.body}>
              <h2 className={styles.title}>
                {p.link ? (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.stretched}
                  >
                    {p.title}
                  </a>
                ) : (
                  p.title
                )}
              </h2>
              {p.description && (
                <p className={styles.description}>{p.description}</p>
              )}

              <div className={styles.meta}>
                <p className={styles.stack}>
                  {p.stack.length > 0 && (
                    <>
                      <span className="sr-only">Built with </span>
                      {p.stack.join(', ')}
                    </>
                  )}
                </p>
                <span className={p.link ? styles.cta : styles.private}>
                  {p.link ? linkLabel(p.link) : 'Private project'}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className={styles.more}>
        <p>More experiments and open-source work live on GitHub.</p>
        <a
          href="https://github.com/ehis-io"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost"
        >
          See all repositories
        </a>
      </div>
    </div>
  );
}
