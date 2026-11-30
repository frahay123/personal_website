"use client";

import { createContext, use } from "react";

export const TerminalContext = createContext(null);

export function CommandLink({ command, children }) {
  const { execute, focusInput } = use(TerminalContext);

  return (
    <button
      type="button"
      onClick={() => {
        focusInput();
        execute(command);
      }}
      className="cursor-pointer font-bold underline decoration-term-yellow decoration-2 underline-offset-4 transition-colors hover:decoration-term-green"
    >
      {children ?? command}
    </button>
  );
}

export function Link({ href, children }) {
  const newTab = !href.startsWith("mailto:");

  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className="underline decoration-term-blue decoration-2 underline-offset-4 transition-colors hover:decoration-term-yellow"
    >
      {children}
    </a>
  );
}
