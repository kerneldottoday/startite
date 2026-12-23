import { CONTACT_EMAIL, OFFICIAL } from "../site";

/** Page copy (English v1). Facts rechecked against code.claude.com and support.claude.com on 09/12/2026. */

export interface Card {
  readonly id: string;
  readonly title: string;
  readonly body: string;
  /** An official page (or our mailbox) that says more. */
  readonly link?: { readonly label: string; readonly href: string };
}

export const HERO = {
  /** The two non-breaking spaces keep "in one prompt" on one line. */
  title: "Set up Claude for you, in\u00a0one\u00a0prompt",
  subtitle: "No code, even if you've never opened a terminal. Pick what you want, paste one prompt, go.",
  /** The small line above the title: who this page is for. */
  eyebrow: "For your first day with Claude Code",
  /** The line under the buttons: the fear it lifts before the click. Both are true (see the legal page). */
  proof: "No account. Nothing is sent.",
  /** For people who already chat in the Claude app and wonder why they would install anything else. Opens the FAQ answer. */
  haveApp: "Already use the Claude app?",
  haveAppLink: "See what the terminal adds",
} as const;

/** The three steps, in the band under the hero. Same words as the three sections below. */
export const STEPS: readonly Card[] = [
  {
    id: "about",
    title: "Tell us about you",
    body: "Your computer, your language, how careful Claude should be. A few clicks.",
  },
  {
    id: "pick",
    title: "Pick what Claude does",
    body: "Tick the tools you want. Each one says who makes it and has a free option.",
  },
  {
    id: "paste",
    title: "Paste one prompt",
    body: "Claude sets itself up, and explains each step in one line before doing it.",
  },
];

/** Shown before step 1, so nobody finds out halfway that they can't finish. */
export const BEFORE: readonly Card[] = [
  {
    id: "computer",
    title: "A Mac, Windows or Linux computer",
    body: "Not a phone or a tablet. On one of those? Pick your options here, then send yourself the link.",
  },
  {
    id: "plan",
    title: "A paid Claude plan",
    body: "Pro or above: the free plan doesn't include Claude Code.",
    link: { label: "See the prices", href: OFFICIAL.pricing },
  },
  {
    id: "time",
    title: "Half an hour of quiet",
    body: "Installing takes a few minutes. Then Claude asks you a few questions and sets things up while you watch.",
  },
];

export const CARDS: readonly Card[] = [
  {
    id: "memory",
    title: "What Claude remembers",
    body: "Each new session starts with an empty conversation. Claude Code keeps a few notes of its own, but it decides what goes in them. Startite adds two things you control: your house rules, and one small note per project, written when you type save.",
  },
  {
    id: "claude-md",
    title: "CLAUDE.md, your house rules",
    body: "A plain text file in your Claude folder. Claude reads it at the start of every session: who you are, how you like to be talked to, which tools you have. Change it any time, in plain English, or ask Claude to change it for you.",
  },
  {
    id: "save",
    title: "Why you type \"save\"",
    body: "\"save\" makes Claude write down what you did, where you are and what's next, in a small file per project. Next time, type RESUME and the project name: Claude reads that file and picks up where you stopped.",
  },
  {
    id: "context",
    title: "The context: Claude's desk",
    body: "Everything in the current conversation sits on Claude's desk. When the desk gets full, answers get slower and less sharp. Your status bar shows how full it is. \"save\" near 100%: type save, /clear, then RESUME. Fresh desk, same project. If you keep going, \"compact\" fills up too: at 100%, Claude is about to sum up the chat by itself, and details get lost. The bar tells you what to type.",
  },
  {
    id: "limits",
    title: "Credits and limits",
    body: "Your plan gives you an allowance that refills every 5 hours, plus a weekly one. Big tasks use more. The status bar shows both, with the time until they refill. By default nothing extra is charged: when it runs out, you wait for the refill.",
  },
  {
    id: "modes",
    title: "Who decides: you or Claude?",
    body: "In Manual mode, Claude asks before every action. In auto mode, a safety checker reviews its actions for you. Press Shift+Tab to switch; the line under the prompt shows the mode. Startite lets you choose, and never turns safety checks off.",
  },
];

export const PROMISES: readonly string[] = [
  "say who makes each tool, check it against its documentation, and show the date",
  "never tick a community tool for you: those are yours to choose",
  "let you choose Manual mode, where Claude asks before every action",
  "keep your files, notes and projects in one Claude folder on your computer",
  "say so each time a tool changes something outside that folder",
  "set up a save system so Claude remembers you",
  "save your work before any outside tool is touched, so nothing is lost",
  "explain each step in one line before doing it",
  "tell you when a tool is not verified yet, and check its docs first",
];

/** Right above the tools: why the page ticks a few of them, and what comes later. */
export const WHY_FEW = {
  title: "Why start small?",
  body: "On day one, you can't know what you'll need. So we start you with a few tools we checked, and you learn to use them well. After a few projects, your own work shows what's missing: type /lvlup, and Claude suggests one thing to add, or nothing.",
} as const;

/** The hero's "Honest by design" list. Kept out of PROMISES so nothing is said twice. */
export const HONEST: readonly string[] = [
  "No account, no cookies, no tracking.",
  "Your answers never leave your browser.",
  "Startite never asks for an API key or a credit card.",
];

/** The question the hero links to. */
export const HAVE_APP = "have-app";

/** The address of one question on the page: following it opens the answer (see scroll.ts). */
export const faqAnchor = (id: string): string => `faq-${id}`;

export const FAQ: readonly Card[] = [
  {
    id: "terminal",
    title: "The terminal scares me.",
    body: "You'll paste two or three lines and press Enter. For each one we tell you what you should see when it worked. After that, you just talk to Claude in plain English.",
    link: { label: "Anthropic's own guide for first-time terminal users", href: OFFICIAL.terminalGuide },
  },
  {
    id: "no-terminal",
    title: "Can I do this without a terminal?",
    body: "Yes. Anthropic also makes a desktop app for Claude Code, with windows and buttons. It's the same Claude Code: the app is nicer for looking at things and reviewing changes, the terminal goes further for automation. Startite's steps are written for the terminal version, the one this page installs.",
    link: { label: "Get the desktop app from Anthropic", href: OFFICIAL.desktopApp },
  },
  {
    id: HAVE_APP,
    title: "I already have the Claude app. Why the terminal?",
    body: "If you use the app to chat, the real change is Claude Code: it works directly in your files, and with Startite it picks up your projects where you left them. The app has Claude Code too, in its Code tab: same engine, with windows and buttons. The terminal adds scripts that run Claude for you, and works almost anywhere, even on a server. Startite's steps are written for it. You can keep both.",
    link: { label: "Compare the two in Anthropic's docs", href: OFFICIAL.desktopCompare },
  },
  {
    id: "safety",
    title: "Is it safe to let an AI touch my computer?",
    body: "Your files live in one Claude folder, and you choose how careful Claude is. In Manual mode it asks before every action. Every tool says who makes it: Anthropic, the app\u2019s own company, or an independent author. Community tools are never ticked for you. Nothing is sent, bought or deleted without asking you.",
  },
  {
    id: "privacy",
    title: "Where does my data go?",
    body: "Startite receives nothing: this page runs in your browser. What you type in Claude goes to Anthropic, like in the Claude app. In your Claude privacy settings you choose whether it may be used to improve their models; that choice also changes how long it is kept.",
    link: { label: "How Anthropic uses your data", href: OFFICIAL.dataUsage },
  },
  {
    id: "cost",
    title: "How much does it cost?",
    body: "Startite is free and open source. You need a Claude Pro plan or above, because the free plan doesn't include Claude Code. Every tool we suggest has a free option.",
    link: { label: "Claude plans and prices", href: OFFICIAL.pricing },
  },
  {
    id: "more",
    title: "How do I find more skills later?",
    body: "Start light. Once you have a few projects, type /lvlup in Claude: it reads your own notes, shows what you do most and which tools sleep, and suggests one addition, with who makes it and what it weighs. If you need nothing, it says so. Nothing is installed before your yes. And the day our list is too small for you, it tells you, and shows you where to go next: Anthropic's own marketplace, skills you make yourself, and free lessons.",
    link: { label: "See Anthropic's marketplace", href: OFFICIAL.marketplace },
  },
  {
    id: "comeback",
    title: "I haven't used Claude for months.",
    body: "Claude Code updates itself when it starts. To bring your Startite folder up to date too, choose \"Set up with Startite before\" in step 1: you get a prompt that checks your tools and adds new ones, without erasing anything. Inside Claude, the word CHECKUP does a quick check, and /lvlup tells you when one of our skills has a new version.",
    link: { label: "How Claude Code updates", href: OFFICIAL.update },
  },
  {
    id: "undo",
    title: "How do I undo all this?",
    body: "Your Claude folder is a normal folder: delete it and your notes and projects are gone. Apps you connected (Gmail, Notion and the like) are disconnected from your Claude account settings. Claude Code itself has official uninstall steps.",
    link: { label: "Uninstall Claude Code", href: OFFICIAL.uninstall },
  },
  {
    id: "stuck",
    title: "I'm stuck. Who can help?",
    body: "First, tell Claude what you see on screen: it is good at explaining its own messages. If the install itself fails, step A of your result links to Anthropic's troubleshooting page. Still stuck? Write to us.",
    link: { label: `Write to ${CONTACT_EMAIL}`, href: `mailto:${CONTACT_EMAIL}?subject=Stuck%20with%20Startite` },
  },
];

/** What the crystal says before the first click. Then it gives the tips of tips.ts, one per click. */
export const MASCOT_HELLO = "Ready when you are.";
/** Said once when it is spun too fast. */
export const MASCOT_DIZZY = "Whoa. Too fast.";
