import Workspace from "@/components/terminal/Workspace";
import { certification, profile } from "@/content";

export default function Home() {
  return (
    <main className="relative flex h-dvh items-center justify-center overflow-hidden md:p-6 lg:p-10">
      <h1 className="sr-only">
        {profile.name}, software engineer and {certification.name}
      </h1>
      <noscript>
        <p className="absolute inset-x-0 top-0 z-20 border-b border-line bg-chrome p-3 text-center">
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
      <Workspace />
    </main>
  );
}
