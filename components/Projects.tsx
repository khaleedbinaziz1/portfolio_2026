import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';
import type { Project } from '@/types';

const [inertia, ...others] = projects;
const cards = others.slice(0, 4);
const rows = others.slice(4);

const FEATURES = [
  ['Builds real apps', 'Next.js and Vite projects with real files, running in a live in-browser preview.'],
  ['Shows every step', 'A live plan and a feed of every file it reads or writes. Stop it any time.'],
  ['Asks before risky moves', 'Pushes, deletes, deploys and database changes wait for your approval.'],
  ['Remembers your project', 'Chats, files and preferences carry over, so each request builds on the last.'],
  ['Skills that grow', 'Follows tested SKILL.md playbooks, and writes new ones itself.'],
  ['Your keys, your code', 'Free models by default or any provider’s key. Push to GitHub or export a ZIP.'],
];

function Shot({ p }: { p: Project }) {
  return (
    <div className="h-shot">
      <div className="h-shot__bar" aria-hidden><i /><i /><i /></div>
      <div className="h-shot__img">
        <Image src={p.image!} alt={`${p.name} screenshot`} fill sizes="(max-width: 860px) 92vw, 560px" />
      </div>
    </div>
  );
}

function Tags({ p }: { p: Project }) {
  return (
    <ul className="h-tags">
      {p.tech.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Links({ p }: { p: Project }) {
  return (
    <div className="h-links">
      {p.caseStudy && <Link href={p.caseStudy}>Case study →</Link>}
      {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live site ↗</a>}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="h-wrap h-work">
      <p className="h-kicker">Selected work</p>
      <h2>Products shipped to real people.</h2>
      <p className="h-lede">Platforms I’ve designed, built and launched: AI developer tools, civic data, retail, bookings and commerce.</p>

      <article className="h-flag">
        <div className="h-flag__top">
          <div>
            <p className="h-flag__kicker">Flagship · Founder &amp; lead engineer · Open source · Apache-2.0</p>
            <h3>{inertia.name}: the AI engineer that actually ships.</h3>
            <p>{inertia.longDescription}</p>
            <a href={inertia.live} target="_blank" rel="noreferrer" className="h-btn h-btn--light">Try Inertia live ↗</a>
          </div>
          <Shot p={inertia} />
        </div>
        <ul className="h-flag__features">
          {FEATURES.map(([title, text]) => (
            <li key={title}>
              <b>{title}</b>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </article>

      <div className="h-cards">
        {cards.map((p) => (
          <article key={p.id}>
            <Shot p={p} />
            <p className="h-cards__cat">{p.category}</p>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <Tags p={p} />
            <Links p={p} />
          </article>
        ))}
      </div>

      <h3 className="h-work__more">More projects</h3>
      <ul className="h-rows">
        {rows.map((p) => (
          <li key={p.id}>
            <b>{p.name}</b>
            <span>{p.category}</span>
            <span>{p.tech.slice(0, 3).join(' · ')}</span>
            <Links p={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
