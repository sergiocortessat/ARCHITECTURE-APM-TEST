"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { API_URL } from "@/lib/api";

type Room = {
  id: string;
  name: string;
  capacity: number;
};

type Booking = {
  id: string;
  roomId: string;
  start: string;
  end: string;
  email: string;
};

export default function BookingsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [roomId, setRoomId] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [roomsError, setRoomsError] = useState("");
  const [roomsLoading, setRoomsLoading] = useState(true);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/rooms`)
      .then((res) => {
        if (!res.ok) throw new Error("No se pudieron cargar las salas");
        return res.json();
      })
      .then((data: Room[]) => {
        if (!Array.isArray(data)) throw new Error("La respuesta de salas no es válida");
        setRooms(data);
        if (data.length > 0) setRoomId(data[0].id);
      })
      .catch(() => setRoomsError("No se pudieron cargar las salas. Comprueba que el servidor esté en marcha."))
      .finally(() => setRoomsLoading(false));
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBooking(null);

    if (!roomId) {
      setError("Selecciona una sala");
      return;
    }

    if (!start || !end || new Date(end) <= new Date(start)) {
      setError("La fecha de fin debe ser posterior a la de inicio");
      return;
    }

    setSending(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomId, start, end, email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message ?? "No se pudo crear la reserva");
      } else {
        setBooking(data);
      }
    } catch {
      setError("No se pudo conectar con el servidor");
    } finally {
      setSending(false);
    }
  }

  const roomName = rooms.find((r) => r.id === booking?.roomId)?.name;

  return (
    <main className="app-main booking-page">
      <div className="page-intro">
        <h1>Reservar una sala</h1>
        <p>Elige un espacio y un horario para enviar tu solicitud.</p>
      </div>

      {roomsLoading && <p className="booking-status" role="status">Cargando salas...</p>}
      {roomsError && (
        <div className="form-stack booking-feedback">
          <p className="feedback feedback-error" role="alert">{roomsError}</p>
          <a className="button button-secondary" href="/bookings">Volver a cargar</a>
        </div>
      )}
      {!roomsLoading && !roomsError && rooms.length === 0 && (
        <div className="empty-state booking-feedback">
          <p>No hay salas registradas para reservar.</p>
          <Link className="inline-link" href="/">Añadir una sala</Link>
        </div>
      )}

      <form className="booking-form" onSubmit={handleSubmit}>
        <fieldset disabled={sending || roomsLoading || rooms.length === 0}>
          <div className="field">
            <label htmlFor="booking-room">Sala</label>
            <select id="booking-room" value={roomId} onChange={(e) => setRoomId(e.target.value)} required>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name} ({room.capacity})
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="booking-start">Inicio</label>
            <input id="booking-start" type="datetime-local" value={start} onChange={(e) => setStart(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="booking-end">Fin</label>
            <input id="booking-end" type="datetime-local" value={end} onChange={(e) => setEnd(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="booking-email">Email</label>
            <input id="booking-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <button className="button button-primary" type="submit" disabled={sending || roomsLoading || rooms.length === 0}>
            {sending ? "Reservando..." : "Reservar"}
          </button>
        </fieldset>
      </form>

      {error && <p className="feedback feedback-error booking-feedback" role="alert">{error}</p>}
      {booking && (
        <p className="feedback feedback-success booking-feedback" role="status">
          Reserva confirmada en {roomName ?? "la sala"} para {booking.email}.
        </p>
      )}
    </main>
  );
}
