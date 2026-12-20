import { CATALOG } from "@/engine/catalog";
import { fill } from "@/engine/text";
import type { Language } from "@/engine/types";
import { WATCH } from "@/engine/watch";
import { formatDay } from "@/i18n/dates";
import type { PageText } from "@/i18n/en/page";
import { localUrl, pathOf } from "@/i18n/langs";
import { TEXTS } from "@/i18n/texts";
import { CONTACT_EMAIL, HANDBOOK_URL, OFFICIAL, REPO_URL, SUGGEST_URL } from "@/site";
import { GiantLogo } from "./GiantLogo";
import { MotionToggle } from "./MotionToggle";
import styles from "./Footer.module.css";

interface FooterLink {
  readonly label: string;
  readonly href: string;
}

type Words = PageText["footer"];

const mainLinks = (t: Words, home: string): readonly (readonly FooterLink[])[] => [
  [
    { label: t.setup, href: `${home}#setup` },
    { label: t.how, href: `${home}#understand` },
    { label: t.questions, href: `${home}#faq` },
  ],
  [
    { label: t.handbook, href: HANDBOOK_URL },
    { label: t.source, href: REPO_URL },
    { label: t.suggest, href: SUGGEST_URL },
  ],
];

const helpLinks = (t: Words, lang: Language): readonly FooterLink[] => [
  { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: t.installProblems, href: localUrl(OFFICIAL.troubleshoot, lang) },
  { label: t.uninstall, href: localUrl(OFFICIAL.uninstall, lang) },
];

const legalLinks = (t: Words, lang: Language): readonly FooterLink[] => [
  { label: t.legal, href: pathOf(lang, "/legal") },
  { label: t.license, href: `${REPO_URL}/blob/main/LICENSE` },
  { label: t.security, href: `${REPO_URL}/blob/main/SECURITY.md` },
  { label: "GitHub", href: REPO_URL },
];

function LinkList({ links, className }: { readonly links: readonly FooterLink[]; readonly className: string | undefined }) {
  return (
    <ul className={className}>
      {links.map((l) => (
        <li key={l.label}>
          <a href={l.href}>{l.label}</a>
        </li>
      ))}
    </ul>
  );
}

/** A round stamp, like a certificate: the licence of the code, written around a circle. */
function OpenSourceBadge({ label }: { readonly label: string }) {
  return (
    <svg className={styles.badge} viewBox="0 0 100 100" role="img" aria-label={label}>
      <defs>
        <path id="ring" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
      </defs>
      <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <text className={styles.badgeRing}>
        {/* textLength = the circle's length (2π × 38), so the words meet exactly where they started. */}
        <textPath href="#ring" startOffset="0" textLength="238" lengthAdjust="spacing">
          OPEN SOURCE · OPEN SOURCE · OPEN SOURCE ·
        </textPath>
      </text>
      <text x="50" y="56" textAnchor="middle" className={styles.badgeCenter}>
        MIT
      </text>
    </svg>
  );
}

/** A black panel framed by a hairline: big links on the left, small columns on the right, the name huge at the bottom. */
export function Footer({ lang }: { readonly lang: Language }) {
  const { page, app } = TEXTS[lang];
  const t = page.footer;
  return (
    <footer className={styles.footer}>
      <div className={styles.panel}>
        <div className={styles.inner}>
          <div className={styles.top}>
            <nav aria-label={t.label} className={styles.nav}>
              <p className={styles.label}>{t.navigation}</p>
              <div className={styles.navCols}>
                {mainLinks(t, pathOf(lang)).map((col) => (
                  <LinkList key={col[0]?.label} links={col} className={styles.big} />
                ))}
              </div>
            </nav>
            <div className={styles.side}>
              <div>
                <p className={styles.label}>{t.verified}</p>
                <ul className={styles.small}>
                  <li>Claude Code {WATCH.claudeCodeVersion}</li>
                  <li>{fill(t.tools, { n: CATALOG.length })}</li>
                  <li>{fill(t.checked, { date: formatDay(WATCH.checkedAt, app.dates, true) })}</li>
                </ul>
              </div>
              <div>
                <p className={styles.label}>{t.help}</p>
                <LinkList links={helpLinks(t, lang)} className={styles.small} />
              </div>
              <div>
                <p className={styles.label}>{t.contribute}</p>
                <LinkList
                  links={[
                    { label: t.byMail, href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(page.promises.suggestSubject)}` },
                    { label: t.issue, href: SUGGEST_URL },
                  ]}
                  className={styles.small}
                />
              </div>
              <div>
                <p className={styles.label}>{t.madeBy}</p>
                <ul className={styles.small}>
                  <li>{t.maker}</li>
                </ul>
              </div>
            </div>
            <OpenSourceBadge label={t.badge} />
          </div>
          <div className={styles.bottom}>
            <p>© {new Date().getFullYear()} Startite · {t.notice}</p>
            <LinkList links={legalLinks(t, lang)} className={styles.legal} />
            <MotionToggle />
          </div>
          <GiantLogo />
        </div>
      </div>
    </footer>
  );
}
