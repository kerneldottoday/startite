# Your status bar

A status bar is one line at the bottom of Claude Code that tells you, at a glance, how much room is left.
It costs nothing: no tokens, no internet. Claude Code hands it the numbers.

Here is the one Yankel uses every day (translated from French):

```
Opus 5.5 medium │ 📁 Claude main │ compact 37% │ 5h 99% 4h33 │ 7d 100% 6d19h Δ-2% │ save 60%
```

| Piece | Means |
|---|---|
| `Opus 5.5 medium` | The model, and how hard it thinks (effort) |
| `📁 Claude main` | The folder you're in, and the git branch if there is one |
| `compact 37%` | How close you are to the moment Claude Code shortens the conversation by itself, and loses details. 100% comes a little before, so you can choose the moment |
| `compact 37% ×2` | The same, in a conversation that was already shortened twice |
| `5h 99% 4h33` | Your 5-hour allowance: 99% left, resets in 4h33 |
| `7d 100% 6d19h` | Your weekly allowance (7 days): 100% left, resets in 6 days 19 h |
| `Δ-2%` | Your pace this week. Negative = you're spending slower than the week passes. Good. |
| `save 60%` | How close you are to the moment you should `save` and start fresh. 100% = do it now. |

`save` fills up first, on purpose: starting fresh is cheaper and sharper than a very long conversation. `compact` is for the day you kept going. At 100%, a second line tells you what to do:

| It says | Why |
|---|---|
| `Almost full: finish this step, type save, then /compact` | `/compact` writes a summary and keeps going. Done between two steps, it loses less than in the middle of one |
| `Almost full again: type save, then /clear, then RESUME and your project name` | Already shortened once: a summary of a summary gets blurry. Your notes don't |

## Install it (one command)

**Already have a status bar you like?** Keep it: this command would replace it.

Type this inside Claude Code and press Enter:

```
/statusline Show one line, in this order, separated by " │ ": the model name and effort level; a folder emoji then the current folder name, then the git branch if any; "compact" then context_window.used_percentage divided by 0.8, rounded down, capped at 100, with a % sign, like 61%, green under 60, yellow from 60, red at 100, then, only if this conversation was already compacted, "×" and how many times, like ×2 (the number of lines of the file at transcript_path that contain exactly "subtype":"compact_boundary"; the file can be big and open in Claude Code, so read it line by line, without locking it); "5h" then the 5-hour allowance left in % and the time until it resets, like 4h33; "7d" then the same for the 7-day allowance, like 6d19h, then my weekly pace "Δ" = the 7-day allowance used in % minus the share of those 7 days already gone in % (they end at its reset time), signed, like Δ-2%; finally "save" then context_window.total_input_tokens divided by 200,000 as a percentage, capped at 100%, green under 50, yellow from 50, red at 100. Only when "compact" is at 100%, add a second line, in red: "Almost full: finish this step, type save, then /compact" if this conversation was never compacted, or "Almost full again: type save, then /clear, then RESUME and your project name" if it was. Skip any piece whose data is missing. No network calls. Use only what is already installed on this computer (on Windows, PowerShell): do not install anything.
```

Claude writes a small script and wires it in, using what's already on your computer: nothing to install. It will ask before changing its settings file: say yes.

Don't like it? `/statusline` again with what you want changed, in plain words.
