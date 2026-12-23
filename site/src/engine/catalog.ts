import { BUILDER_ITEMS } from "./catalogBuilder";
import { DIRECTORY_ITEMS } from "./catalogDirectory";
import { GIT_HELP, LVLUP_ITEM, RELOAD, SKILL_ITEMS } from "./catalogSkills";
import type { CatalogItem, Category } from "./types";

export { DIRECTORY_URL } from "./catalogDirectory";
export { PACKS } from "./catalogSkills";

/**
 * The Startite catalog: 38 entries max, never an API key. Every entry says who makes it (origin).
 * Community tools sit in their own category, are never ticked for the person and never part of a profile.
 * verifiedAt = date of the last manual check against the official docs (null = not verified yet).
 */

export const CATEGORIES: readonly Category[] = [
  { id: "essentials", title: "Essentials" },
  { id: "write", title: "Write & documents" },
  { id: "organize", title: "Organize my life" },
  { id: "website", title: "Build a website" },
  { id: "research", title: "Research" },
  { id: "learn", title: "Learn" },
  { id: "data", title: "Data & charts" },
  { id: "create", title: "Create" },
  { id: "automate", title: "Automate" },
  { id: "community", title: "Community picks" },
];

/**
 * The sentence typed after /statusline. One line for the site and the kit (2-status-bar/STATUS-BAR.md): a test keeps them equal.
 * Rewritten on 23/12/2026: "compact" replaces "ctx". used_percentage already counts against the person's own auto-compact window
 * (Claude Code 2.1.336 and later), and Claude Code compacts by itself about 33k tokens before its end: near 367k of 400k, 967k of 1M
 * (code.claude.com/docs/en/model-config). So 100% sits at 80% of that window: early enough on 200k, 400k and 1M, with no size written here.
 */
export const STATUSLINE_REQUEST =
  'Show one line, in this order, separated by " │ ": the model name and effort level; a folder emoji then the current folder name, then the git branch if any; "compact" then context_window.used_percentage divided by 0.8, rounded down, capped at 100, with a % sign, like 61%, green under 60, yellow from 60, red at 100, then, only if this conversation was already compacted, "×" and how many times, like ×2 (the number of lines of the file at transcript_path that contain exactly "subtype":"compact_boundary"; the file can be big and open in Claude Code, so read it line by line, without locking it); "5h" then the 5-hour allowance left in % and the time until it resets, like 4h33; "7d" then the same for the 7-day allowance, like 6d19h, then my weekly pace "Δ" = the 7-day allowance used in % minus the share of those 7 days already gone in % (they end at its reset time), signed, like Δ-2%; finally "save" then context_window.total_input_tokens divided by 200,000 as a percentage, capped at 100%, green under 50, yellow from 50, red at 100. Only when "compact" is at 100%, add a second line, in red: "Almost full: finish this step, type save, then /compact" if this conversation was never compacted, or "Almost full again: type save, then /clear, then RESUME and your project name" if it was. Skip any piece whose data is missing. No network calls. Use only what is already installed on this computer (on Windows, PowerShell): do not install anything.';

/** The fallback line, kept at the bottom of START-HERE.txt: Claude sets the bar up itself, this is for the day it is gone. */
export const STATUSLINE_COMMAND = `/statusline ${STATUSLINE_REQUEST}`;

/**
 * Claude sets the bar up itself (tested on Windows, 13/12/2026: it writes and tests the script, then Claude Code
 * shows a box before any file in its own folder changes). A bar already there is never replaced.
 */
const STATUSLINE_NOTE = `Set it up yourself: I type nothing. Use your statusline-setup agent if you have one (it is what /statusline uses); otherwise follow https://code.claude.com/docs/en/statusline: a small script in Claude Code's own folder, and the statusLine setting in its settings.json, leaving every other setting as it is. If a status bar is already set there, don't replace it: show me what it does and ask. Tell me beforehand that Claude Code will show me a box, maybe two, asking to change a file in its own folder, and that I choose Yes. The request, word for word: ${STATUSLINE_REQUEST} Then test the script yourself with a made-up input before telling me it works. If it still fails after two tries, ask me to paste the /statusline line written at the bottom of START-HERE.txt.`;

/**
 * The "done" sound: startite-pop.wav in the kit (Kenney "Interface Sounds" drop_002, CC0, see kit/sounds/README.md),
 * downloaded into .claude/sounds/ of the Claude folder. If the file is missing, the system's own sound plays instead:
 * Windows "Windows Notify System Generic" (C:\Windows\Media), Mac Glass, Linux freedesktop "complete" (silent if missing).
 * The hook finds the folder with CLAUDE_PROJECT_DIR (hooks doc, 13/12/2026); when Claude runs it by hand, the current folder.
 */
export const SOUND_URL = "https://raw.githubusercontent.com/kerneldottoday/startite/main/sounds/startite-pop.wav";
const SOUND_FILE = ".claude/sounds/startite-pop.wav";

export const SOUND_COMMAND: Readonly<Record<"mac" | "windows" | "linux", string>> = {
  windows:
    "$d = $env:CLAUDE_PROJECT_DIR; if (-not $d) { $d = (Get-Location).Path }; $f = Join-Path $d '.claude\\sounds\\startite-pop.wav'; if (-not (Test-Path $f)) { $f = $env:windir + '\\Media\\Windows Notify System Generic.wav' }; (New-Object Media.SoundPlayer $f).PlaySync()",
  mac: `f="\${CLAUDE_PROJECT_DIR:-$PWD}/${SOUND_FILE}"; [ -f "$f" ] || f=/System/Library/Sounds/Glass.aiff; afplay "$f"`,
  linux: `f="\${CLAUDE_PROJECT_DIR:-$PWD}/${SOUND_FILE}"; [ -f "$f" ] || f=/usr/share/sounds/freedesktop/stereo/complete.oga; paplay "$f" 2>/dev/null || true`,
};

/** One download per system: in Windows PowerShell, "curl" alone is another program. */
export const SOUND_DOWNLOAD: Readonly<Record<"mac" | "windows" | "linux", string>> = {
  windows: `curl.exe -fsSL --create-dirs -o ${SOUND_FILE} ${SOUND_URL}`,
  mac: `curl -fsSL --create-dirs -o ${SOUND_FILE} ${SOUND_URL}`,
  linux: `curl -fsSL --create-dirs -o ${SOUND_FILE} ${SOUND_URL}`,
};

/** Hooks doc (code.claude.com/docs/en/hooks, read 13/12/2026): Stop = Claude has finished; Notification permission_prompt = a box waits for me. */
const SOUND_NOTE =
  'The sound is "startite-pop", a free sound by Kenney (public domain, CC0). Download it into this folder, then play it once (on Windows, in PowerShell) so I hear it now. If the download fails, skip it: the command then plays my computer\'s own notification sound. Then add two hooks to .claude/settings.json in this folder (create it if it is missing, keep every other setting as it is): one under "Stop" and one under "Notification" with "matcher": "permission_prompt". Each is {"type": "command", "command": <the play command below, exactly>, "async": true}; on Windows add "shell": "powershell" to each. Read the file back to check it is valid JSON. Tell me that from now on I hear this sound when you have finished and when a box waits for my answer, and that I can say "no sound" any time.';

const ALL = ["mac", "windows", "linux"] as const;
/**
 * GitHub's official install on Linux needs an administrator password and changes with the distribution: not offered there yet.
 * Vercel goes with it: its steps publish a website through GitHub.
 */
const MAC_WINDOWS = ["mac", "windows"] as const;

/** Checked against the official pages on 22/11/2026. */
const NOV = "2026-11-22";
/** Rechecked on 09/12/2026, with the Claude Code changelog read up to 2.1.340. */
const DEC = "2026-12-09";
/** Who makes each connector, read in Claude's own directory on 13/12/2026: the three Google ones say "Made by Google". */
const DIRECTORY = "2026-12-13";

/** Official gh binary for this Mac's chip, put next to claude in ~/.local/bin (the .pkg installer is unsigned). */
const GH_MAC_SCRIPT =
  "V=$(curl -fsSL https://api.github.com/repos/cli/cli/releases/latest | grep -m1 '\"tag_name\"' | cut -d'\"' -f4 | tr -d v); A=$(uname -m | sed 's/x86_64/amd64/'); curl -fsSL -o /tmp/gh.zip \"https://github.com/cli/cli/releases/download/v$V/gh_${V}_macOS_${A}.zip\" && unzip -oq /tmp/gh.zip -d /tmp && mkdir -p ~/.local/bin && cp \"/tmp/gh_${V}_macOS_${A}/bin/gh\" ~/.local/bin/ && ~/.local/bin/gh --version";

const BASE_ITEMS: readonly CatalogItem[] = [
  {
    id: "home-base",
    name: "Home base & save",
    blurb: "Your folders, house rules, and the save / RESUME system so Claude remembers you",
    category: "essentials",
    kind: "builtin",
    os: ALL,
    needsAccount: null,
    origin: "startite",
    source: "https://code.claude.com/docs/en/memory",
    verifiedAt: DEC,
    setup: [],
    forClaude: "Home base: CLAUDE.md, memory/, projects/, inbox/ and _trash/ in this folder. \"save\" and \"RESUME\" work as written above.",
    locked: true,
  },
  {
    id: "memory-import",
    name: "Bring your ChatGPT memory",
    blurb: "Move what ChatGPT or Gemini knows about you, so you don't start from zero",
    category: "essentials",
    kind: "builtin",
    os: ALL,
    needsAccount: null,
    origin: "startite",
    source: "https://github.com/kerneldottoday/startite/blob/main/1-setup/1-IMPORT-FROM-CHATGPT.md",
    verifiedAt: DEC,
    setup: [
      {
        by: "you",
        where: "claude",
        action:
          'Paste the profile you got from ChatGPT or Gemini with the Startite "memory" prompt, or say "skip". If you already pasted it earlier in this chat, Claude uses that one. Claude cleans it up and saves it as memory/me.md.',
      },
    ],
    summary: "Asks for your ChatGPT memory (or you skip it)",
    forClaude: "memory/me.md holds my profile. Keep it up to date when you learn something important about me.",
    locked: true,
    early: true,
  },
  {
    id: "status-bar",
    name: "Status bar",
    blurb: "One line at the bottom that shows how much room and allowance you have left",
    category: "essentials",
    kind: "builtin",
    os: ALL,
    needsAccount: null,
    origin: "anthropic",
    source: "https://code.claude.com/docs/en/statusline",
    verifiedAt: DEC,
    setup: [
      {
        by: "you",
        where: "claude",
        action:
          'Look at the line just under the box where you type: it should now show the model, your folder, "compact", "5h", "7d" and "save". If nothing is there yet, send any short message like "ok" and look again.',
      },
    ],
    summary: "Sets up your status bar itself: you only say yes when a box asks",
    forClaude:
      'My status bar shows "save" and "compact" in %. "save" near 100%: remind me to save, /clear and RESUME. "compact" at 100%: you are about to shorten our conversation by yourself, so help me finish the step and save first. If the bar is gone, the line that rebuilds it is at the bottom of START-HERE.txt.',
    locked: true,
    outside: "a small script and one setting in Claude Code's own folder, used by all my sessions",
    note: STATUSLINE_NOTE,
  },
  {
    id: "done-sound",
    name: "A sound when Claude is done",
    blurb: "A soft sound when Claude has finished, or when a box waits for you",
    category: "essentials",
    kind: "builtin",
    os: ALL,
    needsAccount: null,
    origin: "startite",
    source: "https://code.claude.com/docs/en/hooks",
    verifiedAt: DIRECTORY,
    setup: (["windows", "mac", "linux"] as const).flatMap((os) => [
      { by: "claude" as const, run: SOUND_DOWNLOAD[os], os },
      { by: "claude" as const, run: SOUND_COMMAND[os], os },
    ]),
    summary: "Plays a soft pop when it's done or needs your yes",
    forClaude:
      'A sound plays when you finish and when a box waits for me: two hooks in .claude/settings.json of this folder. If I say "no sound", remove them; if I say "sound back", put them back.',
    locked: true,
    note: SOUND_NOTE,
  },
  LVLUP_ITEM,
  {
    id: "documents",
    name: "PDF, Word, Excel & PowerPoint",
    blurb: "Official Anthropic skills to create and edit real office files",
    category: "write",
    kind: "skill",
    os: ALL,
    needsAccount: null,
    origin: "anthropic",
    source: "https://github.com/anthropics/skills",
    verifiedAt: DEC,
    setup: [{ by: "claude", run: "claude plugin install document-skills --marketplace anthropics/skills" }],
    forClaude: "I have the official document skills: use them for PDF, Word, Excel and PowerPoint files.",
    outside: "a plugin kept in Claude Code's own folder",
    note: "Before installing, look at the skills you already have: if pdf, docx, xlsx and pptx are there (they can come with my Claude account), skip the install and tell me. After an install, check yourself that the skills are listed. Only if they are not, ask me to type /reload-plugins; otherwise don't mention it. " + GIT_HELP,
    needsGit: true,
  },
  {
    // Checked 13/12/2026: README (Python 3.10+, CLI "markitdown file -o file.md", plugins off unless -p,
    // -d and --use-cu send the file to paid Azure services), PyPI markitdown 0.1.10, MIT. Ran 0.1.10 on Windows:
    // a 33-page PDF came out as clean text (font warnings on the way are harmless).
    id: "markitdown",
    name: "Any file to text (MarkItDown)",
    blurb: "Turns PDF, Word, Excel and PowerPoint files into clean text that Claude reads well",
    category: "write",
    kind: "cli",
    os: ALL,
    needsAccount: null,
    origin: "maker",
    by: "Microsoft",
    source: "https://github.com/microsoft/markitdown",
    verifiedAt: "2026-12-13",
    setup: [
      { by: "claude", run: "curl -LsSf https://astral.sh/uv/install.sh | sh", os: "mac" },
      { by: "claude", run: "curl -LsSf https://astral.sh/uv/install.sh | sh", os: "linux" },
      { by: "claude", run: 'powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"', os: "windows" },
      { by: "claude", run: 'uv tool install "markitdown[all]==0.1.10"' },
      { by: "claude", run: "markitdown --version" },
    ],
    summary: "Claude reads your PDFs and office files as clean text",
    forClaude:
      "MarkItDown (by Microsoft) is set up. When I give you a PDF, Word, Excel or PowerPoint file to read, summarize or compare, first turn it into text with markitdown \"<file>\" -o \"inbox/<name>.md\", then read that text. Only for files on my computer. Never use its -d, --use-cu or -p options (they send my file to paid online services or run add-ons). Warnings about fonts during a PDF conversion are normal.",
    outside: "two programs (uv and MarkItDown), in my user folder",
    note: "If uv is already there (Scrapling uses it too), skip its install. If a command is not found right after its install, call it by its full path in the .local/bin folder of my home folder. If a step fails, stop and tell me instead of trying another way to install it.",
  },
  {
    id: "gmail",
    name: "Gmail",
    blurb: "Read, sort and draft emails (Claude asks before sending anything)",
    category: "organize",
    kind: "connector",
    os: ALL,
    needsAccount: "Google",
    origin: "maker",
    by: "Google",
    source: "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors",
    verifiedAt: DIRECTORY,
    connector: "Gmail",
    setup: [],
    forClaude: "Gmail is connected. Never send an email without showing me the draft first.",
  },
  {
    id: "google-calendar",
    name: "Google Calendar",
    blurb: "See your week, find free time, plan events",
    category: "organize",
    kind: "connector",
    os: ALL,
    needsAccount: "Google",
    origin: "maker",
    by: "Google",
    source: "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors",
    verifiedAt: DIRECTORY,
    connector: "Google Calendar",
    setup: [],
    forClaude: "Google Calendar is connected. Ask me before creating or changing an event.",
  },
  {
    id: "google-drive",
    name: "Google Drive",
    blurb: "Find and read your documents and spreadsheets",
    category: "organize",
    kind: "connector",
    os: ALL,
    needsAccount: "Google",
    origin: "maker",
    by: "Google",
    source: "https://support.claude.com/en/articles/10166901-use-google-workspace-connectors",
    verifiedAt: DIRECTORY,
    connector: "Google Drive",
    setup: [],
    forClaude: "Google Drive is connected: search it when I mention one of my documents.",
  },
  {
    id: "microsoft-365",
    name: "Outlook & OneDrive",
    blurb: "Read your Outlook mail and calendar, and find your OneDrive files",
    category: "organize",
    kind: "connector",
    os: ALL,
    needsAccount: "Microsoft",
    origin: "anthropic",
    source: "https://support.claude.com/en/articles/15183774-connect-to-microsoft-365",
    verifiedAt: DEC,
    connector: "Microsoft 365",
    setup: [],
    forClaude: "Microsoft 365 is connected (Outlook mail and calendar, OneDrive). Never send an email or change an event without showing me first.",
  },
  {
    id: "notion",
    name: "Notion",
    blurb: "Read and update your Notion pages and lists, with ready-made help: meeting prep, weekly summary, semester plan",
    category: "organize",
    kind: "mcp",
    os: ALL,
    needsAccount: "Notion",
    origin: "maker",
    by: "Notion",
    // Notion's own plugin (its server + its skills), as listed and pinned in Anthropic's directory.
    source: "https://github.com/makenotion/claude-code-notion-plugin",
    verifiedAt: "2026-12-15",
    setup: [
      { by: "claude", run: "claude plugin install notion --marketplace anthropics/claude-plugins-official" },
      { by: "you", where: "claude", action: "Type /mcp, choose notion and log in to Notion when the browser opens." },
    ],
    forClaude: "Notion is connected, with Notion's own skills (meeting prep, weekly summary, databases…). Ask me before deleting or moving a page.",
    outside: "a plugin kept in Claude Code's own folder",
    note: `If a server named notion is already listed in /mcp, skip the install and tell me. ${RELOAD} ${GIT_HELP}`,
    needsGit: true,
  },
  {
    id: "github",
    name: "GitHub",
    blurb: "Keep your projects safe online and publish websites",
    category: "website",
    kind: "cli",
    os: MAC_WINDOWS,
    needsAccount: "GitHub (free)",
    origin: "maker",
    by: "GitHub",
    source: "https://github.com/cli/cli#installation",
    verifiedAt: DEC,
    setup: [
      { by: "you", where: "browser", action: "Create a free account on github.com if you don't have one." },
      { by: "claude", run: "winget install --id GitHub.cli -e --source winget", os: "windows" },
      { by: "claude", run: "git --version", os: "mac" },
      {
        by: "you",
        where: "screen",
        os: "mac",
        action:
          'If a box offers to install the "command line developer tools", click Install and wait until it finishes: it gives your Mac git. If no box appeared, just say "done".',
      },
      { by: "claude", run: GH_MAC_SCRIPT, os: "mac" },
      {
        by: "you",
        where: "terminal",
        action:
          "Paste this line and press Enter: gh auth login --hostname github.com --git-protocol https --web --clipboard   Press Enter again when it asks, then paste the code in the browser page that opens (it is already copied). If it asks anything else, press Enter to accept the suggested answer.",
      },
    ],
    forClaude: "GitHub is set up (gh). Explain what a commit and a push are the first time we use them.",
    outside: "the GitHub program (gh), installed on my computer",
    needsGit: true,
  },
  {
    id: "vercel",
    name: "Vercel",
    blurb: "Put your website online with a real link, free for personal projects",
    category: "website",
    kind: "mcp",
    os: MAC_WINDOWS,
    needsAccount: "Vercel (free Hobby plan, personal use)",
    origin: "maker",
    by: "Vercel",
    source: "https://vercel.com/docs/agent-resources/vercel-mcp",
    verifiedAt: NOV,
    setup: [
      { by: "you", where: "browser", action: "Create a free Vercel account on vercel.com, using \"Continue with GitHub\"." },
      { by: "claude", run: "claude mcp add --transport http vercel https://mcp.vercel.com" },
      { by: "you", where: "claude", action: "Type /mcp, choose vercel and log in when the browser opens." },
    ],
    forClaude: "Vercel is connected: to put a website online, use GitHub + Vercel.",
    outside: "one line in Claude Code's own settings",
  },
  {
    id: "web-research",
    name: "Web research",
    blurb: "Claude searches the web and reads pages for you, with links",
    category: "research",
    kind: "builtin",
    os: ALL,
    needsAccount: null,
    origin: "anthropic",
    source: "https://code.claude.com/docs/en/tools-reference",
    verifiedAt: NOV,
    setup: [],
    forClaude: "When I ask a question about the world, search the web and always give me your sources as links.",
  },
  {
    id: "data-pages",
    name: "Charts & dashboards",
    blurb: "Turn a spreadsheet into charts you open in your browser, nothing to install",
    category: "data",
    kind: "builtin",
    os: ALL,
    needsAccount: null,
    origin: "anthropic",
    source: "https://code.claude.com/docs/en/overview",
    verifiedAt: NOV,
    setup: [],
    forClaude: "For charts and dashboards, make a single HTML file I can open in my browser. No installs.",
  },
  {
    id: "canva",
    name: "Canva",
    blurb: "Create and edit Canva designs from Claude",
    category: "create",
    kind: "connector",
    os: ALL,
    needsAccount: "Canva",
    origin: "maker",
    by: "Canva",
    source: "https://www.canva.com/help/mcp-agent-setup/",
    verifiedAt: NOV,
    connector: "Canva",
    setup: [],
    forClaude: "Canva is connected: use it for visuals, posters and social posts.",
  },
  {
    id: "zapier",
    name: "Zapier",
    blurb: "Connect thousands of apps and let Claude trigger simple automations",
    category: "automate",
    kind: "connector",
    os: ALL,
    needsAccount: "Zapier (free plan: each action uses 2 tasks of the monthly quota)",
    origin: "maker",
    by: "Zapier",
    source: "https://zapier.com/mcp",
    verifiedAt: NOV,
    connector: "Zapier",
    setup: [],
    forClaude: "Zapier is connected. Describe each automation in one line and ask before turning it on.",
  },
  {
    id: "claude-in-chrome",
    name: "Claude in Chrome",
    blurb: "Let Claude click and fill forms in your browser, with your permission",
    category: "automate",
    kind: "extension",
    os: ALL,
    needsAccount: null,
    origin: "anthropic",
    source: "https://code.claude.com/docs/en/chrome",
    verifiedAt: DEC,
    setup: [
      {
        by: "you",
        where: "browser",
        action:
          "In Chrome or Edge, install the Claude extension from https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn and log in with the same Claude account.",
      },
      { by: "you", where: "claude", action: "Type /chrome and choose the option that turns Chrome on by default." },
    ],
    forClaude: "Claude in Chrome is set up. Never buy, send or delete anything in the browser without asking me.",
    outside: "an extension in my web browser",
  },
];

/** Catalog order is the order of the prompt: Node.js before what needs it, the skills last. */
export const CATALOG: readonly CatalogItem[] = [...BASE_ITEMS, ...DIRECTORY_ITEMS, ...BUILDER_ITEMS, ...SKILL_ITEMS];
