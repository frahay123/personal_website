import localFont from "next/font/local";
import "./globals.css";

const jetbrainsMono = localFont({
  src: [
    { path: "./fonts/jetbrains-mono-regular-subset.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jetbrains-mono-bold-subset.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-jetbrains",
});

export const metadata = {
  title: "Frank Leo | Software Engineer",
  description:
    "Software engineer and AWS Certified Solutions Architect – Associate focused on cloud infrastructure, automation, and AI tooling.",
};

export const viewport = {
  themeColor: "#090c12",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body className="font-mono text-[13px] text-fg antialiased md:text-sm">{children}</body>
    </html>
  );
}
