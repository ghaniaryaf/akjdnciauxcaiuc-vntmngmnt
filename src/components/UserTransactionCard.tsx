// components/UserTransactionCard.tsx
import { Transaction } from "@/types/transaction";
import dayjs from "dayjs";

export default function UserTransactionCard({ transaction }: { transaction: Transaction }) {
  return (
    <div className="border rounded-md p-4 shadow-sm">
      <h3 className="text-lg font-semibold text-blue-700">{transaction.event.title}</h3>
      <p className="text-sm text-gray-600">Invoice: {transaction.invoiceNumber}</p>
      <p className="text-sm text-gray-600">Status: {transaction.status}</p>
      <p className="text-sm text-gray-600">Amount: Rp {transaction.finalAmount.toLocaleString()}</p>
      <p className="text-sm text-gray-600">Date: {dayjs(transaction.createdAt).format("DD MMM YYYY HH:mm")}</p>
      <ul className="mt-2 text-sm text-gray-700">
        {transaction.items.map((item, idx) => (
          <li key={idx}>
            {item.quantity} × Rp {item.pricePerTicket.toLocaleString()} = Rp {item.subtotal.toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}