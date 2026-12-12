import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource/dm-mono/400.css";
import "./reference.css";
import "./refinement.css";

export const metadata: Metadata = {
  title: "Asmit Kaushal — AI Agents & Software",
  description:
    "Asmit Kaushal is a developer in Lucknow, India, building AI agents, websites, and workflows around how people already work.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
