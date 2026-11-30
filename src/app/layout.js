import localFont from "next/font/local";
import { themes } from "@/themes";
import "./globals.css";

const hack = localFont({
  src: [
    { path: "./fonts/hack-regular-subset.woff2", weight: "400", style: "normal" },
    { path: "./fonts/hack-bold-subset.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-hack",
});

const themeScript = `try{var t=localStorage.getItem("theme");if(${JSON.stringify(themes)}.indexOf(t)>0)document.documentElement.dataset.theme=t}catch(e){}`;

export const metadata = {
  title: "Frank Leo | Software Engineer",
  description:
    "Software engineer and AWS Certified Solutions Architect – Associate focused on cloud infrastructure, automation, and AI tooling.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#d0c8c6" },
    { media: "(prefers-color-scheme: dark)", color: "#3b3228" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={hack.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-term-bg font-mono text-[13px] text-term-fg antialiased sm:text-sm lg:text-[15px]">
        {children}
      </body>
    </html>
  );
}
