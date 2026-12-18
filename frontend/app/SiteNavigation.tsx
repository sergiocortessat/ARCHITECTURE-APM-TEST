"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteNavigation() {
  const pathname = usePathname();
  const roomsActive = pathname === "/" || pathname.startsWith("/rooms/");

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" href="/" aria-label="Reservas de salas, inicio">
          Reservas de salas
        </Link>
        <nav className="primary-nav" aria-label="Navegación principal">
          <Link href="/" aria-current={roomsActive ? "page" : undefined}>
            Salas
          </Link>
          <Link
            href="/bookings"
            aria-current={pathname === "/bookings" ? "page" : undefined}
          >
            Reservar
          </Link>
        </nav>
      </div>
    </header>
  );
}
