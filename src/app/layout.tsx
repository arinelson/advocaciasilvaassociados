import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Silva & Associados - Advocacia e Consultoria Jurídica",
    template: "%s | Silva & Associados"
  },
  description: "Escritório de advocacia especializado em Direito Civil e Empresarial. Atuação ética, consultiva e contenciosa com compromisso com excelência e resultados.",
  keywords: [
    "advocacia", 
    "direito civil", 
    "direito empresarial", 
    "consultoria jurídica", 
    "advogado", 
    "São Paulo", 
    "OAB", 
    "LGPD",
    "direito trabalhista",
    "direito imobiliário",
    "direito tributário",
    "direito de família"
  ],
  authors: [{ name: "Silva & Associados" }],
  creator: "Silva & Associados",
  publisher: "Silva & Associados",
  metadataBase: new URL('https://silva-associados.adv.br'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: "Silva & Associados - Advocacia e Consultoria Jurídica",
    description: "Escritório de advocacia especializado em Direito Civil e Empresarial. Atuação ética com compromisso com excelência.",
    url: 'https://silva-associados.adv.br',
    siteName: 'Silva & Associados',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Silva & Associados - Advocacia e Consultoria Jurídica',
    description: 'Escritório de advocacia especializado em Direito Civil e Empresarial.',
    creator: '@silvaassociados',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'seu-google-verification-code',
    yandex: 'seu-yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
