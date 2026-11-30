"use client";

import { createContext, use } from "react";

export const ShellContext = createContext(null);

export function Run({ command, children, className = "" }) {
  const { run } = use(ShellContext);

  return (
    <button
      type="button"
      onClick={() => run(command)}
      className={`cursor-pointer underline decoration-dotted decoration-1 underline-offset-4 transition-colors hover:decoration-solid ${className}`}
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
      className="text-cyan underline decoration-cyan/40 underline-offset-4 transition-colors hover:decoration-cyan"
    >
      {children}
    </a>
  );
}
