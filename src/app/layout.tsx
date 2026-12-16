import type { Metadata, Viewport } from "next";
import { Archivo, Big_Shoulders } from "next/font/google";

import "./globals.css";

/** Stamped numerals and titles. Variable wght 100-900 + opsz 10-72. */
const display = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-big-shoulders",
  display: "swap",
});

/** Everything you read. Variable wght 100-900 + wdth 62-125. */
const sans = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Streak",
  description:
    "A private streak tracker for the habits that matter: smoke-free, no-fap, gym.",
  applicationName: "Streak",
  appleWebApp: { capable: true, title: "Streak", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E9ECEF" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1114" },
  ],
};

/** Applies the stored theme before first paint so there is no flash. */
const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("streak-theme");
    var dark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  } catch (error) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
