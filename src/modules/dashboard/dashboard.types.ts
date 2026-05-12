export type TransactionType = "income" | "expense";

export type FinanceCategory = {
  id: string;
  name: string;
  color: string;
  icon: string;
};

export type Transaction = {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  occurredAt: string;
  account: string;
};

export type MonthlySummary = {
  balance: number;
  income: number;
  expenses: number;
  savingsRate: number;
};
