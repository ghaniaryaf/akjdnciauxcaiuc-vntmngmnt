import { getEvents } from "@/api/events";
import EventCard from "@/components/EventCard";
import { Event } from "@/types/event";

export default async function EventsPage() {
  let events: Event[] = [];

  try {
    const res = await getEvents(); // AxiosResponse<{ data: Event[] }>
    events = res; // ✅ Unwrap the actual array
  } catch (error) {
    console.error("Failed to fetch events:", error);
    return (
      <main className="p-6">
        <h1 className="text-2xl font-bold mb-4">Upcoming Events</h1>
        <p className="text-red-500">Error loading events. Please try again later.</p>
      </main>
    );
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Upcoming Events</h1>
      {events.length === 0 ? (
        <p>No events available.</p>
      ) : (
        <div className="grid gap-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </main>
  );
}