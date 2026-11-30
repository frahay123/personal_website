import { Fragment } from "react";
import { about, certification, education, experience, profile, projects, skills } from "@/content";
import { Link, Run } from "./ui";

function Heading({ children }) {
  return (
    <h3 className="font-bold text-orange">
      <span className="text-muted">#</span> {children}
    </h3>
  );
}

function Field({ name, children }) {
  return (
    <p>
      <span className="text-purple">{name}</span>
      <span className="text-muted">:</span> {children}
    </p>
  );
}

function Bullets({ items }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2 leading-relaxed">
          <span aria-hidden="true" className="text-cyan">
            -
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function About() {
  return (
    <>
      <Heading>about</Heading>
      {about.map((paragraph) => (
        <p key={paragraph} className="leading-relaxed">
          {paragraph}
        </p>
      ))}
    </>
  );
}

function Education() {
  return (
    <>
      <Heading>education</Heading>
      <div>
        <p className="font-bold">{education.school}</p>
        <p>{education.degree}</p>
        <p className="text-muted">{education.detail}</p>
      </div>
    </>
  );
}

function Job({ job }) {
  return (
    <>
      <Heading>
        {job.role} @ {job.company}
      </Heading>
      <p className="text-muted">
        {job.period} · {job.location}
      </p>
      {job.tags && <Field name="stack">{job.tags.join(", ").toLowerCase()}</Field>}
      <Bullets items={job.points} />
    </>
  );
}

function Project({ project }) {
  return (
    <>
      <Heading>{project.name}</Heading>
      <p className="text-muted">{project.summary}</p>
      <p className="leading-relaxed">{project.description}</p>
      {project.stats && (
        <Field name="numbers">
          {project.stats.map((stat) => `${stat.value} ${stat.label.toLowerCase()}`).join(" · ")}
        </Field>
      )}
      <Field name="stack">{project.tags.join(", ").toLowerCase()}</Field>
      {project.href && (
        <Field name="repo">
          <Link href={project.href}>{project.href.replace("https://", "")}</Link>
        </Field>
      )}
    </>
  );
}

function Certification() {
  return (
    <>
      <p className="w-fit rounded border border-orange/40 bg-orange/10 px-2 py-0.5 text-orange">✓ certified</p>
      <Heading>{certification.name}</Heading>
      <Field name="issuer">{certification.issuer}</Field>
      <Field name="covers">{certification.description}</Field>
    </>
  );
}

function Skills() {
  const key = (group) => group.toLowerCase().replace(" & ", "_and_").replace(/\s+/g, "_");

  return (
    <pre className="whitespace-pre-wrap">
      <span className="text-muted">{"{"}</span>
      {skills.map(({ group, items }, index) => (
        <Fragment key={group}>
          {"\n  "}
          <span className="text-cyan">&quot;{key(group)}&quot;</span>
          <span className="text-muted">: [</span>
          {items.map((item, itemIndex) => (
            <Fragment key={item}>
              {itemIndex > 0 && <span className="text-muted">, </span>}
              <span className="text-green">&quot;{item.toLowerCase()}&quot;</span>
            </Fragment>
          ))}
          <span className="text-muted">]{index < skills.length - 1 && ","}</span>
        </Fragment>
      ))}
      {"\n"}
      <span className="text-muted">{"}"}</span>
    </pre>
  );
}

function Contact() {
  return (
    <>
      <Heading>contact</Heading>
      <p>I&apos;m always interested in hearing about new projects and opportunities.</p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
        <dt className="text-purple">email</dt>
        <dd>
          <Link href={`mailto:${profile.email}`}>{profile.email}</Link>
        </dd>
        <dt className="text-purple">linkedin</dt>
        <dd>
          <Link href={profile.linkedin}>linkedin.com/in/frank-hayden</Link>
        </dd>
        <dt className="text-purple">github</dt>
        <dd>
          <Link href={profile.github}>github.com/frahay123</Link>
        </dd>
        <dt className="text-purple">resume</dt>
        <dd>
          <Run command="open ~/resume.pdf" className="text-cyan">
            open resume.pdf
          </Run>
        </dd>
      </dl>
    </>
  );
}

const file = (component, props) => ({ type: "file", component, props });
const dir = (children) => ({ type: "dir", children });

export const root = dir({
  "about.md": file(About),
  "education.md": file(Education),
  experience: dir(Object.fromEntries(experience.map((job) => [`${job.slug}.md`, file(Job, { job })]))),
  projects: dir(Object.fromEntries(projects.map((project) => [`${project.slug}.md`, file(Project, { project })]))),
  certifications: dir({ "aws-solutions-architect.md": file(Certification) }),
  "skills.json": file(Skills),
  "contact.md": file(Contact),
  "resume.pdf": { type: "file", href: profile.resume },
});

export function resolvePath(cwd, input = "") {
  const parts = /^[~/]/.test(input) ? [] : [...cwd];
  for (const segment of input.replace(/^[~/]+/, "").split("/")) {
    if (!segment || segment === ".") continue;
    if (segment === "..") parts.pop();
    else parts.push(segment.toLowerCase());
  }
  return parts;
}

export function getNode(parts) {
  let node = root;
  for (const part of parts) {
    if (node.type !== "dir" || !Object.hasOwn(node.children, part)) return null;
    node = node.children[part];
  }
  return node;
}

export function displayPath(parts) {
  return parts.length ? `~/${parts.join("/")}` : "~";
}

export function commandFor(parts, node) {
  const path = `~/${parts.join("/")}`;
  if (node.type === "dir") return `cd ${path} && ls`;
  return node.href ? `open ${path}` : `cat ${path}`;
}

export function FileView({ parts, node }) {
  const { component: Component, props } = node;

  return (
    <article className="max-w-3xl">
      <p className="mb-3 flex items-center gap-3 text-muted">
        <span>{displayPath(parts)}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </p>
      <div className="space-y-3">
        <Component {...props} />
      </div>
    </article>
  );
}
