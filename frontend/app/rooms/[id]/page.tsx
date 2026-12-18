import Link from "next/link";
import { apiFetch } from "@/lib/api";

export const dynamic = "force-dynamic";

type Room = {
  id: string;
  name: string;
  capacity: number;
  description: string | null;
};

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let room: Room | null = null;
  let message = "";
  try {
    const res = await apiFetch<Room>("/rooms/" + encodeURIComponent(id));
    if (res.ok) room = res.data;
    else if (res.status === 404) message = "Sala no encontrada";
    else message = "No se pudo cargar la sala";
  } catch {
    message = "El servidor no responde";
  }

  return (
    <main className="app-main room-detail-page">
      <p className="back-link">
        <Link href="/">Volver a las salas</Link>
      </p>
      {room ? (
        <>
          <h1>{room.name}</h1>
          <p className="room-capacity">{room.capacity} personas</p>
          {room.description && <p className="room-detail-description">{room.description}</p>}
          <Link className="button button-primary" href="/bookings">Reservar una sala</Link>
        </>
      ) : (
        <div className="form-stack">
          <p className={message === "Sala no encontrada" ? "empty-state" : "feedback feedback-error"} role="alert">
            {message}
          </p>
          {message === "Sala no encontrada" ? (
            <Link className="button button-secondary" href="/">Ver salas</Link>
          ) : (
            <a className="button button-secondary" href={`/rooms/${encodeURIComponent(id)}`}>Volver a cargar</a>
          )}
        </div>
      )}
    </main>
  );
}
