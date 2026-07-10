import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arthurybson.adv.br"),
  title: {
    default: "Arthur Ybson | Assessoria Jurídica Estratégica",
    template: "%s | Arthur Ybson Advocacia",
  },
  description: "Assessoria jurídica estratégica com foco em segurança e resultado em Mossoró/RN. Atendimento humanizado, transparência e atuação técnica para proteger seus interesses.",
  keywords: ["advocacia", "advogado", "direito", "jurídico", "Mossoró", "RN", "Rio Grande do Norte", "assessoria jurídica", "advogado em mossoró"],
  authors: [{ name: "Arthur Ybson", url: "https://arthurybson.adv.br" }],
  creator: "Arthur Ybson",
  publisher: "Arthur Ybson Advocacia",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Arthur Ybson | Assessoria Jurídica Estratégica",
    description: "Assessoria jurídica estratégica com foco em segurança e resultado em Mossoró/RN.",
    url: "https://arthurybson.adv.br",
    siteName: "Arthur Ybson Advocacia",
    images: [
      {
        url: "/images/hero.jpeg",
        width: 1200,
        height: 630,
        alt: "Arthur Ybson - Assessoria Jurídica Estratégica",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arthur Ybson | Assessoria Jurídica Estratégica",
    description: "Assessoria jurídica estratégica com foco em segurança e resultado em Mossoró/RN.",
    images: ["/images/hero.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${plusJakarta.variable}`}>
      <body>
        <Header />
        <div className="pt-24">
          {children}
        </div>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
