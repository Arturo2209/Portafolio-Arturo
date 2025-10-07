import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Arturo Bullón - Backend Developer | Portfolio",
  description: "Portafolio de Arturo Bullón, estudiante de Diseño y Desarrollo de Software especializado en desarrollo backend con PHP, Laravel, Django y React. Creando soluciones escalables y centradas en el usuario.",
  keywords: [
    "Arturo Bullón",
    "Backend Developer",
    "PHP",
    "Laravel",
    "Django",
    "React",
    "MySQL",
    "Portfolio",
    "Software Developer",
    "Tecsup",
    "Perú"
  ],
  authors: [{ name: "Arturo Bullón" }],
  creator: "Arturo Bullón",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://arturo-bullon.vercel.app",
    title: "Arturo Bullón - Backend Developer Portfolio",
    description: "Portafolio profesional de Arturo Bullón, desarrollador backend especializado en PHP, Laravel, Django y React.",
    siteName: "Arturo Bullón Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arturo Bullón - Backend Developer",
    description: "Desarrollador backend especializado en PHP, Laravel, Django y React. Estudiante en Tecsup.",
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
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
