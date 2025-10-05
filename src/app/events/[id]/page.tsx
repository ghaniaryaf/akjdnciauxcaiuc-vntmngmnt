// app/events/[id]/page.tsx
import { getEventById } from "@/api/events";
import { Event } from "@/types/event";
import { notFound } from "next/navigation";
import TicketTypeCard from "@/components/TicketTypeCard";

export default async function EventDetailPage({
  params,
}: {
  params: { id: string };
}) {
  let event: Event | null = null;

  try {
    event = await getEventById(params.id);
  } catch (error) {
    console.error("Failed to fetch event:", error);
    return notFound();
  }

  if (!event) return notFound();

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-700 mb-2">{event.title}</h1>
      <p className="text-gray-600 mb-4">
        {new Date(event.startDate).toLocaleString()} — {event.location}
      </p>
      {event.imageUrl && (
        <img
          src={event.imageUrl}
          alt={event.title}
          className="rounded-md w-full h-64 object-cover mb-4"
        />
      )}
      <p className="text-lg text-gray-800 mb-4">{event.description}</p>
      <div className="text-sm text-gray-700">
        <p>
          <strong>Address:</strong> {event.address}
        </p>
        <p>
          <strong>Category:</strong> {event.category}
        </p>
        <p>
          <strong>Available Seats:</strong>{" "}
          {event.availableSeats - event.bookedSeats}
        </p>
        <p>
          <strong>Base Price:</strong> Rp {event.basePrice.toLocaleString()}
        </p>
      </div>
      {/* Ticket Types Section */}
      <section className="mt-6">
        <h2 className="text-xl font-bold mb-2">Ticket Options</h2>
        <div className="grid gap-4">
          {event.ticketTypes.map((ticket) => (
            <TicketTypeCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      </section>
    </main>
  );
}
