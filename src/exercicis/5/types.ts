export type Concert = { name: string; price: number };

export type TicketState = {
  quantities: Record<string, number>;
  total: number;
  lastMessage: string;
};
