"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { profile } from "@/content";
import { completeInput, isCommand, runCommand, Welcome } from "./commands";
import { commandFor, displayPath, FileView, getNode, root } from "./filesystem";
import { Link, ShellContext } from "./ui";

const quickCommands = [
  ["neofetch", "neofetch"],
  ["about.md", "open ~/about.md"],
  ["experience/", "cd ~/experience && ls"],
  ["projects/", "cd ~/projects && ls"],
  ["skills.json", "open ~/skills.json"],
  ["certifications/", "cd ~/certifications && ls"],
  ["contact.md", "open ~/contact.md"],
  ["resume.pdf", "open ~/resume.pdf"],
];

const windowButton = "size-3 cursor-pointer rounded-full transition hover:brightness-125";

function tabClass(active) {
  return `-mb-px flex items-center gap-2 rounded-t-md border border-b-0 px-3 py-1.5 transition-colors ${
    active ? "border-line bg-window text-fg" : "cursor-pointer border-transparent text-muted hover:text-fg"
  }`;
}

function Prompt({ cwd, ok }) {
  return (
    <span aria-hidden="true" className="shrink-0">
      <span className="text-orange">frank@leo</span> <span className="text-cyan">{displayPath(cwd)}</span>{" "}
      <span className={ok ? "text-green" : "text-red"}>❯</span>
    </span>
  );
}

function ExplorerTree({ node, parts, depth, activeFile, run }) {
  return (
    <ul>
      {Object.entries(node.children).map(([name, child]) => {
        const childParts = [...parts, name];
        const id = childParts.join("/");
        const isDir = child.type === "dir";
        const marker = isDir ? "text-cyan" : child.href ? "text-red" : name.endsWith(".json") ? "text-yellow" : "text-purple";

        return (
          <li key={id}>
            <button
              type="button"
              onClick={() => run(commandFor(childParts, child))}
              style={{ paddingLeft: `${0.75 + depth * 0.875}rem` }}
              className={`flex w-full cursor-pointer items-center gap-2 py-[3px] pr-3 text-left transition-colors hover:bg-white/5 ${
                activeFile === id ? "bg-orange/10 text-orange" : ""
              }`}
            >
              <span aria-hidden="true" className={marker}>
                {isDir ? "▾" : "•"}
              </span>
              <span className={`truncate ${isDir ? "text-cyan" : ""}`}>{isDir ? `${name}/` : name}</span>
            </button>
            {isDir && <ExplorerTree node={child} parts={childParts} depth={depth + 1} activeFile={activeFile} run={run} />}
          </li>
        );
      })}
    </ul>
  );
}

export default function Workspace() {
  const [entries, setEntries] = useState(() => [{ id: 0, cwd: [], ok: true, command: "neofetch", output: <Welcome /> }]);
  const [input, setInput] = useState("");
  const [cwd, setCwd] = useState([]);
  const [lastOk, setLastOk] = useState(true);
  const [activeFile, setActiveFile] = useState(null);
  const [showExplorer, setShowExplorer] = useState(true);
  const [maximized, setMaximized] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const shell = useRef({ cwd: [], ok: true, history: [], historyIndex: null });
  const nextId = useRef(1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const viewerRef = useRef(null);
  const windowRef = useRef(null);
  const wasViewing = useRef(false);
  const drag = useRef(null);
  const offsetRef = useRef(offset);

  useEffect(() => {
    offsetRef.current = offset;
  }, [offset]);

  const focusInput = useCallback(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, []);

  const pushEntry = useCallback((command, output) => {
    const { cwd: promptCwd, ok: promptOk } = shell.current;
    const id = nextId.current++;
    setEntries((current) => [...current, { id, cwd: promptCwd, ok: promptOk, command, output }]);
  }, []);

  const execute = useCallback((raw) => {
    const state = shell.current;
    const command = raw.trim();
    const promptCwd = state.cwd;
    const promptOk = state.ok;
    state.historyIndex = null;
    if (command) state.history = [...state.history, command];

    const outputs = [];
    let ok = true;
    let cleared = false;
    let nextCwd = state.cwd;
    let view = null;

    for (const part of command ? command.split("&&") : []) {
      const [name = "", ...args] = part.trim().split(/\s+/);
      if (!name) continue;

      const result = runCommand(name, args, { cwd: nextCwd, history: state.history });
      if (result.clear) {
        cleared = true;
        outputs.length = 0;
      }
      if (result.output) outputs.push(result.output);
      if (result.cwd) nextCwd = result.cwd;
      if (result.file) setActiveFile(result.file);
      if (result.view) view = result.view;
      if (result.ok === false) {
        ok = false;
        break;
      }
    }

    state.cwd = nextCwd;
    state.ok = ok;
    setCwd(nextCwd);
    setLastOk(ok);
    setViewing(view);

    const id = nextId.current++;
    const output = outputs.length ? outputs.map((item, index) => <div key={index}>{item}</div>) : null;
    const entry = { id, cwd: promptCwd, ok: promptOk, command, output };
    if (cleared) {
      setEntries(output ? [entry] : []);
    } else {
      setEntries((current) => [...current, entry]);
    }
  }, []);

  const run = useCallback(
    (command) => {
      focusInput();
      execute(command);
    },
    [execute, focusInput],
  );

  useEffect(() => {
    focusInput();
  }, [focusInput]);

  useEffect(() => {
    if (entries.at(-1)?.id === 0) return;
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [entries]);

  useEffect(() => {
    if (viewing) {
      wasViewing.current = true;
      viewerRef.current?.scrollTo({ top: 0 });
      viewerRef.current?.focus({ preventScroll: true });
      const closeOnEscape = (event) => {
        if (event.key === "Escape") setViewing(null);
      };
      window.addEventListener("keydown", closeOnEscape);
      return () => window.removeEventListener("keydown", closeOnEscape);
    }

    if (wasViewing.current) {
      wasViewing.current = false;
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
      focusInput();
    }
  }, [viewing, focusInput]);

  useEffect(() => {
    if (!dragging) return;

    const clamp = (x, y) => {
      const frame = windowRef.current?.getBoundingClientRect();
      if (!frame) return { x, y };
      const current = offsetRef.current;
      const margin = 24;
      const minX = margin - frame.left + current.x;
      const maxX = window.innerWidth - margin - frame.right + current.x;
      const minY = margin - frame.top + current.y;
      const maxY = window.innerHeight - margin - frame.bottom + current.y;
      return {
        x: Math.min(Math.max(x, minX), maxX),
        y: Math.min(Math.max(y, minY), maxY),
      };
    };

    const onMove = (event) => {
      const session = drag.current;
      if (!session) return;
      setOffset(clamp(session.origin.x + event.clientX - session.start.x, session.origin.y + event.clientY - session.start.y));
    };

    const onUp = () => {
      drag.current = null;
      setDragging(false);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [dragging]);

  function startDrag(event) {
    if (maximized || event.button !== 0 || event.target.closest("button, a")) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    event.preventDefault();
    drag.current = { start: { x: event.clientX, y: event.clientY }, origin: offsetRef.current };
    setDragging(true);
  }

  function handleKeyDown(event) {
    const state = shell.current;
    const key = event.key.toLowerCase();

    if (key === "enter") {
      event.preventDefault();
      execute(input);
      setInput("");
    } else if (key === "arrowup" || key === "arrowdown") {
      event.preventDefault();
      const { history } = state;
      if (!history.length) return;
      let index = state.historyIndex;
      if (key === "arrowup") {
        index = index === null ? history.length - 1 : Math.max(index - 1, 0);
      } else if (index === null) {
        return;
      } else {
        index = index + 1 < history.length ? index + 1 : null;
      }
      state.historyIndex = index;
      setInput(index === null ? "" : history[index]);
    } else if (key === "tab") {
      event.preventDefault();
      const completion = completeInput(input, state.cwd);
      if (completion.options) {
        pushEntry(input.trim(), completion.options.join("  "));
      } else {
        setInput(completion.input);
      }
    } else if (event.ctrlKey && key === "l") {
      event.preventDefault();
      setEntries([]);
    } else if (event.ctrlKey && key === "c" && event.currentTarget.selectionStart === event.currentTarget.selectionEnd) {
      event.preventDefault();
      pushEntry(`${input}^C`, null);
      setInput("");
      state.historyIndex = null;
    }
  }

  function handlePaneClick(event) {
    if (event.target.closest("a, button") || window.getSelection()?.toString()) return;
    focusInput();
  }

  const [typedName = ""] = input.trim().split(/\s+/);
  const inputColor = !typedName || isCommand(typedName) ? "text-fg" : "text-red";

  return (
    <ShellContext value={{ run }}>
      <div
        ref={windowRef}
        style={maximized ? undefined : { transform: `translate(${offset.x}px, ${offset.y}px)` }}
        className={`flex h-full w-full flex-col overflow-hidden bg-window md:border md:border-line md:shadow-2xl md:shadow-black/60 ${
          maximized
            ? "md:fixed md:inset-0 md:z-10"
            : `md:h-[min(100%,54rem)] md:max-w-6xl md:rounded-xl ${dragging ? "md:z-20 md:select-none" : ""}`
        }`}
      >
        <header
          onPointerDown={startDrag}
          onDoubleClick={(event) => {
            if (event.target.closest("button, a")) return;
            if (window.matchMedia("(min-width: 768px)").matches) setMaximized((value) => !value);
          }}
          className={`relative flex h-10 shrink-0 items-center border-b border-line bg-chrome px-3 ${
            maximized ? "" : "md:cursor-grab active:md:cursor-grabbing"
          }`}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Clear the terminal"
              title="clear"
              onClick={() => run("clear")}
              className={`${windowButton} bg-[#ff5f57]`}
            />
            <button
              type="button"
              aria-label={showExplorer ? "Hide the file explorer" : "Show the file explorer"}
              title="toggle explorer"
              onClick={() => setShowExplorer((visible) => !visible)}
              className={`${windowButton} bg-[#febc2e]`}
            />
            <button
              type="button"
              aria-label={maximized ? "Restore the window" : "Maximize the window"}
              title={maximized ? "restore" : "maximize"}
              onClick={() => setMaximized((value) => !value)}
              className={`${windowButton} bg-[#28c840]`}
            />
          </div>
          <p className="pointer-events-none absolute inset-x-28 truncate text-center text-xs text-muted">
            frank@leo: {displayPath(viewing ?? cwd)} — {viewing ? "viewer" : "zsh"}
          </p>
          <button
            type="button"
            onClick={() => run("open ~/certifications/aws-solutions-architect.md")}
            className="ml-auto cursor-pointer rounded-full border border-orange/30 bg-orange/10 px-2.5 py-0.5 text-[11px] text-orange transition-colors hover:bg-orange/20"
          >
            ✓ AWS SAA
          </button>
        </header>

        <div className="flex min-h-0 flex-1">
          {showExplorer && (
            <nav
              aria-label="File explorer"
              className="hidden w-60 shrink-0 flex-col border-r border-line bg-chrome/50 text-[13px] md:flex"
            >
              <p className="px-3 pb-2 pt-3 text-[11px] uppercase tracking-[0.2em] text-muted">Explorer</p>
              <div className="term-scroll min-h-0 flex-1 overflow-y-auto pb-3">
                <ExplorerTree node={root} parts={[]} depth={0} activeFile={activeFile} run={run} />
              </div>
              <div className="flex gap-4 border-t border-line px-3 py-2.5 text-xs">
                <Link href={profile.github}>github</Link>
                <Link href={profile.linkedin}>linkedin</Link>
                <Link href={`mailto:${profile.email}`}>email</Link>
              </div>
            </nav>
          )}

          <section aria-label="Terminal" className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-9 shrink-0 items-end gap-1 border-b border-line bg-chrome/40 px-2 text-xs">
              <button
                type="button"
                onClick={() => setViewing(null)}
                aria-current={viewing ? undefined : "true"}
                className={tabClass(!viewing)}
              >
                <span aria-hidden="true" className="text-green">
                  ❯
                </span>
                zsh
              </button>
              {viewing && (
                <div className={`${tabClass(true)} min-w-0 pr-1.5`} aria-current="true">
                  <span aria-hidden="true" className="text-purple">
                    •
                  </span>
                  <span className="truncate">{viewing.at(-1)}</span>
                  <button
                    type="button"
                    onClick={() => setViewing(null)}
                    aria-label={`Close ${viewing.at(-1)}`}
                    className="cursor-pointer rounded px-1.5 text-muted transition-colors hover:bg-white/10 hover:text-fg"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>

            {viewing && (
              <div
                ref={viewerRef}
                tabIndex={-1}
                aria-label={`Viewing ${displayPath(viewing)}`}
                className="term-scroll min-h-0 flex-1 overflow-y-auto px-4 py-5 outline-none md:px-8 md:py-7"
              >
                <FileView parts={viewing} node={getNode(viewing)} />
              </div>
            )}

            <div
              ref={scrollRef}
              onClick={handlePaneClick}
              className={`term-scroll relative min-h-0 flex-1 overflow-y-auto px-4 py-4 md:px-6 md:py-5 ${
                viewing ? "hidden" : ""
              }`}
            >
              <div role="log" aria-live="polite" aria-label="Terminal output" className="space-y-5">
                {entries.map((entry) => (
                  <div key={entry.id}>
                    <p className="break-words">
                      <Prompt cwd={entry.cwd} ok={entry.ok} /> {entry.command}
                    </p>
                    {entry.output && <div className="mt-2 whitespace-pre-wrap break-words">{entry.output}</div>}
                  </div>
                ))}
              </div>
              <label className={`flex gap-2 ${entries.length ? "mt-5" : ""}`}>
                <Prompt cwd={cwd} ok={lastOk} />
                <input
                  ref={inputRef}
                  aria-label="Terminal command"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  className={`term-input min-w-0 flex-1 bg-transparent outline-none ${inputColor}`}
                />
              </label>
            </div>

            <div className="term-scroll flex shrink-0 gap-2 overflow-x-auto border-t border-line px-3 py-2 md:hidden">
              {quickCommands.map(([label, command]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => run(command)}
                  className="shrink-0 cursor-pointer rounded-md border border-line bg-chrome px-2.5 py-1 text-xs"
                >
                  {label}
                </button>
              ))}
            </div>
          </section>
        </div>

        <footer className="flex h-7 shrink-0 items-center justify-between gap-4 border-t border-line bg-chrome px-3 text-[11px] text-muted">
          <span className="flex min-w-0 items-center gap-2 truncate">
            <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${lastOk ? "bg-green" : "bg-red"}`} />
            {viewing ? "viewer" : "zsh"} · {displayPath(viewing ?? cwd)}
          </span>
          {viewing ? (
            <>
              <span className="hidden sm:inline">esc or × to go back to the terminal</span>
              <span className="sm:hidden">tap zsh to go back</span>
            </>
          ) : (
            <>
              <span className="hidden sm:inline">drag the title bar · tab complete · ↑↓ history</span>
              <span className="sm:hidden">tap a file to open it</span>
            </>
          )}
        </footer>
      </div>
    </ShellContext>
  );
}
