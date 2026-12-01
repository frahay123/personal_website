import { Fragment } from "react";
import { certification, profile } from "@/content";
import { commandFor, displayPath, FileView, getNode, resolvePath } from "./filesystem";
import { Link, Run } from "./ui";

const logo = [
  "███████╗██╗     ",
  "██╔════╝██║     ",
  "█████╗  ██║     ",
  "██╔══╝  ██║     ",
  "██║     ███████╗",
  "╚═╝     ╚══════╝",
].join("\n");

const swatches = ["bg-orange", "bg-yellow", "bg-green", "bg-cyan", "bg-purple", "bg-red", "bg-fg", "bg-muted"];

const links = {
  github: profile.github,
  linkedin: profile.linkedin,
  email: `mailto:${profile.email}`,
};

const fail = (output) => ({ output, ok: false });

function openUrl(url) {
  if (url.startsWith("mailto:")) {
    window.location.href = url;
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

export function Neofetch() {
  const rows = [
    ["role", "System Engineer Intern @ Aplura"],
    ["education", "B.S. Computer Science @ UMBC ('27)"],
    ["cert", certification.name],
    ["focus", "cloud infrastructure · automation · AI tooling"],
    ["stack", "python · terraform · ansible · aws · docker · splunk"],
  ];

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-8">
      <pre aria-hidden="true" className="w-fit bg-linear-to-b from-orange to-yellow bg-clip-text leading-[1.15] text-transparent">
        {logo}
      </pre>
      <div className="min-w-0">
        <p className="font-bold">
          <span className="text-orange">frank</span>
          <span className="text-muted">@</span>
          <span className="text-orange">leo</span>
        </p>
        <p aria-hidden="true" className="text-muted">
          ─────────
        </p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-4">
          {rows.map(([key, value]) => (
            <Fragment key={key}>
              <dt className="text-cyan">{key}</dt>
              <dd>{value}</dd>
            </Fragment>
          ))}
        </dl>
        <div aria-hidden="true" className="mt-3 flex gap-1.5">
          {swatches.map((swatch) => (
            <span key={swatch} className={`h-3 w-5 rounded-sm ${swatch}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Welcome() {
  return (
    <>
      <Neofetch />
      <p className="mt-4 text-muted">
        Welcome! Explore with <Run command="ls" className="text-fg" />, read a file with{" "}
        <Run command="cat ~/about.md" className="text-fg">
          cat about.md
        </Run>
        , or <span className="hidden md:inline">click a file in the explorer</span>
        <span className="md:hidden">tap a file below</span> to view it on its own.{" "}
        <Run command="help" className="text-fg" /> lists every command.
      </p>
    </>
  );
}

function Entry({ parts, node }) {
  const name = parts.at(-1);
  if (node.type === "dir") {
    return (
      <Run command={commandFor(parts, node)} className="font-bold text-cyan">
        {name}/
      </Run>
    );
  }
  const color = node.href ? "text-red" : name.endsWith(".json") ? "text-yellow" : "";
  return (
    <Run command={commandFor(parts, node)} className={color}>
      {name}
    </Run>
  );
}

function Listing({ parts, node }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1">
      {Object.entries(node.children).map(([name, child]) => (
        <Entry key={name} parts={[...parts, name]} node={child} />
      ))}
    </div>
  );
}

function Tree({ parts, node }) {
  const lines = [];
  const walk = (current, currentParts, prefix) => {
    const children = Object.entries(current.children);
    children.forEach(([name, child], index) => {
      const last = index === children.length - 1;
      const childParts = [...currentParts, name];
      lines.push({ prefix: prefix + (last ? "└── " : "├── "), parts: childParts, node: child });
      if (child.type === "dir") walk(child, childParts, prefix + (last ? "    " : "│   "));
    });
  };
  walk(node, parts, "");
  const dirs = lines.filter((line) => line.node.type === "dir").length;

  return (
    <div>
      <p className="font-bold text-cyan">{displayPath(parts)}</p>
      {lines.map((line) => (
        <p key={line.parts.join("/")} className="whitespace-pre">
          <span className="text-muted">{line.prefix}</span>
          <Entry parts={line.parts} node={line.node} />
        </p>
      ))}
      <p className="mt-2 text-muted">
        {dirs} directories, {lines.length - dirs} files
      </p>
    </div>
  );
}

const helpSections = [
  [
    "navigate",
    [
      ["ls [dir]", "list a directory", "ls"],
      ["cd <dir>", "change directory (cd .. goes up)"],
      ["tree", "show every file", "tree"],
      ["pwd", "print the current path", "pwd"],
    ],
  ],
  [
    "read",
    [
      ["cat <file>", "print a file here, e.g. cat about.md"],
      ["open <file>", "view a file on its own (esc to come back)"],
      ["open <link>", "resume.pdf | github | linkedin | email"],
    ],
  ],
  [
    "about",
    [
      ["neofetch", "system info, except it's me", "neofetch"],
      ["whoami", "the short version", "whoami"],
    ],
  ],
  [
    "shell",
    [
      ["history", "commands you've run", "history"],
      ["clear", "clear the screen (ctrl+l)", "clear"],
    ],
  ],
];

function Help() {
  return (
    <div className="space-y-3">
      {helpSections.map(([section, rows]) => (
        <div key={section}>
          <p className="text-orange">{section}</p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 pl-4">
            {rows.map(([usage, description, command]) => (
              <Fragment key={usage}>
                <dt>{command ? <Run command={command}>{usage}</Run> : usage}</dt>
                <dd className="text-muted">{description}</dd>
              </Fragment>
            ))}
          </dl>
        </div>
      ))}
      <p className="text-muted">tab completes commands and paths · ↑/↓ browse history</p>
    </div>
  );
}

function History({ items }) {
  return items.map((item, index) => (
    <p key={`${index}-${item}`} className="whitespace-pre">
      <span className="text-muted">{String(index + 1).padStart(4)} </span>
      <Run command={item} className="no-underline hover:underline">
        {item}
      </Run>
    </p>
  ));
}

function readFile(target, cwd, command) {
  const parts = resolvePath(cwd, target);
  const node = getNode(parts);
  if (!node) return fail(`${command}: ${target}: No such file or directory`);
  if (node.type === "dir") return fail(`${command}: ${target}: Is a directory`);
  return { parts, node };
}

export const commands = {
  ls: {
    run: ([target = "."], { cwd }) => {
      const parts = resolvePath(cwd, target);
      const node = getNode(parts);
      if (!node) return fail(`ls: ${target}: No such file or directory`);
      if (node.type === "file") return { output: <Entry parts={parts} node={node} /> };
      return { output: <Listing parts={parts} node={node} /> };
    },
  },
  cd: {
    run: ([target = "~"], { cwd }) => {
      const parts = resolvePath(cwd, target);
      const node = getNode(parts);
      if (!node) return fail(`cd: no such file or directory: ${target}`);
      if (node.type !== "dir") return fail(`cd: not a directory: ${target}`);
      return { cwd: parts };
    },
  },
  tree: {
    run: ([target = "."], { cwd }) => {
      const parts = resolvePath(cwd, target);
      const node = getNode(parts);
      if (!node || node.type !== "dir") return fail(`tree: ${target}: not a directory`);
      return { output: <Tree parts={parts} node={node} /> };
    },
  },
  pwd: {
    run: (args, { cwd }) => ({ output: ["/home/frank", ...cwd].join("/") }),
  },
  cat: {
    run: ([target], { cwd }) => {
      if (!target) return fail("usage: cat <file>");
      const result = readFile(target, cwd, "cat");
      if (result.ok === false) return result;
      const { parts, node } = result;
      if (node.href) {
        return fail(
          <>
            cat: {target}: binary file. Try{" "}
            <Run command={`open ~/${parts.join("/")}`} className="text-fg">
              open {parts.at(-1)}
            </Run>
          </>,
        );
      }
      return { output: <FileView parts={parts} node={node} />, file: parts.join("/") };
    },
  },
  open: {
    run: ([target], context) => {
      if (!target) return fail("usage: open <file> | open github | open linkedin | open email");

      const link = links[target.toLowerCase()];
      if (link) {
        openUrl(link);
        return {
          output: (
            <>
              Opening {target.toLowerCase()}… <Link href={link}>{link.replace(/^mailto:|^https:\/\//, "")}</Link>
            </>
          ),
        };
      }

      const result = readFile(target, context.cwd, "open");
      if (result.ok === false) return result;
      const { parts, node } = result;
      if (!node.href) {
        return {
          output: <span className="text-muted">opened {displayPath(parts)} in the viewer</span>,
          view: parts,
          file: parts.join("/"),
        };
      }

      openUrl(node.href);
      return {
        output: (
          <>
            Opening {parts.at(-1)}… <Link href={node.href}>{parts.at(-1)}</Link>
          </>
        ),
        file: parts.join("/"),
      };
    },
  },
  neofetch: { run: () => ({ output: <Neofetch /> }) },
  whoami: {
    run: () => ({
      output: (
        <>
          <p>frank</p>
          <p className="text-muted">software engineer · CS @ UMBC · {certification.name}</p>
        </>
      ),
    }),
  },
  history: { run: (args, { history }) => ({ output: <History items={history} /> }) },
  clear: { run: () => ({ clear: true }) },
  help: { run: () => ({ output: <Help /> }) },
  echo: { hidden: true, run: (args) => ({ output: args.join(" ") }) },
  date: { hidden: true, run: () => ({ output: new Date().toString() }) },
  sudo: {
    hidden: true,
    run: (args) => {
      if (args.join(" ").toLowerCase() === "hire frank") {
        openUrl(links.email);
        return { output: "Access granted. Opening your mail app…" };
      }
      return fail(
        <>
          sudo: permission denied. psst, try{" "}
          <Run command="sudo hire frank" className="text-fg">
            sudo hire frank
          </Run>
        </>,
      );
    },
  },
  exit: { hidden: true, run: () => ({ output: "There's no logging out of this one. Try cat contact.md instead." }) },
};

const pathCommands = new Set(["ls", "cd", "cat", "open", "tree"]);
const visibleCommands = Object.keys(commands).filter((name) => !commands[name].hidden);

export function isCommand(name) {
  return Object.hasOwn(commands, name.toLowerCase());
}

export function runCommand(name, args, context) {
  if (!isCommand(name)) return fail(`zsh: command not found: ${name}`);
  return commands[name.toLowerCase()].run(args, context);
}

function commonPrefix(values) {
  return values.reduce((prefix, value) => {
    let length = 0;
    while (length < prefix.length && prefix[length] === value[length]) length++;
    return prefix.slice(0, length);
  });
}

export function complete(input, cwd) {
  const tokens = input.trimStart().split(/\s+/);

  if (tokens.length === 1) {
    const prefix = tokens[0].toLowerCase();
    const matches = visibleCommands.filter((name) => name.startsWith(prefix));
    return { matches, apply: (match) => (matches.length === 1 ? `${match} ` : match) };
  }

  if (!pathCommands.has(tokens[0].toLowerCase())) return { matches: [] };

  const token = tokens.at(-1);
  const slash = token.lastIndexOf("/");
  const base = token.slice(0, slash + 1);
  const prefix = token.slice(slash + 1).toLowerCase();
  const node = getNode(resolvePath(cwd, base || "."));
  if (!node || node.type !== "dir") return { matches: [] };

  const matches = Object.entries(node.children)
    .filter(([name]) => name.startsWith(prefix))
    .map(([name, child]) => (child.type === "dir" ? `${name}/` : name));
  return { matches, apply: (match) => [...tokens.slice(0, -1), base + match].join(" ") };
}

export function completeInput(input, cwd) {
  const { matches, apply } = complete(input, cwd);
  if (!matches.length) return { input };
  if (matches.length === 1) return { input: apply(matches[0]) };

  const shared = commonPrefix(matches);
  const extended = apply(shared);
  return extended.length > input.trimStart().length ? { input: extended } : { input, options: matches };
}
