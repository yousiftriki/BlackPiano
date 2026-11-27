import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/content/site";
import { BASE_PATH } from "@/lib/asset";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        {/* Home page intro: keep everything but the logo black until the logo has lit up.
            Set before first paint; SiteHeader ends it, with a failsafe in case scripts stall. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(location.pathname.replace(/\\/$/,"")===${JSON.stringify(BASE_PATH)}&&!matchMedia("(prefers-reduced-motion: reduce)").matches){var r=document.documentElement;r.dataset.intro="playing";setTimeout(function(){r.dataset.intro="done"},5000)}`,
          }}
        />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
