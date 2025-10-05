// components/TicketTypeCard.tsx
"use client"
import { EventTicketType } from "@/types/event";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

type Props = {
  ticket: EventTicketType;
};

export default function TicketTypeCard({ ticket }: Props) {
  const available = ticket.quantity - ticket.soldQuantity;
  const { isLoggedIn } = useAuth();
  const router = useRouter();

function handleSelectTicket() {
  if (!isLoggedIn) {
    router.push(`/auth/login?redirect=/transaction?ticketId=${ticket.id}`);
    return;
  }

  router.push(`/transaction?ticketId=${ticket.id}`);
}

  return (
    <div className="border rounded-md p-4 shadow-sm hover:shadow-md transition">
      <h3 className="text-lg font-semibold text-blue-700">{ticket.name}</h3>
      <p className="text-sm text-gray-600">{ticket.description}</p>
      <div className="mt-2 text-sm text-gray-700">
        <p><strong>Price:</strong> Rp {ticket.price.toLocaleString()}</p>
        <p><strong>Available:</strong> {available} / {ticket.quantity}</p>
      </div>

      <button
        onClick={handleSelectTicket}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Select Ticket
      </button>
    </div>
  );
}