import type { Metadata } from "next";
import "@fontsource/poppins/latin-300.css";
import "@fontsource/kanit/thai-300.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/kanit/thai-400.css";
import "@fontsource/kanit/thai-500.css";
import "./globals.css";
import "./reference-v2.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://aitscctv.github.io/website/"),
  robots: { index: false, follow: false },
  icons: { icon: "/website/images/aits-logo-transparent.png?v=3" },
  twitter: { card: "summary_large_image" },
  openGraph: {
    type: "website",
    alternateLocale: ["en_US"],
    images: [{ url: "/website/images/hero-aits-building.webp", width: 1706, height: 960 }],
  },
  other: {
    "page-type": "service",
    "site-kind": "other",
    "theme-color": "#0B0D10",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" data-type="service" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/website/assets/motion/motion.css" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)",
          }}
        />
      </head>
      <body>
        {children}
        <script type="module" src="/website/assets/motion/motion.js" />
      </body>
    </html>
  );
}
