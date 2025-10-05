// components/TransactionForm.tsx
"use client";

import { useForm } from "react-hook-form";
import { createTransaction } from "@/api/transactions";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Props = {
  ticketId: string;
  onSuccess: () => void;
};

export default function TransactionForm({ ticketId, onSuccess }: Props) {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const [error, setError] = useState<string | null>(null);
  

  const onSubmit = async () => {
    try {
      await createTransaction({ ticketId, quantity: 1 });
      onSuccess();
    } catch (err: any) {
      setError(err.response?.data?.message || "Transaction failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        {isSubmitting ? "Processing..." : "Create Transaction"}
      </button>
    </form>
  );
}