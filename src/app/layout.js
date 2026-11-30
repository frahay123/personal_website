import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata = {
  title: "Frank Leo | Software Engineer",
  description:
    "Software engineer and AWS Certified Solutions Architect – Associate focused on cloud infrastructure, automation, and AI tooling.",
};

export const viewport = {
  themeColor: "#09090b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="bg-zinc-950 font-sans text-zinc-400 antialiased">{children}</body>
    </html>
  );
}
