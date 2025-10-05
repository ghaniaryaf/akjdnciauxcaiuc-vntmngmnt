// components/EventList.tsx
import EventCard from "@/components/EventCard";
import { Event } from "@/types/event";

export default function EventList({ events }: { events: Event[] }) {
  return (
    <div className="grid gap-4">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}