import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Rich } from "@/components/Rich";
import { fill } from "@/engine/text";
import type { Language } from "@/engine/types";
import { formatDay } from "@/i18n/dates";
import { TEXTS } from "@/i18n/texts";
import { CONTACT_EMAIL, REPO_URL } from "@/site";
import styles from "./legal.module.css";

/** Change this date with the text, in the four languages. */
const UPDATED = "2026-12-16";

const links = (lang: Language): Readonly<Record<string, string>> => ({
  mail: `mailto:${CONTACT_EMAIL}`,
  cloudflare: "https://www.cloudflare.com",
  cnil: lang === "fr" ? "https://www.cnil.fr/fr" : "https://www.cnil.fr/en",
  mit: `${REPO_URL}/blob/main/LICENSE`,
  cc: `${REPO_URL}/blob/main/LICENSE-CONTENT`,
});

export function LegalView({ lang }: { readonly lang: Language }) {
  const { page, app } = TEXTS[lang];
  const t = page.legal;
  const rich = (text: string) => <Rich text={text.replace("{mail}", CONTACT_EMAIL)} links={links(lang)} />;
  const list = (lines: readonly string[]) => (
    <ul>
      {lines.map((line) => (
        <li key={line}>{rich(line)}</li>
      ))}
    </ul>
  );
  return (
    <>
      <Header lang={lang} page="/legal" />
      <main className={styles.page} id="setup">
        <p className={styles.code}>&gt; legal</p>
        <h1 className={styles.title}>{t.title}</h1>
        <p className={styles.lead}>{t.lead}</p>
        <p className={styles.date}>{fill(t.updated, { date: formatDay(UPDATED, app.dates, true) })}</p>

        <section>
          <h2>{t.whoTitle}</h2>
          {t.who.map((line) => (
            <p key={line}>{rich(line)}</p>
          ))}
        </section>

        <section>
          <h2>{t.dataTitle}</h2>
          {list(t.data)}
          <p>{rich(t.rights)}</p>
        </section>

        <section>
          <h2>{t.termsTitle}</h2>
          {list(t.terms)}
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
