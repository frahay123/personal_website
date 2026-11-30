import ContactForm from "@/components/ContactForm";
import {
  ArrowUpRightIcon,
  BadgeCheckIcon,
  FileTextIcon,
  GitHubIcon,
  GraduationCapIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";
import { certification, education, experience, profile, projects, skills } from "@/content";

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const fadeUp = "animate-fade-up motion-reduce:animate-none";
const card = "rounded-2xl border border-white/10 bg-white/[0.02] p-6";
const secondaryButton =
  "inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/5";

function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-white/5 py-16 sm:py-20">
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">{title}</h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-white/[0.04] px-2.5 py-0.5 text-xs text-zinc-300 ring-1 ring-inset ring-white/10"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function ExternalLink({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <div className="relative isolate">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[44rem]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,rgb(255_255_255/0.07),transparent)]"
      />

      <header className="sticky top-0 z-50 border-b border-white/5 bg-zinc-950/70 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-3xl items-center justify-between px-6">
          <a href="#top" className="font-semibold tracking-tight text-zinc-100">
            {profile.name}
          </a>
          <div className="flex items-center gap-6 text-sm">
            <ul className="hidden items-center gap-6 sm:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-zinc-100">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ExternalLink
              href={profile.resume}
              className="rounded-full border border-white/10 px-3.5 py-1.5 font-medium text-zinc-100 transition hover:border-white/25 hover:bg-white/5"
            >
              Resume
            </ExternalLink>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-6">
        <section className="pb-20 pt-20 sm:pb-24 sm:pt-28">
          <a
            href="#credentials"
            className={`${fadeUp} inline-flex items-center gap-2 rounded-full border border-aws/30 bg-aws/[0.06] py-1 pl-2 pr-3 text-xs font-medium text-zinc-200 transition hover:border-aws/60`}
          >
            <BadgeCheckIcon className="size-4 text-aws" />
            {certification.name}
          </a>
          <h1
            className={`${fadeUp} mt-6 text-5xl font-semibold tracking-tight text-zinc-50 sm:text-6xl`}
            style={{ animationDelay: "80ms" }}
          >
            {profile.name}
          </h1>
          <p className={`${fadeUp} mt-4 text-lg text-zinc-300 sm:text-xl`} style={{ animationDelay: "160ms" }}>
            {profile.headline}
          </p>
          <p className={`${fadeUp} mt-6 max-w-2xl leading-relaxed`} style={{ animationDelay: "240ms" }}>
            I&apos;m a computer science student at UMBC and a system engineer intern at{" "}
            <span className="text-zinc-200">Aplura</span>, where I automate infrastructure with Terraform and Ansible and
            build AI-assisted security alerting in Python. I enjoy designing serverless systems on AWS that are secure,
            reliable, and inexpensive to run.
          </p>
          <div className={`${fadeUp} mt-8 flex flex-wrap gap-3`} style={{ animationDelay: "320ms" }}>
            <ExternalLink
              href={profile.resume}
              className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-white"
            >
              <FileTextIcon className="size-4" />
              Resume
            </ExternalLink>
            <ExternalLink href={profile.github} className={secondaryButton}>
              <GitHubIcon className="size-4" />
              GitHub
            </ExternalLink>
            <ExternalLink href={profile.linkedin} className={secondaryButton}>
              <LinkedInIcon className="size-4" />
              LinkedIn
            </ExternalLink>
            <a href={`mailto:${profile.email}`} className={secondaryButton}>
              <MailIcon className="size-4" />
              Email
            </a>
          </div>
        </section>

        <Section id="experience" title="Experience">
          <ol className="space-y-12">
            {experience.map((job) => (
              <li key={`${job.role}-${job.company}`} className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-8">
                <p className="pt-1 font-mono text-xs text-zinc-500">{job.period}</p>
                <div>
                  <h3 className="font-medium text-zinc-100">
                    {job.role} <span className="text-zinc-600">·</span>{" "}
                    <span className="text-zinc-300">{job.company}</span>
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500">{job.location}</p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-4 before:absolute before:left-0 before:top-[0.6rem] before:size-1 before:rounded-full before:bg-zinc-600"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                  {job.tags && (
                    <div className="mt-4">
                      <Tags items={job.tags} />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <div className="space-y-4">
            {projects.map((project) => (
              <article key={project.name} className={`${card} transition hover:border-white/20 hover:bg-white/[0.035]`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-medium text-zinc-100">{project.name}</h3>
                    <p className="mt-1 text-sm text-zinc-500">{project.summary}</p>
                  </div>
                  {project.href && (
                    <ExternalLink
                      href={project.href}
                      aria-label={`${project.name} source code on GitHub`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300 transition hover:border-white/25 hover:text-zinc-100"
                    >
                      <GitHubIcon className="size-3.5" />
                      Code
                      <ArrowUpRightIcon className="size-3" />
                    </ExternalLink>
                  )}
                </div>
                <p className="mt-4 text-sm leading-relaxed">{project.description}</p>
                {project.stats && (
                  <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-4">
                    {project.stats.map((stat) => (
                      <div key={stat.label} className="flex flex-col-reverse justify-end bg-zinc-950 px-4 py-3">
                        <dt className="text-xs text-zinc-500">{stat.label}</dt>
                        <dd className="mb-0.5 text-xl font-semibold tracking-tight text-zinc-100">{stat.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <div className="mt-5">
                  <Tags items={project.tags} />
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="credentials" title="Education & Certifications">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-aws/25 bg-linear-to-b from-aws/[0.08] to-transparent p-6">
              <div className="flex size-10 items-center justify-center rounded-xl bg-aws/10 text-aws ring-1 ring-inset ring-aws/25">
                <BadgeCheckIcon className="size-5" />
              </div>
              <h3 className="mt-5 font-medium text-zinc-100">{certification.name}</h3>
              <p className="mt-1 text-sm text-zinc-500">{certification.issuer}</p>
              <p className="mt-4 text-sm leading-relaxed">{certification.description}</p>
            </div>
            <div className={card}>
              <div className="flex size-10 items-center justify-center rounded-xl bg-white/5 text-zinc-300 ring-1 ring-inset ring-white/10">
                <GraduationCapIcon className="size-5" />
              </div>
              <h3 className="mt-5 font-medium text-zinc-100">{education.school}</h3>
              <p className="mt-1 text-sm text-zinc-500">{education.degree}</p>
              <p className="mt-4 text-sm leading-relaxed">{education.detail}</p>
            </div>
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-6">
            {skills.map(({ group, items }) => (
              <div key={group} className="grid gap-3 sm:grid-cols-[9rem_1fr] sm:gap-8">
                <dt className="pt-0.5 text-sm text-zinc-300">{group}</dt>
                <dd>
                  <Tags items={items} />
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact">
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <p className="text-2xl font-semibold tracking-tight text-zinc-100">Let&apos;s talk.</p>
              <p className="mt-3 leading-relaxed">
                I&apos;m always interested in hearing about new projects and opportunities. Send a message here or reach
                me directly.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="group inline-flex items-center gap-3 text-zinc-300 transition hover:text-zinc-100"
                  >
                    <MailIcon className="size-4 text-zinc-500 transition group-hover:text-zinc-200" />
                    {profile.email}
                  </a>
                </li>
                <li>
                  <ExternalLink
                    href={profile.linkedin}
                    className="group inline-flex items-center gap-3 text-zinc-300 transition hover:text-zinc-100"
                  >
                    <LinkedInIcon className="size-4 text-zinc-500 transition group-hover:text-zinc-200" />
                    linkedin.com/in/frank-hayden
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink
                    href={profile.github}
                    className="group inline-flex items-center gap-3 text-zinc-300 transition hover:text-zinc-100"
                  >
                    <GitHubIcon className="size-4 text-zinc-500 transition group-hover:text-zinc-200" />
                    github.com/frahay123
                  </ExternalLink>
                </li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </Section>
      </main>

      <footer className="mx-auto max-w-3xl px-6">
        <div className="flex flex-col gap-2 border-t border-white/5 py-10 text-xs text-zinc-500 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Frank Leo</p>
          <p>Built with Next.js and Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
