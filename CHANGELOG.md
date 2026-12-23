# Changelog

All notable changes to the Claude Starter Kit. Dates are YYYY-MM-DD.

## [Unreleased]

### Changed
- **Status bar, site and kit**: `compact 37%` replaces `ctx 120k 30%`. It shows how close Claude Code is to shortening the conversation by itself, and `×2` when it already did twice. 100% comes a little before that moment, whatever the size of your window: at 80% of it, since Claude Code acts about 33,000 tokens before the end. At 100%, a second line says what to type: `save` then `/compact` the first time, `save`, `/clear` and `RESUME` after that. A status bar already there is still never replaced. The card about Claude's desk (four languages), the cheat sheet and the handbook say the same.
- **Site, a shorter list**: WordPress.com, HubSpot and Quizlet leave the catalog, which now holds 38 tools (38 at most). Claude builds your site itself, a customer list starts as a simple file, and `/teach` covers the studying. Links made with them still open. Canva and Zapier stay, but no profile ticks them for you any more: they need an account you may not have. The Builder is now offered Playwright, to test pages.

### Added
- **Kit, the crystal in Claude Code**: `/crystal` puts the Startite crystal beside your prompt, and each click gives one of the 15 tips of the site. One line to install, nothing read, nothing sent. See `6-crystal/`.
- **Site, "Already use the Claude app?"**: one line at the top of the page, and a new question in the FAQ, say what the terminal adds and what the app does as well. In four languages.
- **The Startite Handbook**: the book is now one PDF for Mac, Windows and Linux, and it starts where the site ends. New pages: what Claude just built, your house rules, coming back tomorrow, how to ask, a first week day by day, `/lvlup`. Installing left the book, because the site does it with you. The site opens the PDF directly, offers it right under the prompt to paste, and keeps the link in the menu on phones.
- **Site, small surprises**: the words `save`, `RESUME` and `/clear` answer when you type them on the page. The crystal falls asleep, stays up late and has opinions. Say you have used a terminal before, and a few seconds of pink characters fall over the page. There is an old code to find, too. Nothing is stored or sent, and nothing moves when animations are paused.
- **Site, four languages**: a flag in the header opens the site in English, French, Spanish or German (startite.com, /fr, /es, /de), with the legal page and the lost page too. Your choices come along when you change, and Claude talks to you in the language of the page unless you picked another one. The prompt itself stays in English: it is the one that is tested, and a line says so.
- **startite.com**: the site has its own address, and help is now at contact@startite.com. The old address, startite.pages.dev, still works. The three PDFs are rebuilt.
- **Site, a page for lost pages**: a wrong address now opens a night scene in pink lines, with a small game: the crystal catches the petals the wind takes. Mouse, finger or arrow keys. Nothing moves with animations paused, until you press the button.
- **Site, Legal & privacy**: one page says who makes Startite, what happens to your data (no account, no cookies, no tracking) and the terms of use. Linked at the bottom of every page.
- **Startite is a personal project**: the site, the README and the handbook now say "by Yankel", with no link to a company. The three PDFs are rebuilt.
- **New versions of the Startite skills**: each skill now carries a version. `/lvlup` and the site's update prompt compare your copy with today's, say what changed, and ask. Your old copy goes to `_trash/`, and anything you added yourself is shown to you first.
- **Site and kit, `/lvlup`**: `LEVEL UP` is now also a command, always included. It shows a short check drawn from your own notes (your level, what you do most, what you use, what sleeps) and suggests one addition at most. Three levels: starting, regular, on your own. The day the list has nothing more for you, it says so and shows the way out: Anthropic's marketplace, skills you make yourself, free lessons, `/doctor`. Your notes never leave your computer. The words `LEVEL UP` follow the same method, also in folders set up before today. The catalog now holds 41 entries (41 at most).
- **Site, "Why start small?"**: one paragraph above the tools, and the answer about finding more skills later says what comes next.
- **Kit, room for new tools**: the list read by `/lvlup` can carry up to three recent tools marked NEW, tried and weighed first. Claude skips one that nobody has checked for 60 days. None yet.
- **Site and kit, a sixth magic word**: `LEVEL UP`. Once you have a few projects, Claude reads your own notes, sees what keeps coming back and suggests one addition at most, with who makes it and what it weighs; or it says you need nothing. Nothing is installed before your yes. The list it reads is `5-skills/LEVEL-UP.md`, generated from the site's catalog. At the third similar task, `save` reminds you of the word. (It was called `UPGRADE` for a few hours: Claude Code's own `/upgrade` opens the page to pay for a bigger plan. The old list address still leads to the new one.)
- **Site, what your setup weighs**: click a profile and the crystal comes to the corner of the page. It shows how many tokens your tools add at the start of each session, the three heaviest, and the same figure next to a long chat. Every tool was measured on 15 December 2026 (Claude Code 2.1.347). Close it and it stays closed.
- **Site, 15 tips**: the crystal at the bottom of the page now gives a tip per click to make your plan last longer, also with the keyboard and with animations paused.
- **Site and kit, a third Startite skill**: `teach`, for learning a subject in short lessons, with practice and a record of what you know. Adapted from Matt Pocock's skill (MIT). The Student gets it.
- **Site, Humanizer** (community, by blader, MIT): makes a text sound like you. Offered to the Writer and the Marketer, never ticked. The catalog now holds 40 tools (40 at most).
- **Site, a "Skill" label** on every tool that is know-how for Claude, not an app to connect.
- **Handbook**: what tools weigh next to a long tape (Part 3), `/mcp` and `/skills` (Part 5), learning a subject (Part 6). The three PDFs are rebuilt.
- **Site, who makes each tool**: every tool now carries a label, "By Anthropic", "By Startite", "By" the app's own company, or "Community". The page no longer says "official tools only": it says who makes each one.
- **Site, more skills**: four skills by Anthropic (long documents step by step, better-looking websites, posters and visuals, make your own skills). They come in one install, and the prompt says so.
- **Site, community picks**: a separate shelf, never ticked for you and never part of a profile. Two tools to start: Marketing skills (Corey Haines, MIT) and a web scraper (Scrapling, Mac and Windows). Claude says who made a community tool before installing it.
- **Site, three more profiles**: The Marketer, The Creator, The Student, and three more answers in the quiz.
- **Site, several profiles at once**: light up to three profiles and their tools add up. Turning one off keeps the tools another profile asks for and the ones you ticked yourself. The roadmap takes a mission from each, the house rules name them all, and the quiz lights every profile you answered for. Links made with one profile still open.
- **Site, eight tools from Claude's directory**: Todoist, HubSpot, WordPress.com, Quizlet and Unsplash (connectors, each with a free plan), Claude Academy and Wolfram (no account, no login), and Anthropic's own marketing plugin. A new "Learn" shelf. The Student, the Analyst and the Marketer get the ones that need no account. Figma was left out: its free plan allows 20 tool calls a month.
- **Site and kit, two Startite skills**: `grill-me` (before building, Claude asks up to 10 short questions, each with the answer it suggests) and `show-me` (a small diagram, or one simple page in your browser, instead of a long text). Each is one text file that Claude downloads into the `.claude/skills` folder of your `Claude` folder: nothing is installed outside it. They live in `5-skills/`, adapted from Melvyn Malherbe's skills of the same names (MIT). The Builder gets the first, the Student the second.
- **Site, Firecrawl**: web search and page reading with no account and no login, within Firecrawl's free daily limit. It and the community web scraper (Scrapling) each name the other as the way out: Firecrawl for a search or one page, Scrapling for many pages.
- **Site, Node.js and Playwright** (Mac and Windows): Node.js from its official installer, and Microsoft's Playwright, with which Claude opens a browser window of its own to test your pages. Until now the catalog took no tool that needs Node.js. Neither is part of a profile. The catalog now holds 35 tools (36 at most).
- **Site, find more**: under the tools, a link to Claude's own directory with three checks to do before adding a connector (who makes it, what it asks for, what it can do).
- **Handbook, Linux edition**: a third PDF, with its own terminal shortcuts and install line.
- **Site, Linux**: a third choice next to Mac and Windows, with its own steps (terminal shortcut, paste shortcut, an install line that works with curl or wget). Every tool is offered there except GitHub, and the page says why.
- **Site, pause button**: "Pause animations" stops the video, the crystal and the other moving parts, and remembers the choice.
- `handbook/`: the source of the handbook (HTML + CSS + build script), so anyone can fix a typo, translate it or rebuild the PDFs.
- **Personal editions**: an edition file (`handbook/editions/*.json`) changes the dedication, the contact page and any sentence of the book. Make a copy written for the friend you're helping. See `handbook/editions/example-sam.json`.
- Checks that run on every change: the editions still apply, no placeholder is left, no private detail slipped in, links still work.
- `CONTRIBUTING.md`, `SECURITY.md`, issue forms ("I'm stuck", "Idea"), French README.
- Licenses: CC BY 4.0 for the handbook and prompts, MIT for the build scripts. Photos keep the Unsplash License.

### Fixed
- **Site, a setup cut short**: the house rules list your tools before they are set up. If the session stops halfway, `RESUME` now knows which ones are ready. The sentence about permission boxes is clearer too.
- **Site**: "We only add tools that are official" was no longer true since the community shelf. The page now says what is: useful to beginners, free to start, made by someone we can name.
- **Roadmap**: it still ruled out a Linux edition, and planned a website that has been online since December.
- **Handbook, Part 5**: the status bar example and its table now show `ctx 120k 30%` and `save 60%`, like the bar the kit's line builds today. The three PDFs are rebuilt.
- **Status bar line, kit and site**: the kit's line worked the tokens out from a percentage that, since Claude Code 2.1.336, counts against the auto-compact window (near 400k), not the whole window: it showed about 2.5 times too many tokens and turned "save" red far too early. The line now reads the tokens as they are and shows `ctx 120k 30%`: 30% of the way to the point where Claude Code shortens the conversation by itself. The site and the kit share one line (a test keeps them equal), with the weekly pace "Δ" on both.
- **Site, Gmail, Google Calendar and Google Drive are made by Google**: the page said "By Anthropic". Claude's own directory says "Made by Google"; the labels now say so.
- **Site, the status bar no longer needs a trip back to the page**: Claude sets it up itself during the prompt (it writes and tests the script; you say yes when Claude Code asks to change a file in its own folder). It never replaces a status bar already there. The fourth block of the result ("Later: your status bar line") is gone; the line that rebuilds the bar is kept at the bottom of START-HERE.txt.
- **Site, Linux**: Vercel is no longer offered there. Its steps publish a website through GitHub, which is not offered on Linux yet.
- **Site, Windows**: the Git step is no longer "recommended" but required as soon as you tick a tool installed as a plugin (the document skills, the skill packs): their install copies a repository with Git.
- **Handbook**: telling the terminal where Claude lives is step 2 for everyone, with the same line as the site, instead of a repair box. The book now names the Startite site and explains skills and who makes a tool.
- **Site, "claude not found" on a new computer**: telling the terminal where Claude lives is now a normal step for everyone (Mac, Windows, Linux), before starting Claude, instead of a repair shown after the error. The line is safe to run twice.
- **Site, accessibility**: small grey labels are readable (contrast 5.7:1), the text blocks to copy can be scrolled with the keyboard, links and buttons are at least 44 px tall on touch screens, Windows contrast themes show the chosen answer, and the page says what to do when JavaScript is off.
- **"command not found" right after installing** (tested on a clean machine: the installer doesn't add Claude Code to the PATH, it only prints a note). The handbook now shows the two-line fix for Mac and Windows, also in `1-setup/0-IF-CLAUDE-IS-NOT-FOUND.md`.
- Status bar one-liner names the exact fields Claude Code provides (effort, context, 5-hour and 7-day limits) and asks for a script that needs nothing installed. Tested on a simulated fresh Windows (PowerShell only): the bar comes out as described.
- The first permission mode is now called **Manual** in Claude Code (it was "default"). Handbook and cheatsheet updated.
- Bypass isn't in the `Shift`+`Tab` loop unless Claude Code was started with a special option: the handbook now says so.
- `/rewind` undoes the conversation and the files Claude edited, not what shell commands did: the handbook no longer promises more.
- Pasting a screenshot: `Ctrl`+`V` on Mac, `Alt`+`V` on Windows.
- Effort: `medium` is the default on the current models (was described as the author's personal choice).

## [0.2.0] - 2026-11-05

### Added
- ASCII illustrations in the handbook (mascot, chatbot vs agent, permission gates, context cassette, status bar).

### Changed
- The setup prompt suggests GitHub + Vercel for the first website (tested end to end in a fresh Claude Code session).

## [0.1.0] - 2026-11-05

### Added
- First public version: handbook PDF (Mac and Windows), setup prompts with a welcome interview, status bar one-liner, three missions, stacks, cheatsheet.
