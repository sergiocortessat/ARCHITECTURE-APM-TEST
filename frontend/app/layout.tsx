import type { Metadata } from "next";
import SiteNavigation from "./SiteNavigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reservas de salas",
  description: "Reserva salas de reuniones",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <SiteNavigation />
        {children}
      </body>
    </html>
  );
}
