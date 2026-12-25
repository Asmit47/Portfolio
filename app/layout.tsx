import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource/dm-mono/400.css";
import "./portfolio.css";

export const metadata: Metadata = {
  title: "Asmit Kaushal | AI Engineer",
  description:
    "Asmit Kaushal is an AI engineer in Lucknow, India, building AI agents, practical business automations, and software products.",
};

const initializeTheme = `try {
  if (localStorage.getItem("portfolio-theme") === "dark") {
    document.documentElement.dataset.theme = "dark";
  }
} catch {}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initializeTheme }} /></head>
      <body>{children}</body>
    </html>
  );
}
