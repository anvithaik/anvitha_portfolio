import type { Metadata, Viewport } from "next";
import { Anek_Malayalam } from "next/font/google";
import { site } from "@/content/profile";
import "./globals.css";

/** One family from an Indian foundry that sets both English and Malayalam, wide to condensed. */
const anek = Anek_Malayalam({
  variable: "--font-anek",
  subsets: ["latin", "malayalam"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s · Anvitha I K",
  },
  description: site.description,
  authors: [{ name: "Anvitha I K", url: site.url }],
  keywords: [
    "Anvitha I K",
    "full-stack developer",
    "MERN",
    "Next.js",
    "NestJS",
    "BCA",
    "Kannur",
    "Kerala",
    "portfolio",
  ],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: "Anvitha I K",
    title: site.title,
    description: site.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0b1410",
};

// Skip the opening curtain on repeat visits in a session and for reduced motion, before first paint.
const bootScript = `try{if(sessionStorage.getItem('aik-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.setAttribute('data-preloaded','')}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={anek.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
