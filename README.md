# Startite · Claude Starter Kit

> **New here? Start on the site: [startite.com](https://startite.com).**
> Pick what you want Claude to do and get one prompt that sets up Claude Code for you, on Mac, Windows or Linux.
> Free, no account, no tracking. The site's code is in [`site/`](site/): read it before you paste anything.

[![Startite: pick what you want, then get one prompt that sets up Claude Code for you](docs/demo.gif)](https://startite.com)

**What happens after you paste:** a real Claude Code session on Windows, sped up. Claude checks the folder, builds the workspace, reads the profile you bring from ChatGPT, asks a few questions with an answer ready for each, writes your roadmap, does the first save and turns on the status bar.

![A real Claude Code session, sped up: Claude builds a beginner's workspace from the Startite prompt](docs/setup.gif)

**Then read the book:** [The Startite Handbook](guide/Startite-Handbook.pdf) (PDF, one edition for Mac, Windows and Linux) starts where the site ends. What Claude just built, how to ask, your first week day by day, and what to do when something breaks.

The rest of this page is the kit: the same setup **by hand**, one piece at a time, for people who like to see every piece. If you used the site, you already have most of it.

## What is GitHub, in three sentences

GitHub is a website where people keep folders of files, mostly code, and share them.
Every folder is called a **repository** (or "repo"). You're looking at one right now.
You don't need an account to read or copy anything here. You'll only need one later, if you want to put a website online.

## How to copy a file

1. Click the file name below.
2. Click the **Copy raw file** button (two overlapping squares, top right of the file).
3. Paste it where the file tells you.

## What's inside

| Folder | What it's for | When |
|---|---|---|
| `guide/` | The Startite Handbook (PDF) | Right after the setup |
| `1-setup/` | The prompts that build your home base and teach Claude who you are | Setting up by hand |
| `2-status-bar/` | The one-line command for your status bar | Setting up by hand (book: Part 5) |
| `3-missions/` | Your first three missions | Your first week (book: Part 2) |
| `4-stacks/` | Which tools to add, depending on what you want to do | Later (book: Part 6) |
| `5-skills/` | Four small skills for beginners: questions before building, diagrams instead of long texts, short lessons to learn a subject, and `/lvlup`, a short check that suggests what to add | When you start a project |
| `6-crystal/` | A small crystal beside your prompt: type `/crystal`, click it, get a tip | Any time, just for fun |
| `CHEATSHEET.md` | One page with everything that matters | Keep it open |
| `handbook/` | The source of the book, to fix, translate or personalise it | Only if you're curious |

## Order of play

The site does steps 1 to 4 with you. By hand:

1. Install Claude Code with Anthropic's [quickstart](https://code.claude.com/docs/en/quickstart). `claude` not found afterwards? → `1-setup/0-IF-CLAUDE-IS-NOT-FOUND.md`
2. `1-setup/1-IMPORT-FROM-CHATGPT.md` → paste into ChatGPT or Gemini, copy the answer
3. `1-setup/2-SETUP-PROMPT.md` → paste into Claude Code
4. `2-status-bar/STATUS-BAR.md`
5. Open [the handbook](guide/Startite-Handbook.pdf), then pick a mission in `3-missions/`

## Stuck?

Ask Claude first: describe what you see, paste the error. It's very good at that.
Still stuck? Write to **contact@startite.com**.

## Helping a friend get started?

You can print them a copy of the handbook **written for them**: their name in the dedication, their city and hobbies in the examples, your contact on the help page. Copy `handbook/editions/example-sam.json`, change the sentences, and run `python build.py --edition their-name.local.json`. Details in [CONTRIBUTING.md](CONTRIBUTING.md).

## Contributing

Got stuck somewhere? That's the most useful thing you can tell us: open an issue with the **I'm stuck** form. Fixes, translations and new missions are welcome too, see [CONTRIBUTING.md](CONTRIBUTING.md). What's planned: [docs/ROADMAP.md](docs/ROADMAP.md). What changed: [CHANGELOG.md](CHANGELOG.md).

## License

Code (site, engine, build scripts): [MIT](LICENSE). Handbook, prompts and texts: [CC BY 4.0](LICENSE-CONTENT) (share and adapt, credit "Startite by Yankel"). Photos: Unsplash License, credited at the end of the book.

*Independent project, not made or endorsed by Anthropic. Claude and Claude Code are trademarks of Anthropic.*

Lire en français : [README.fr.md](README.fr.md)
