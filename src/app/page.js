import Terminal from "@/components/terminal/Terminal";
import { certification, profile } from "@/content";

export default function Home() {
  return (
    <main className="relative flex h-dvh flex-col overflow-hidden p-2 md:p-4">
      <h1 className="sr-only">
        {profile.name}, software engineer and {certification.name}
      </h1>
      <noscript>
        <p className="mb-2">
          This site is an interactive terminal and needs JavaScript. You can still reach me by{" "}
          <a href={`mailto:${profile.email}`} className="underline">
            email
          </a>
          , on{" "}
          <a href={profile.linkedin} className="underline">
            LinkedIn
          </a>{" "}
          or{" "}
          <a href={profile.github} className="underline">
            GitHub
          </a>
          , or read my{" "}
          <a href={profile.resume} className="underline">
            resume
          </a>
          .
        </p>
      </noscript>
      <div className="min-h-0 flex-1">
        <Terminal />
      </div>
    </main>
  );
}
