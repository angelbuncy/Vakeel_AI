import "./globals.css";
import CursorEffect from "@/components/CursorEffect";
import { ThemeProvider } from "./providers";

export const metadata = {
  title: "VAKEEL.AI — AI Legal Intelligence Platform",
  description: "An AI-powered legal platform that demystifies law for citizens and accelerates case work for advocates. Access legal intelligence, draft notices, research case law, and understand your rights.",
  keywords: "legal AI, Indian law, case law search, legal notice, legal intelligence",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
          <CursorEffect />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
