import { Fragment } from "react";
import { certification, profile, skills } from "@/content";
import { themes } from "@/themes";
import { CommandLink, Link } from "./links";

const bannerArt = [
  "   ___                _",
  "  / __\\ __ __ _ _ __ | | __",
  " / _\\| '__/ _` | '_ \\| |/ /",
  "/ /  | | | (_| | | | |   <",
  "\\/   |_|  \\__,_|_| |_|_|\\_\\",
  "",
  "   __",
  "  / /  ___  ___",
  " / /  / _ \\/ _ \\",
  "/ /__|  __/ (_) |",
  "\\____/\\___|\\___/",
].join("\n");

const muted = "text-term-fg/70";

export function Banner() {
  return (
    <>
      <pre aria-hidden="true" className="mt-3 leading-tight">
        {bannerArt}
      </pre>
      <p className="mt-4">
        Software engineer · <span className="font-bold">{certification.name}</span>
      </p>
      <p>CS @ UMBC · System Engineer Intern @ Aplura</p>
      <p className="mt-4">Type &apos;help&apos; for commands</p>
      <p>Type &apos;clear&apos; to clear</p>
      <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
        <span>Try:</span>
        {["about", "cv", "projects", "contact", "resume"].map((command) => (
          <CommandLink key={command} command={command} />
        ))}
      </p>
    </>
  );
}

function openUrl(url) {
  if (url.startsWith("mailto:")) {
    window.location.href = url;
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

function applyTheme(theme) {
  const root = document.documentElement;
  try {
    if (theme === "default") {
      delete root.dataset.theme;
      localStorage.removeItem("theme");
    } else {
      root.dataset.theme = theme;
      localStorage.setItem("theme", theme);
    }
  } catch {}
}

function ThemeList() {
  return (
    <>
      Available themes:{" "}
      {themes.map((theme, index) => (
        <Fragment key={theme}>
          {index > 0 && ", "}
          <CommandLink command={`theme ${theme}`}>{theme}</CommandLink>
        </Fragment>
      ))}
    </>
  );
}

function openPage(page, label) {
  return (args, shell) => {
    shell.openPage(page);
    return `Opening ${label} page...`;
  };
}

function openLink(url, message, label) {
  return function runOpenLink() {
    openUrl(url);
    return (
      <>
        {message} <Link href={url}>{label}</Link>
      </>
    );
  };
}

export const commands = {
  about: { description: "Who I am", run: openPage("about", "about") },
  cv: { description: "Experience, education, and certification", run: openPage("cv", "CV") },
  projects: { description: "Things I've built", run: openPage("projects", "projects") },
  skills: {
    description: "Languages, cloud, and tools",
    run: () => (
      <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        {skills.map(({ group, items }) => (
          <Fragment key={group}>
            <span className="font-bold">{group.toLowerCase()}</span>
            <span>{items.join(", ").toLowerCase()}</span>
          </Fragment>
        ))}
      </div>
    ),
  },
  certs: {
    description: "Certifications",
    run: () => (
      <>
        <p className="font-bold">{certification.name}</p>
        <p>
          <span className={muted}>issuer:</span> {certification.issuer}
        </p>
        <p>
          <span className={muted}>covers:</span> {certification.description}
        </p>
      </>
    ),
  },
  contact: { description: "Get in touch", run: openPage("contact", "contact") },
  resume: {
    description: "Open my resume (PDF)",
    run: openLink(profile.resume, "Opening resume...", "Frank_Leo_Resume.pdf"),
  },
  github: {
    description: "Open my GitHub",
    run: openLink(profile.github, "Opening GitHub...", "github.com/frahay123"),
  },
  linkedin: {
    description: "Open my LinkedIn",
    run: openLink(profile.linkedin, "Opening LinkedIn...", "linkedin.com/in/frank-hayden"),
  },
  email: {
    description: "Send me an email",
    run: openLink(`mailto:${profile.email}`, "Opening your mail app...", profile.email),
  },
  theme: {
    description: "Change the colour theme. Usage: theme <name> | theme -l",
    run: ([name]) => {
      if (!name || name === "-l" || name === "--list") return <ThemeList />;

      const theme = name.toLowerCase();
      if (!themes.includes(theme)) {
        return (
          <>
            Theme &quot;{name}&quot; not found. <ThemeList />
          </>
        );
      }

      applyTheme(theme);
      return `Theme set to ${theme}.`;
    },
  },
  banner: { description: "Display the welcome banner", run: () => <Banner /> },
  clear: { description: "Clear the terminal", run: () => null },
  help: {
    description: "Show available commands",
    run: () => (
      <>
        <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
          {visibleCommands.map((name) => (
            <Fragment key={name}>
              <span>
                <CommandLink command={name} />
              </span>
              <span>{commands[name].description}</span>
            </Fragment>
          ))}
        </div>
        <p className={`mt-3 ${muted}`}>[tab] autocomplete · [up/down] history · [ctrl+l] clear</p>
      </>
    ),
  },
  whoami: { hidden: true, run: () => "guest" },
  date: { hidden: true, run: () => new Date().toString() },
  echo: { hidden: true, run: (args) => args.join(" ") },
  sudo: { hidden: true, run: () => "Permission denied: nice try." },
};

const visibleCommands = Object.keys(commands).filter((name) => !commands[name].hidden);

export function isCommand(name) {
  return Object.hasOwn(commands, name.toLowerCase());
}

export function getCompletions(input) {
  const value = input.trimStart().toLowerCase();

  if (value.startsWith("theme ")) {
    const prefix = value.slice("theme ".length).trim();
    return themes.filter((theme) => theme.startsWith(prefix)).map((theme) => `theme ${theme}`);
  }

  if (/\s/.test(value)) return [];
  return visibleCommands.filter((name) => name.startsWith(value));
}
