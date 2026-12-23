import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { CONTACT_EMAIL } from "../../site";
import { STATUSLINE_COMMAND } from "../catalog";
import { returnCommand } from "../install";
import { buildStartHere } from "../startHere";

describe("buildStartHere", () => {
  it.each(["mac", "windows"] as const)("%s: gives the line to come back, the three words and a way to get help", (os) => {
    const note = buildStartHere(os);
    expect(note).toContain(returnCommand(os));
    expect(note).toContain("RESUME HOME-BASE");
    for (const word of ["save", "RESUME", "/clear"]) expect(note).toContain(word);
    expect(note).toContain(CONTACT_EMAIL);
    expect(note).not.toMatch(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/);
  });

  it("names the right window to open", () => {
    expect(buildStartHere("mac")).toMatch(/Open the Terminal/);
    expect(buildStartHere("windows")).toMatch(/Open PowerShell/);
  });

  it("stays short enough to read in one screen", () => {
    expect(buildStartHere("windows").split("\n").length).toBeLessThanOrEqual(25);
  });

  it("ends with the line that rebuilds the status bar, word for word", () => {
    for (const os of ["mac", "windows", "linux"] as const) {
      const lines = buildStartHere(os).split("\n");
      expect(lines.at(-1)).toBe(STATUSLINE_COMMAND);
      expect(lines.at(-2)).toMatch(/^Status bar gone/);
    }
    expect(STATUSLINE_COMMAND).toMatch(/^\/statusline Show one line/);
    expect(STATUSLINE_COMMAND).toContain("do not install anything");
  });

  it("is the same line as the one in the kit, so the two never drift apart", () => {
    const kit = readFileSync(resolve(process.cwd(), "..", "2-status-bar", "STATUS-BAR.md"), "utf8");
    expect(kit.split(/\r?\n/)).toContain(STATUSLINE_COMMAND);
  });

  it("follows the person's own auto-compact window, with no window size written in", () => {
    expect(STATUSLINE_COMMAND).toContain("context_window.used_percentage divided by 0.8");
    expect(STATUSLINE_COMMAND).toContain("context_window.total_input_tokens divided by 200,000");
    expect(STATUSLINE_COMMAND).not.toMatch(/"ctx"|340|400,?000|400k|context window size/);
    expect(STATUSLINE_COMMAND).toContain('"Δ"');
  });

  it("says what to type when the conversation is almost full: /compact the first time, a fresh start after that", () => {
    expect(STATUSLINE_COMMAND).toContain('"Almost full: finish this step, type save, then /compact" if this conversation was never compacted');
    expect(STATUSLINE_COMMAND).toContain('"Almost full again: type save, then /clear, then RESUME and your project name" if it was');
  });
});
