import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono, Montserrat } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* Montserrat is used only for the logo wordmark, matching the brand artwork. */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shri Vignesh Chemical | Construction chemicals manufacturer, Coimbatore",
  description:
    "Manufacturer of PCE admixtures, waterproofing systems, grouts and chemical anchors in Coimbatore, Tamil Nadu. Technical data sheets and guidance for every grade.",
};

export const viewport: Viewport = {
  themeColor: "#eef4f3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${archivo.variable} ${geistMono.variable} ${montserrat.variable} antialiased`}
    >
      <head>
        {/* Marks JS as available before first paint, so reveal-animated content can start hidden. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      {/* extensions such as Grammarly stamp attributes on <body> before React hydrates */}
      <body className="min-h-svh" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only fixed top-3 left-4 z-[60] rounded-full bg-ink px-5 py-3 text-[0.95rem] font-semibold text-paper focus:not-sr-only"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
