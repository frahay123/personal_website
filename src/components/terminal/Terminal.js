"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Banner, commands, getCompletions, isCommand } from "./commands";
import { TerminalContext } from "./links";
import { pages } from "./pages";

function Prompt() {
  return (
    <span aria-hidden="true" className="shrink-0">
      <span className="text-term-yellow">guest</span>
      <span className="text-term-gray">@</span>
      <span className="text-term-green">frankleo</span>
      <span className="text-term-gray">:$ ~</span>
    </span>
  );
}

export default function Terminal() {
  const [entries, setEntries] = useState(() => [{ id: 0, command: "", output: <Banner /> }]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(null);
  const [page, setPage] = useState(null);
  const nextId = useRef(1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);
  const dialogRef = useRef(null);

  const focusInput = useCallback(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, []);

  const addEntry = useCallback((command, output) => {
    const id = nextId.current++;
    setEntries((current) => [...current, { id, command, output }]);
  }, []);

  const execute = useCallback(
    (raw) => {
      const command = raw.trim();
      const [name = "", ...args] = command.split(/\s+/);
      setHistoryIndex(null);
      if (command) setCommandHistory((history) => [...history, command]);

      if (name.toLowerCase() === "clear") {
        setEntries([]);
        return;
      }

      let output = null;
      if (isCommand(name)) {
        output = commands[name.toLowerCase()].run(args, { openPage: setPage });
      } else if (command) {
        output = `shell: command not found: ${name}. Try 'help' to get started.`;
      }
      addEntry(command, output);
    },
    [addEntry],
  );

  useEffect(() => {
    focusInput();
  }, [focusInput]);

  useEffect(() => {
    if (entries.at(-1)?.id === 0) return;
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [entries]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (page && !dialog.open) dialog.showModal();
    if (!page && dialog.open) dialog.close();
  }, [page]);

  function handleKeyDown(event) {
    const key = event.key.toLowerCase();

    if (key === "enter") {
      event.preventDefault();
      execute(input);
      setInput("");
    } else if (key === "arrowup") {
      event.preventDefault();
      if (!commandHistory.length) return;
      const index = historyIndex === null ? commandHistory.length - 1 : Math.max(historyIndex - 1, 0);
      setHistoryIndex(index);
      setInput(commandHistory[index]);
    } else if (key === "arrowdown") {
      event.preventDefault();
      if (historyIndex === null) return;
      const index = historyIndex + 1;
      setHistoryIndex(index < commandHistory.length ? index : null);
      setInput(index < commandHistory.length ? commandHistory[index] : "");
    } else if (key === "tab") {
      event.preventDefault();
      const matches = getCompletions(input);
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        addEntry(input.trim(), matches.map((match) => match.split(" ").pop()).join("  "));
      }
    } else if (event.ctrlKey && key === "l") {
      event.preventDefault();
      setEntries([]);
    } else if (event.ctrlKey && key === "c" && event.currentTarget.selectionStart === event.currentTarget.selectionEnd) {
      event.preventDefault();
      addEntry(`${input}^C`, null);
      setInput("");
      setHistoryIndex(null);
    }
  }

  function handleTerminalClick(event) {
    if (event.target.closest("a, button") || window.getSelection()?.toString()) return;
    focusInput();
  }

  const [typedName = ""] = input.trim().split(/\s+/);
  const inputColor = !typedName || isCommand(typedName) ? "text-term-ok" : "text-term-red";

  return (
    <TerminalContext value={{ execute, focusInput }}>
      <div className="h-full rounded border-2 border-term-yellow p-2 sm:p-4 md:p-8">
        <div ref={scrollRef} onClick={handleTerminalClick} className="term-scroll h-full overflow-y-auto pr-1">
          <div role="log" aria-live="polite" aria-label="Terminal output">
            {entries.map((entry) => (
              <div key={entry.id} className="mb-4">
                <p className="break-words">
                  <Prompt /> {entry.command}
                </p>
                {entry.output && <div className="mt-1 whitespace-pre-wrap break-words">{entry.output}</div>}
              </div>
            ))}
          </div>
          <label className="flex gap-2">
            <Prompt />
            <input
              ref={inputRef}
              aria-label="Type a command and press Enter"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              className={`min-w-0 flex-1 bg-transparent caret-term-fg outline-none ${inputColor}`}
            />
          </label>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="page-title"
        onClose={() => setPage(null)}
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="m-auto max-h-[88dvh] w-[min(52rem,calc(100vw-1.5rem))] overflow-hidden rounded-md border-4 border-term-fg bg-term-bg p-0 text-term-fg shadow-2xl backdrop:bg-black/50"
      >
        {page && (
          <>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialogRef.current.close()}
              className="absolute right-2 top-1 z-10 cursor-pointer px-2 text-3xl leading-none transition-colors hover:text-term-red sm:right-4 sm:top-3"
            >
              ×
            </button>
            <div className="term-scroll max-h-[calc(88dvh-8px)] overflow-y-auto px-5 py-8 sm:p-10">
              <h2 id="page-title" className="pr-8 text-2xl font-bold sm:text-3xl">
                {pages[page].title}
              </h2>
              <div className="mt-6">{pages[page].content}</div>
            </div>
          </>
        )}
      </dialog>
    </TerminalContext>
  );
}
