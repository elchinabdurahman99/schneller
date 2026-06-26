import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SchnellerKlempner — Professionelle Klempnerarbeiten 24/7",
  description:
    "Professionelle Klempner- und Sanitärdienstleistungen in Hamburg. Rohrverstopfung, Heizungsinstallation, Hochdruckreinigung. 24/7 Notdienst.",
  keywords: "Klempner, Hamburg, Rohrverstopfung, Notdienst, Sanitär, Heizung",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
