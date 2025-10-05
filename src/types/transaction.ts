export type TransactionStatus =
  | 'WAITING_FOR_PAYMENT'
  | 'WAITING_FOR_CONFIRMATION'
  | 'DONE'
  | 'REJECTED'
  | 'EXPIRED'
  | 'CANCELED';

export interface Transaction {
  id: string;
  invoiceNumber: string;
  status: string;
  finalAmount: number;
  createdAt: string;
  items: TransactionItem[];
  event: {
    title: string;
    organizer: {
      fullName: string;
    };
  };
}


export interface TransactionItem {
  ticketTypeId: string;
  quantity: number;
  pricePerTicket: number;
  subtotal: number;
}


export interface TransactionPayment {
  id: string;
  transactionId: string;
  paymentProofUrl: string;
  paymentMethod?: string;
  accountNumber?: string;
  accountName?: string;
  paymentDate?: string;
  createdAt: string;
  updatedAt: string;
}