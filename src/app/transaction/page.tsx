import TransactionForm from "@/components/TransactionForm";
import TransactionGuard from "@/components/TransactionGuard";
import { getTicketById } from "@/api/events";
import { redirect } from "next/navigation";

type Props = {
  searchParams: { ticketId?: string };
};

export default async function TransactionPage({ searchParams }: Props) {
  const ticketId = searchParams.ticketId;
  if (!ticketId) redirect("/events");

  const ticket = await getTicketById(ticketId);
  const available = ticket.quantity - ticket.soldQuantity;

  return (
    <TransactionGuard>
      <main className="p-6 max-w-md mx-auto space-y-6">
        <h1 className="text-2xl font-bold">Confirm Your Ticket</h1>
        <section className="border rounded-md p-4 shadow-sm">
          <h2 className="text-lg font-semibold text-blue-700">{ticket.name}</h2>
          <p className="text-sm text-gray-600">{ticket.description}</p>
          <p className="text-sm text-gray-700 mt-2">
            <strong>Price:</strong> Rp {ticket.price.toLocaleString()}
          </p>
          <p className="text-sm text-gray-700">
            <strong>Available:</strong> {available} / {ticket.quantity}
          </p>
        </section>
        <TransactionForm ticketId={ticketId} onSuccess={() => redirect("/checkout")} />
      </main>
    </TransactionGuard>
  );
}