import { CARDS, FAQ, STEPS } from "@/engine/content";
import { CONTACT_EMAIL } from "@/site";
import { translateCards } from "../build";
import type { PageText } from "../en/page";

export const DE_PAGE: PageText = {
  meta: {
    title: "Startite · Richte Claude für dich ein, mit einem einzigen Prompt",
    description:
      "Wähle, was Claude für dich tun soll. Du bekommst einen Prompt, der Claude Code Schritt für Schritt einrichtet. Kostenlos, Open Source, ohne Konto, ohne Tracking.",
    legalTitle: "Impressum und Datenschutz · Startite",
    legalDescription: "Wer Startite macht, was mit deinen Daten passiert (fast nichts) und die Nutzungsbedingungen.",
    lostTitle: "Seite nicht gefunden · Startite",
    imageAlt: "Startite: Richte Claude für dich ein, mit einem einzigen Prompt. Ein rosa Kristall als Maskottchen neben einem Claude-Fenster, das Gmail, Kalender und Notion einrichtet.",
  },
  header: {
    skip: "Zur Einrichtung springen",
    home: "Startite, Startseite",
    nav: "Hauptmenü",
    how: "So geht's",
    faq: "FAQ",
    handbook: "Handbuch",
    start: "Meinen Prompt erstellen",
    language: "Sprache",
  },
  hero: {
    title: "Richte Claude für dich ein, mit\u00a0einem\u00a0Prompt",
    subtitle: "Kein Code, auch ohne Terminal-Erfahrung. Wähle aus, füge einen Prompt ein, los geht's.",
    eyebrow: "Für deinen ersten Tag mit Claude Code",
    proof: "Kein Konto. Nichts wird gesendet.",
    haveApp: "Du nutzt schon die Claude-App?",
    haveAppLink: "Sieh, was das Terminal dazu bringt",
    how: "So funktioniert's",
    stepsLabel: "Der Ablauf",
  },
  steps: translateCards(
    STEPS,
    {
      about: ["Erzähl uns von dir", "Dein Computer, deine Sprache, wie vorsichtig Claude sein soll. Ein paar Klicks."],
      pick: ["Wähle, was Claude tut", "Hake die Tools an, die du willst. Bei jedem steht, wer es macht, und jedes gibt es auch kostenlos."],
      paste: ["Füge einen Prompt ein", "Claude richtet sich selbst ein und erklärt jeden Schritt vorher in einer Zeile."],
    },
    "de",
  ),
  verified: {
    eyebrow: "Immer geprüft",
    title: "Ehrlich aus Prinzip.",
    lead: "Tools und Befehle ändern sich. Wir prüfen sie anhand der offiziellen Dokumentation und sagen, wann.",
    changelog: "Änderungen an Claude Code gelesen bis Version {version}",
    tools: "{n} Tools anhand ihrer offiziellen Dokumentation geprüft",
    confirmed: "{name}: Einrichtung bestätigt",
    between: "zwischen {from} und {to}",
    never: "noch nicht geprüft",
    source: "Kostenlos und Open Source. Lies jede Zeile auf [GitHub](repo).",
    honest: [
      "Kein Konto, keine Cookies, kein Tracking.",
      "Deine Antworten verlassen nie deinen Browser.",
      "Startite fragt nie nach einem API-Schlüssel oder einer Kreditkarte.",
    ],
  },
  understand: {
    eyebrow: "So funktioniert's",
    title: "In 2 Minuten verstanden.",
    cards: translateCards(
      CARDS,
      {
        memory: [
          "Was Claude sich merkt",
          "Jede neue Sitzung beginnt mit einer leeren Unterhaltung. Claude Code macht sich ein paar eigene Notizen, entscheidet aber selbst, was darin steht. Startite fügt zwei Dinge hinzu, die du bestimmst: deine Hausregeln und eine kleine Notiz pro Projekt, geschrieben, wenn du save tippst.",
        ],
        "claude-md": [
          "CLAUDE.md, deine Hausregeln",
          "Eine einfache Textdatei in deinem Claude-Ordner. Claude liest sie zu Beginn jeder Sitzung: wer du bist, wie man mit dir reden soll, welche Tools du hast. Ändere sie jederzeit in deinen eigenen Worten, oder bitte Claude darum.",
        ],
        save: [
          "Warum du „save“ tippst",
          "Bei „save“ schreibt Claude auf, was ihr gemacht habt, wo ihr steht und was als Nächstes kommt, in eine kleine Datei pro Projekt. Beim nächsten Mal tippst du RESUME und den Projektnamen: Claude liest die Datei und macht dort weiter, wo ihr aufgehört habt.",
        ],
        context: [
          "Der Kontext: Claudes Schreibtisch",
          "Die ganze aktuelle Unterhaltung liegt auf Claudes Schreibtisch. Wird er voll, werden die Antworten langsamer und ungenauer. Deine Statusleiste zeigt, wie voll er ist. „save“ kurz vor 100 %: save tippen, /clear, dann RESUME. Leerer Schreibtisch, gleiches Projekt. Machst du weiter, füllt sich auch „compact“: Bei 100 % fasst Claude die Unterhaltung bald von selbst zusammen, und Details gehen verloren. Die Leiste sagt dir, was du tippen sollst.",
        ],
        limits: [
          "Guthaben und Grenzen",
          "Dein Abo gibt dir ein Kontingent, das sich alle 5 Stunden auffüllt, dazu eines pro Woche. Große Aufgaben brauchen mehr. Die Statusleiste zeigt beide und die Zeit bis zum Auffüllen. Standardmäßig wird nichts extra berechnet: Ist es leer, wartest du, bis es wieder voll ist.",
        ],
        modes: [
          "Wer entscheidet: du oder Claude?",
          "Im manuellen Modus fragt Claude vor jeder Aktion. Im Auto-Modus prüft eine Sicherheitskontrolle die Aktionen für dich. Mit Umschalt+Tab wechselst du; die Zeile unter dem Prompt zeigt den Modus. Startite lässt dich wählen und schaltet Sicherheitsprüfungen nie ab.",
        ],
      },
      "de",
    ),
  },
  promises: {
    eyebrow: "Worauf du zählen kannst",
    title: "Startite wird",
    list: [
      "bei jedem Tool sagen, wer es macht, es anhand der Dokumentation prüfen und das Datum zeigen",
      "nie ein Community-Tool für dich anhaken: Die wählst du selbst",
      "dir den manuellen Modus lassen, in dem Claude vor jeder Aktion fragt",
      "deine Dateien, Notizen und Projekte in einem einzigen Claude-Ordner auf deinem Computer halten",
      "dir jedes Mal sagen, wenn ein Tool außerhalb dieses Ordners etwas ändert",
      "ein Speichersystem einrichten, damit Claude sich an dich erinnert",
      "deine Arbeit sichern, bevor ein externes Tool drankommt, damit nichts verloren geht",
      "jeden Schritt vorher in einer Zeile erklären",
      "dir sagen, wenn ein Tool noch nicht geprüft ist, und zuerst seine Dokumentation lesen",
    ],
    suggestTitle: "Ein Tool vorschlagen",
    suggestBody:
      "Wir nehmen Tools auf, die am Anfang nützlich sind, kostenlos starten und von jemandem stammen, den wir nennen können. Community-Tools haben ihr eigenes Regal.",
    suggestMail: "Eines per E-Mail vorschlagen",
    suggestSubject: "Ein Tool für Startite",
    suggestIssue: "Du hast ein GitHub-Konto? [Öffne stattdessen ein Issue](issue).",
  },
  why: {
    eyebrow: "Für eine Freundin gemacht",
    title: "Warum Startite",
    story: [
      "Alles begann mit einer Freundin, die noch nie ein Terminal geöffnet hatte und KI lernen wollte. Jede Anleitung, die wir fanden, setzte Programmieren voraus. Also schrieben wir ein Handbuch für den Einstieg und dann einen einzigen Prompt, der alles einrichtet.",
      "Startite ist dieser Prompt, für alle: Du wählst, was du willst, Claude übernimmt die Einrichtung, und nebenbei lernst du die drei Ideen, auf die es ankommt (Gedächtnis, save, Kontext).",
    ],
    questions: "Fragen",
    faq: translateCards(
      FAQ,
      {
        terminal: [
          "Das Terminal macht mir Angst.",
          "Du fügst zwei oder drei Zeilen ein und drückst Enter. Bei jeder sagen wir dir, was du sehen solltest, wenn es geklappt hat. Danach redest du einfach mit Claude, in deinen eigenen Worten.",
          "Anthropics Anleitung für das erste Mal im Terminal",
        ],
        "no-terminal": [
          "Geht das auch ohne Terminal?",
          "Ja. Anthropic bietet auch eine Desktop-App für Claude Code an, mit Fenstern und Knöpfen. Es ist dasselbe Claude Code: Die App ist angenehmer zum Anschauen und Prüfen, das Terminal kann mehr automatisieren. Die Schritte von Startite sind für die Terminal-Version geschrieben, die diese Seite installiert.",
          "Die Desktop-App von Anthropic holen",
        ],
        "have-app": [
          "Ich habe schon die Claude-App. Warum das Terminal?",
          "Wenn du darin nur chattest, macht Claude Code den Unterschied: Es arbeitet direkt in deinen Dateien, und mit Startite macht es bei deinen Projekten dort weiter, wo du aufgehört hast. Auch die App hat Claude Code, im Tab „Code“: derselbe Motor, mit Fenstern und Knöpfen. Das Terminal kann Claude zusätzlich per Skript für dich starten und läuft fast überall, sogar auf einem Server. Die Schritte von Startite sind dafür geschrieben. Du kannst beides behalten.",
          "Beide in der Doku von Anthropic vergleichen",
        ],
        safety: [
          "Ist es sicher, eine KI an meinen Computer zu lassen?",
          "Deine Dateien liegen in einem einzigen Claude-Ordner, und du bestimmst, wie vorsichtig Claude ist. Im manuellen Modus fragt Claude vor jeder Aktion. Bei jedem Tool steht, wer es macht: Anthropic, die Firma hinter der App oder eine unabhängige Person. Community-Tools werden nie für dich angehakt. Nichts wird gesendet, gekauft oder gelöscht, ohne dich zu fragen.",
        ],
        privacy: [
          "Wohin gehen meine Daten?",
          "Startite bekommt nichts: Diese Seite läuft in deinem Browser. Was du in Claude schreibst, geht an Anthropic, wie in der Claude-App. In den Datenschutzeinstellungen von Claude bestimmst du, ob es zur Verbesserung der Modelle genutzt werden darf; davon hängt auch ab, wie lange es gespeichert wird.",
          "Wie Anthropic deine Daten nutzt",
        ],
        cost: [
          "Was kostet das?",
          "Startite ist kostenlos und Open Source. Du brauchst ein Claude-Abo ab Pro, denn der kostenlose Tarif enthält Claude Code nicht. Jedes Tool, das wir vorschlagen, gibt es auch kostenlos.",
          "Claude-Tarife und Preise",
        ],
        more: [
          "Wie finde ich später weitere Skills?",
          "Fang klein an. Sobald du ein paar Projekte hast, tippe /lvlup in Claude: Es liest deine Notizen, zeigt, was du am meisten machst und welche Tools schlafen, und schlägt eine einzige Ergänzung vor, mit Hersteller und Gewicht. Brauchst du nichts, sagt es das. Nichts wird vor deinem Ja installiert. Und wenn dir unsere Liste irgendwann zu klein ist, sagt es dir das und zeigt, wie es weitergeht: Anthropics Marktplatz, selbst gemachte Skills und kostenlose Lektionen.",
          "Anthropics Marktplatz ansehen",
        ],
        comeback: [
          "Ich habe Claude seit Monaten nicht benutzt.",
          "Claude Code aktualisiert sich beim Start selbst. Um auch deinen Startite-Ordner auf den neuesten Stand zu bringen, wähle in Schritt 1 „Schon mit Startite eingerichtet“: Du bekommst einen Prompt, der deine Tools prüft und neue hinzufügt, ohne etwas zu löschen. In Claude macht das Wort CHECKUP eine schnelle Prüfung, und /lvlup sagt dir, wenn es einen unserer Skills in neuer Version gibt.",
          "Wie sich Claude Code aktualisiert",
        ],
        undo: [
          "Wie mache ich das alles rückgängig?",
          "Dein Claude-Ordner ist ein normaler Ordner: Lösch ihn, und deine Notizen und Projekte sind weg. Verbundene Apps (Gmail, Notion und andere) trennst du in den Einstellungen deines Claude-Kontos. Für Claude Code selbst gibt es offizielle Schritte zur Deinstallation.",
          "Claude Code deinstallieren",
        ],
        stuck: [
          "Ich komme nicht weiter. Wer hilft?",
          "Sag zuerst Claude, was du auf dem Bildschirm siehst: Es erklärt seine eigenen Meldungen gut. Scheitert schon die Installation, führt Schritt A deines Ergebnisses zu Anthropics Hilfeseite. Immer noch nichts? Schreib uns.",
          `An ${CONTACT_EMAIL} schreiben`,
        ],
      },
      "de",
    ),
  },
  ready: {
    eyebrow: "Open Source",
    title: "Kostenlos und Open Source.",
    lead: "Jede Zeile von Startite liegt auf GitHub. Lies sie, bevor du etwas einfügst.",
    view: "Auf GitHub ansehen",
  },
  footer: {
    label: "Fußzeile",
    navigation: "Navigation",
    setup: "Deine Einrichtung",
    how: "So funktioniert's",
    questions: "Fragen",
    handbook: "Handbuch (Englisch)",
    source: "Quellcode",
    suggest: "Tool vorschlagen",
    verified: "Geprüft",
    tools: "{n} Tools, jedes mit Hersteller",
    checked: "Geprüft am {date}",
    help: "Hilfe",
    installProblems: "Probleme bei der Installation",
    uninstall: "Claude Code deinstallieren",
    contribute: "Mitmachen",
    byMail: "Per E-Mail vorschlagen",
    issue: "Ein Issue öffnen",
    madeBy: "Gemacht von",
    maker: "Yankel, mit Claude",
    legal: "Impressum und Datenschutz",
    license: "Lizenz",
    security: "Sicherheit",
    badge: "Open Source, MIT-Lizenz",
    notice: "Keine Verbindung zu Anthropic. Claude und Claude Code sind Marken von Anthropic.",
  },
  legal: {
    title: "Impressum und Datenschutz",
    lead: "Kurz gesagt: kein Konto, keine Cookies, kein Tracking. Diese Website ist kostenlos und Open Source.",
    updated: "Zuletzt aktualisiert: {date}",
    whoTitle: "Wer diese Website macht",
    who: [
      "Startite ist ein persönliches, kostenloses Open-Source-Projekt von Yankel in Frankreich. Es verkauft nichts und zeigt keine Werbung. Einen Menschen erreichst du unter [{mail}](mail).",
      "Die Website wird gehostet von Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA ([cloudflare.com](cloudflare)).",
      "Startite steht in keiner Verbindung zu Anthropic. Claude und Claude Code sind Marken von Anthropic.",
    ],
    dataTitle: "Deine Daten",
    data: [
      "**Was du auf der Website auswählst und eintippst**, bleibt in deinem Browser. Dein Prompt entsteht dort, und wir erhalten ihn nie. Fügst du ihn in Claude ein, geht er an Anthropic, zu den Bedingungen von Anthropic.",
      "**Cookies:** keine, deshalb gibt es auch kein Banner. Dein Browser merkt sich nur zwei Einstellungen, falls du sie änderst: Animationen angehalten und der kleine Kristall geschlossen. Sie werden nie an uns gesendet.",
      "**Besuche:** Wir nutzen keine Analysewerkzeuge. Wie jeder Hoster verarbeitet Cloudflare deine IP-Adresse, um die Website auszuliefern und zu schützen.",
      "**E-Mails:** Wenn du uns schreibst, nutzen wir deine Adresse und deine Nachricht nur, um dir zu antworten, und bewahren sie nicht länger als dafür nötig auf. Das Postfach liegt bei OVHcloud, einem französischen Unternehmen.",
    ],
    rights:
      "Du kannst unter [{mail}](mail) verlangen, zu sehen, zu korrigieren oder zu löschen, was wir über dich haben. Stellt dich unsere Antwort nicht zufrieden, kannst du dich bei der französischen Datenschutzbehörde [CNIL](cnil) oder bei der Behörde deines Landes beschweren.",
    termsTitle: "Nutzungsbedingungen",
    terms: [
      "Startite ist kostenlos und wird so bereitgestellt, wie es ist, ohne Gewähr. Wir prüfen jedes Tool der Liste, haben aber keinen Einfluss darauf, wie es sich später ändert.",
      "Claude Code und die Tools gehören ihren Herstellern, jeweils mit eigenen Bedingungen und Preisen. Lies, was Claude dich fragt, bevor du Ja sagst, und behalte eine Kopie der Dateien, die dir wichtig sind.",
      "Du darfst den Code unter der [MIT-Lizenz](mit) weiterverwenden, das Handbuch und die Texte unter [Creative Commons Attribution 4.0](cc).",
    ],
  },
};
