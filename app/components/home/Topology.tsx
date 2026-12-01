import styles from './topology.module.css';

/**
 * A small service map: requests travel from the client through the edge
 * into services and storage. Packets ride the links via <animateMotion>;
 * they are hidden when the visitor prefers reduced motion.
 */

type Node = { id: string; label: string; x: number; y: number; hot?: boolean };

const NODES: Node[] = [
  { id: 'client', label: 'client', x: 50, y: 210 },
  { id: 'edge', label: 'edge', x: 160, y: 210 },
  { id: 'api', label: 'api', x: 270, y: 210, hot: true },
  { id: 'queue', label: 'queue', x: 390, y: 80 },
  { id: 'auth', label: 'auth', x: 390, y: 300 },
  { id: 'db', label: 'postgres', x: 510, y: 210 },
  { id: 'cache', label: 'redis', x: 510, y: 340 },
];

// Orthogonal "schematic" wires, drawn left → right so packets flow downstream.
const LINKS: { id: string; d: string; dur: number; begin: number }[] = [
  { id: 'l-client-edge', d: 'M88 210 H122', dur: 1.2, begin: 0 },
  { id: 'l-edge-api', d: 'M198 210 H232', dur: 1.2, begin: 0.5 },
  { id: 'l-api-queue', d: 'M308 210 H330 V80 H352', dur: 1.8, begin: 1.1 },
  { id: 'l-api-auth', d: 'M308 210 H330 V300 H352', dur: 1.6, begin: 0.3 },
  { id: 'l-api-db', d: 'M308 210 H472', dur: 1.8, begin: 2.2 },
  { id: 'l-auth-db', d: 'M428 300 H450 V210 H472', dur: 1.4, begin: 2.9 },
  { id: 'l-auth-cache', d: 'M428 300 H450 V340 H472', dur: 1.2, begin: 1.7 },
];

const W = 76;
const H = 32;

export default function Topology() {
  return (
    <figure className={styles.figure}>
      <svg
        className={styles.svg}
        viewBox="0 50 560 320"
        role="img"
        aria-labelledby="topo-title"
      >
        <title id="topo-title">
          A service map: a client request passes through an edge gateway to the
          API, which calls the auth service, a queue and Postgres; auth uses
          Postgres and Redis.
        </title>

        <g className={styles.links}>
          {LINKS.map((l, i) => (
            <path
              key={l.id}
              id={l.id}
              d={l.d}
              pathLength={1}
              className={styles.link}
              style={{ animationDelay: `${0.25 + i * 0.12}s` }}
            />
          ))}
        </g>

        <g className={styles.packets} aria-hidden="true">
          {LINKS.map((l) => (
            <circle key={l.id} r="3.5" className={styles.packet}>
              <animateMotion
                dur={`${l.dur}s`}
                begin={`-${l.begin}s`}
                repeatCount="indefinite"
                keyPoints="0;1"
                keyTimes="0;1"
                calcMode="linear"
              >
                <mpath href={`#${l.id}`} />
              </animateMotion>
            </circle>
          ))}
        </g>

        <g>
          {NODES.map((n, i) => (
            <g
              key={n.id}
              className={`${styles.node} ${n.hot ? styles.hot : ''}`}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <rect
                x={n.x - W / 2}
                y={n.y - H / 2}
                width={W}
                height={H}
                rx={4}
              />
              <circle cx={n.x - W / 2 + 11} cy={n.y} r={3} className={styles.led} />
              <text x={n.x + 6} y={n.y + 4} textAnchor="middle">
                {n.label}
              </text>
            </g>
          ))}
        </g>

        {/* Pen annotations */}
        <g className={styles.notes} aria-hidden="true">
          <text x="120" y="122" transform="rotate(-4 120 122)">
            where I usually live
          </text>
          <path d="M214 132 C 236 142, 250 158, 258 182" />
          <path d="M249 174 L 259 186 L 264 171" />

          <text x="22" y="268" transform="rotate(3 22 268)">
            you, probably
          </text>
          <path d="M44 252 C 42 244, 44 236, 48 230" />

          <path
            className={styles.circle}
            d="M214 200 C 232 178, 322 180, 330 204 C 338 232, 250 240, 220 226 C 204 218, 206 204, 224 194"
          />
        </g>
      </svg>
    </figure>
  );
}
