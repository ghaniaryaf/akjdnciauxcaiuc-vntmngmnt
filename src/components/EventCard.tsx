// components/EventCard.tsx
import { Event } from "@/types/event";
import Link from "next/link";

type Props = {
  event: Event;
};

export default function EventCard({ event }: Props) {
  return (
    <Link href={`/events/${event.id}`}>
      <div className="border rounded-lg shadow-md p-4 hover:shadow-lg hover:border-blue-500 transition duration-200 cursor-pointer bg-white">
        <h2 className="text-xl font-semibold text-blue-700">{event.title}</h2>
        <p className="text-sm text-gray-500 mb-1">
          {new Date(event.startDate).toLocaleDateString()} — {event.location}
        </p>
        <p className="text-gray-700">{event.description}</p>
        {event.imageUrl && (
          <img
            src={event.imageUrl}
            alt={event.title}
            className="mt-3 rounded-md w-full h-48 object-cover"
          />
        )}
        <div className="mt-2 text-sm text-gray-600">
          <span>Available Seats: {event.availableSeats - event.bookedSeats}</span>
          <br />
          <span>Price: Rp {event.basePrice.toLocaleString()}</span>
        </div>
      </div>
    </Link>
  );
}