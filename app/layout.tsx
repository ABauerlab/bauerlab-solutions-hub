import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { empresaJsonLd } from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap", adjustFontFallback: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME}: agência digital em Belo Horizonte`, template: `%s | ${SITE_NAME}` },
  description: "Sites, sistemas, tráfego pago, marca e audiovisual feitos pela mesma equipe, em Belo Horizonte.",
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icone.svg", type: "image/svg+xml" }], apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#7a49f3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <head>
        {/* img-src e connect-src liberam https para as capturas novas da vitrine (GitHub e jsDelivr). */}
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: https:; connect-src 'self' https:; frame-src 'self' https://www.youtube.com https://player.vimeo.com;"
        />
        <JsonLd data={empresaJsonLd} />
      </head>
      <body>{children}</body>
    </html>
  );
}
