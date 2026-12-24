export type Expense = {
  id: number;
  merchant: string;
  category: string;
  cents: number;
  claimed: boolean;
};
export const usd = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
