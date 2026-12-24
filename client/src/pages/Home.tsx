/**
 * Index of published services. One column, hairline rules.
 *
 * The page exists to show what was built, so nearly every entry opens with a
 * real capture of its interface. Sites lead with the screen; apps pair a wide
 * desktop shot with the phone shots beside it; tools without a window keep the
 * name and a one-line note, because a placeholder frame would claim more than
 * exists.
 */

import { DemoVideo } from "@/components/DemoVideo";
import { getContent } from "@/content";
import type {
  App,
  DemoLabels,
  Entry,
  FootPart,
  HomeContent,
  Lang,
  Shot,
} from "@/content";

function Arrow() {
  return (
    <svg
      className="arrow"
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

/**
 * Captures on a horizontal rail. Each frame is bottom-trimmed to one height so a
 * portrait phone shot and a landscape window sit on the same baseline without
 * being stretched. The first frames load eagerly; the rest wait for the scroll.
 */
function Shots({ shots, size = "wide" }: { shots?: Shot[]; size?: "wide" | "phone" }) {
  if (!shots || shots.length === 0) return null;

  return (
    <div className={`shots shots-${size}`}>
      {shots.map((shot, index) => (
        <figure className="shot" key={shot.src}>
          <span className="shot-frame">
            <img
              src={shot.src}
              alt={shot.alt}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
            />
          </span>
          {shot.cap ? <figcaption>{shot.cap}</figcaption> : null}
        </figure>
      ))}
    </div>
  );
}

function SiteList({ entries, demoLabels }: { entries: Entry[]; demoLabels: DemoLabels }) {
  return (
    <ul className="site-list">
      {entries.map((entry) => (
        <li className="site" key={entry.name}>
          <a className="site-link" href={entry.href} target="_blank" rel="noreferrer">
            <span className="site-name">
              {entry.name}
              <Arrow />
            </span>
            <span className="site-meta">{entry.meta}</span>
            <span className="site-desc">{entry.description}</span>
          </a>
          <DemoVideo demo={entry.demo} labels={demoLabels} />
          <Shots shots={entry.shots} />
        </li>
      ))}
    </ul>
  );
}

function EntryList({
  entries,
  demoLabels,
}: {
  entries: Entry[];
  demoLabels: DemoLabels;
}) {
  return (
    <ul className="entry-list">
      {entries.map((entry) => (
        <li className="entry" key={entry.href}>
          <a className="entry-link" href={entry.href} target="_blank" rel="noreferrer">
            {entry.icon ? (
              <img
                className="entry-icon"
                src={entry.icon}
                alt=""
                width={30}
                height={30}
              />
            ) : null}
            <span className="entry-text">
              <span className="entry-name">
                {entry.name}
                <Arrow />
              </span>
              <span className="entry-meta">{entry.meta}</span>
              <span className="entry-desc">{entry.description}</span>
            </span>
          </a>
          <DemoVideo demo={entry.demo} labels={demoLabels} />
          <Shots shots={entry.shots} />
          {entry.downloads?.length ? (
            <ul className="download-row">
              {entry.downloads.map((dl) => (
                <li key={dl.href}>
                  <a
                    className={dl.primary ? "download-main" : "download"}
                    href={dl.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{dl.label}</span>
                    <span className="download-note">{dl.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

function AppList({ apps }: { apps: App[] }) {
  return (
    <ul className="app-list">
      {apps.map((app) => (
        <li className="app" key={app.name}>
          <div className="app-head">
            <a className="app-title" href={app.href} target="_blank" rel="noreferrer">
              <img className="app-icon" src={app.icon} alt="" width={32} height={32} />
              <span className="app-name">{app.name}</span>
              <Arrow />
            </a>
            <span className="app-platform">{app.platform}</span>
          </div>
          <p className="app-desc">{app.description}</p>

          {app.wide || app.tall?.length ? (
            <div
              className={`app-frame${app.wide && app.tall?.length ? " app-frame-split" : ""}`}
            >
              {app.wide ? (
                <figure className="shot shot-wide">
                  <img
                    src={app.wide.src}
                    alt={app.wide.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ) : null}
              {app.tall?.length ? <Shots shots={app.tall} size="phone" /> : null}
            </div>
          ) : null}

          <ul className="download-row">
            {app.downloads.map((dl) => (
              <li key={dl.href}>
                <a
                  className={dl.primary ? "download-main" : "download"}
                  href={dl.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{dl.label}</span>
                  <span className="download-note">{dl.note}</span>
                </a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

function Foot({ parts }: { parts: FootPart[] }) {
  return (
    <>
      {parts.map((part, index) =>
        "text" in part ? (
          <span key={index}>{part.text}</span>
        ) : (
          <a key={index} href={part.link.href} target="_blank" rel="noreferrer">
            {part.link.label}
          </a>
        ),
      )}
    </>
  );
}

export default function Home({ lang = "ja" }: { lang?: Lang }) {
  const c: HomeContent = getContent(lang);

  return (
    <div className="page">
      <a className="skip-link" href="#main-content">
        {c.skipLink}
      </a>

      <header className="site-header">
        <div className="header-inner">
          <h1 className="wordmark">
            <img src="/mark.png" alt="" width={26} height={26} />
            Tonbiattack
          </h1>
          <nav className="header-nav" aria-label={c.navLabel}>
            <a className="header-link" href="#contact">
              {c.contactNav}
            </a>
            <a
              className="header-link"
              href="https://github.com/tonbiattack"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <Arrow />
            </a>
            {c.switches.map((link) => (
              <a
                key={link.lang}
                className="header-link"
                href={link.href}
                lang={link.htmlLang}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content">
        <p className="lead">{c.lead}</p>

        <section aria-labelledby="sites-title">
          <h2 id="sites-title">{c.sitesTitle}</h2>
          <SiteList entries={c.sites} demoLabels={c.demoLabels} />
        </section>

        <section aria-labelledby="tests-title">
          <h2 id="tests-title">{c.testsTitle}</h2>
          <p className="section-desc">{c.testsDesc}</p>
          <ul className="test-list">
            {c.byTests.map((item) => (
              <li className="test-item" key={item.label}>
                <a
                  className="test-link"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="shot-frame">
                    <img
                      src={item.shot.src}
                      alt={item.shot.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="test-name">
                    {item.label} by Tests
                    <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="apps-title">
          <h2 id="apps-title">{c.appsTitle}</h2>
          <AppList apps={c.apps} />
        </section>

        <section aria-labelledby="extensions-title">
          <h2 id="extensions-title">{c.extensionsTitle}</h2>
          <ul className="ext-list">
            {c.extensions.map((ext) => (
              <li className="ext" key={ext.name}>
                <a className="ext-link" href={ext.href} target="_blank" rel="noreferrer">
                  <img
                    className="ext-icon"
                    src={ext.icon}
                    alt=""
                    width={30}
                    height={30}
                  />
                  <span className="ext-text">
                    <span className="ext-name">
                      {ext.name}
                      <Arrow />
                    </span>
                    <span className="ext-meta">{ext.meta}</span>
                    <span className="ext-desc">{ext.description}</span>
                  </span>
                </a>
                <Shots shots={ext.shots} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="oss-title">
          <h2 id="oss-title">{c.ossTitle}</h2>
          <p className="section-desc">{c.ossDesc}</p>
          <EntryList entries={c.oss} demoLabels={c.demoLabels} />
        </section>

        <section aria-labelledby="contributions-title">
          <h2 id="contributions-title">{c.contributionsTitle}</h2>
          <p className="section-desc">{c.contributionsDesc}</p>
          <img
            className="contrib-graph"
            src="https://raw.githubusercontent.com/tonbiattack/tonbiattack/main/assets/oss-contributions-light.svg"
            alt={c.contributionsGraphAlt}
            loading="lazy"
          />
          <EntryList entries={c.contributions} demoLabels={c.demoLabels} />
          <p className="section-foot">
            <Foot parts={c.contributionsFoot} />
          </p>
        </section>

        <section aria-labelledby="stack-title">
          <h2 id="stack-title">{c.stackTitle}</h2>
          <p className="section-desc">{c.stackDesc}</p>
          <dl className="stack-list">
            {c.stack.map((group) => (
              <div className="stack-group" key={group.label}>
                <dt className="stack-label">{group.label}</dt>
                <dd>
                  <ul className="stack-items">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">{c.contactTitle}</h2>
          <p className="section-desc">{c.contactDesc}</p>
          <p className="contact-note">{c.contact.note}</p>
          <div className="download-row">
            <a className="download-main" href={`mailto:${c.contact.email}`}>
              {c.contact.email}
            </a>
            <a
              className="download"
              href="https://www.linkedin.com/in/tonbiattack/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
              <Arrow />
            </a>
            <a
              className="download"
              href="https://findy-code.io/me/career-skills"
              target="_blank"
              rel="noreferrer"
            >
              Findy
              <Arrow />
            </a>
            <a
              className="download"
              href="https://github.com/tonbiattack"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <Arrow />
            </a>
          </div>
        </section>

        <section aria-labelledby="writing-title">
          <h2 id="writing-title">{c.writingTitle}</h2>
          <ul className="link-row">
            {c.writing.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                  <Arrow />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 Daichi Toyooka</span>
        <span>
          {c.footerContactLabel}{" "}
          <a href={`mailto:${c.contact.email}`}>{c.footerContactLink}</a>
          {c.footerContactAfter}
        </span>
        <span>
          {c.footerSourceLabel}{" "}
          <a
            href="https://github.com/tonbiattack/tonbiattack.github.io"
            target="_blank"
            rel="noreferrer"
          >
            {c.footerSourceLink}
          </a>
          {c.footerSourceAfter}
        </span>
      </footer>
    </div>
  );
}
