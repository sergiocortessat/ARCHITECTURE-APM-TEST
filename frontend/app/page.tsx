import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { createRoom } from "./actions";

export const dynamic = "force-dynamic";

type Room = {
  id: string;
  name: string;
  capacity: number;
  description: string | null;
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  let rooms: Room[] = [];
  let loadError = "";
  try {
    const res = await apiFetch<Room[]>("/rooms");
    rooms = res.ok ? res.data : [];
    if (!res.ok) loadError = "No se pudieron cargar las salas";
  } catch {
    loadError = "El servidor no responde";
  }

  return (
    <main className="app-main">
      <div className="page-intro">
        <h1>Encuentra una sala</h1>
        <p>Consulta los espacios registrados o añade una sala para tu equipo.</p>
      </div>

      <div className="home-layout">
        <section aria-labelledby="rooms-heading">
          <div className="section-heading">
            <h2 id="rooms-heading">Salas registradas</h2>
            {!loadError && <p>{rooms.length} {rooms.length === 1 ? "sala" : "salas"}</p>}
          </div>

          {loadError ? (
            <div className="form-stack">
              <p className="feedback feedback-error" role="alert">{loadError}. Comprueba que el servidor esté en marcha.</p>
              <a className="button button-secondary" href="/">Volver a cargar</a>
            </div>
          ) : rooms.length === 0 ? (
            <div className="empty-state">
              <p>Aún no hay salas registradas. Añade la primera desde el formulario.</p>
            </div>
          ) : (
            <ul className="room-grid">
              {rooms.map((room) => (
                <li className="room-card" key={room.id}>
                  <h3>
                    <Link href={`/rooms/${room.id}`}>{room.name}</Link>
                  </h3>
                  <span className="room-capacity">Capacidad: {room.capacity} personas</span>
                  {room.description && <p className="room-description">{room.description}</p>}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="room-form-panel" aria-labelledby="create-room-heading">
          <h2 id="create-room-heading">Añadir una sala</h2>
          <p>Registra un espacio para que otras personas puedan reservarlo.</p>
          {error && <p className="feedback feedback-error" role="alert">{error}</p>}
          <form action={createRoom} className="form-stack">
            <div className="field">
              <label htmlFor="room-name">Nombre</label>
              <input id="room-name" name="name" autoComplete="off" required />
            </div>
            <div className="field">
              <label htmlFor="room-capacity">Capacidad</label>
              <input id="room-capacity" name="capacity" type="number" min={1} required />
            </div>
            <div className="field">
              <label htmlFor="room-description">Descripción (opcional)</label>
              <textarea id="room-description" name="description" maxLength={500} />
              <p className="field-hint">Hasta 500 caracteres.</p>
            </div>
            <button className="button button-primary" type="submit">Crear sala</button>
          </form>
        </section>
      </div>
    </main>
  );
}
