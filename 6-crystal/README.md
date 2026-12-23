# The Startite crystal

A small crystal that lives beside the box where you type in Claude Code. Click it: it spins, smiles, and gives you a tip to make your Claude plan last longer.

```
     ^
   / | \
 |    :  |
 |  >_   |
   \ | /
     v
```

## Get it

In Claude Code, type this line and press Enter:

```
/plugin install startite-crystal --marketplace kerneldottoday/startite
```

Claude Code asks if you want to add the Startite marketplace: type `y`. Then it asks where to install the crystal: press Enter to have it everywhere.

Now type `/crystal`. Type it again to hide the crystal.

**You don't see it?** The crystal needs the full-window view: type `/tui fullscreen`. In a narrow window it hides, so make the window wider.

## Good to know

- 15 tips, one per click, the same as on [startite.com](https://startite.com). It remembers where you were.
- It reads nothing from your conversation and sends nothing. It uses no tokens. It only keeps two things on your computer: whether it is shown, and the number of the next tip.
- It stays still if you asked your computer for less motion.
- To remove it: `/plugin uninstall startite-crystal`

## For the curious

`hooks/crystal.ts` draws it, `hooks/stage.tsx` moves it and hears the click, `hooks/register.tsx` adds the command. Try your changes with `claude --plugin-dir 6-crystal`, and test them with `claude plugin test 6-crystal`.

*Independent project, not made or endorsed by Anthropic. Claude and Claude Code are trademarks of Anthropic.*
