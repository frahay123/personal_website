import { about, certification, education, experience, profile, projects } from "@/content";
import { Link } from "./links";

const muted = "text-term-fg/70";
const sectionTitle = "text-xl font-bold sm:text-2xl";

function Field({ label, children }) {
  return (
    <p className="mt-2">
      <span className={muted}>{label}:</span> {children}
    </p>
  );
}

function ContactList() {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
      <dt className={muted}>email</dt>
      <dd>
        <Link href={`mailto:${profile.email}`}>{profile.email}</Link>
      </dd>
      <dt className={muted}>linkedin</dt>
      <dd>
        <Link href={profile.linkedin}>linkedin.com/in/frank-hayden</Link>
      </dd>
      <dt className={muted}>github</dt>
      <dd>
        <Link href={profile.github}>github.com/frahay123</Link>
      </dd>
      <dt className={muted}>resume</dt>
      <dd>
        <Link href={profile.resume}>Frank_Leo_Resume.pdf</Link>
      </dd>
    </dl>
  );
}

function About() {
  return (
    <>
      {about.map((paragraph) => (
        <p key={paragraph} className="mt-4 leading-relaxed first:mt-0">
          {paragraph}
        </p>
      ))}
      <div className="mt-8">
        <ContactList />
      </div>
    </>
  );
}

function Cv() {
  return (
    <>
      <h3 className={sectionTitle}>Experience</h3>
      {experience.map((job) => (
        <section key={`${job.role}-${job.company}`} className="mt-6">
          <h4 className="text-base font-bold sm:text-lg">
            {job.role} @ {job.company}
          </h4>
          <p className={`mt-1 ${muted}`}>
            {job.period} · {job.location}
          </p>
          {job.tags && <Field label="stack">{job.tags.join(", ").toLowerCase()}</Field>}
          <ul className="mt-2 space-y-1.5">
            {job.points.map((point) => (
              <li key={point} className="flex gap-2 leading-relaxed">
                <span aria-hidden="true" className={muted}>
                  -
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <h3 className={`mt-10 ${sectionTitle}`}>Education</h3>
      <section className="mt-4">
        <h4 className="text-base font-bold sm:text-lg">{education.school}</h4>
        <p className="mt-1">{education.degree}</p>
        <p className={`mt-1 ${muted}`}>{education.detail}</p>
      </section>

      <h3 className={`mt-10 ${sectionTitle}`}>Certifications</h3>
      <section className="mt-4">
        <h4 className="text-base font-bold sm:text-lg">{certification.name}</h4>
        <p className={`mt-1 ${muted}`}>{certification.issuer}</p>
        <p className="mt-1">{certification.description}</p>
      </section>

      <p className="mt-10">
        <Link href={profile.resume}>Download resume (PDF)</Link>
      </p>
    </>
  );
}

function Projects() {
  return (
    <div className="space-y-8">
      {projects.map((project) => (
        <section key={project.name}>
          <h3 className="text-lg font-bold sm:text-xl">
            {project.name} <span className={`font-normal ${muted}`}>| {project.summary.toLowerCase()}</span>
          </h3>
          <p className="mt-2 leading-relaxed">{project.description}</p>
          {project.stats && (
            <Field label="numbers">
              {project.stats.map((stat) => `${stat.value} ${stat.label.toLowerCase()}`).join(" · ")}
            </Field>
          )}
          <Field label="stack">{project.tags.join(", ").toLowerCase()}</Field>
          {project.href && (
            <Field label="code">
              <Link href={project.href}>{project.href.replace("https://", "")}</Link>
            </Field>
          )}
        </section>
      ))}
    </div>
  );
}

function Contact() {
  return (
    <>
      <p className="leading-relaxed">I&apos;m always interested in hearing about new projects and opportunities.</p>
      <div className="mt-6">
        <ContactList />
      </div>
    </>
  );
}

export const pages = {
  about: { title: "About", content: <About /> },
  cv: { title: "CV", content: <Cv /> },
  projects: { title: "Projects", content: <Projects /> },
  contact: { title: "Contact", content: <Contact /> },
};
