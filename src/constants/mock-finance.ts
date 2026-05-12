import { FinanceCategory, MonthlySummary, Transaction } from "@/modules/dashboard/dashboard.types";

export const categories: FinanceCategory[] = [
  { id: "salary", name: "Salario", color: "#22C55E", icon: "Wallet" },
  { id: "food", name: "Alimentacao", color: "#F59E0B", icon: "UtensilsCrossed" },
  { id: "transport", name: "Mobilidade", color: "#38BDF8", icon: "Car" },
  { id: "investments", name: "Investimentos", color: "#A78BFA", icon: "TrendingUp" },
  { id: "housing", name: "Casa", color: "#F43F5E", icon: "Home" },
];

export const monthlySummary: MonthlySummary = {
  balance: 18420.44,
  income: 6350,
  expenses: 2480.85,
  savingsRate: 60.9,
};

export const transactions: Transaction[] = [
  {
    id: "1",
    title: "Salario Maio",
    amount: 4200,
    type: "income",
    categoryId: "salary",
    occurredAt: "2026-05-05T08:30:00.000Z",
    account: "Conta Principal",
  },
  {
    id: "2",
    title: "Supermercado El Corte",
    amount: 96.2,
    type: "expense",
    categoryId: "food",
    occurredAt: "2026-05-09T19:10:00.000Z",
    account: "Cartao Black",
  },
  {
    id: "3",
    title: "ETF Core World",
    amount: 450,
    type: "expense",
    categoryId: "investments",
    occurredAt: "2026-05-08T10:00:00.000Z",
    account: "Corretora",
  },
  {
    id: "4",
    title: "Bolt Airport",
    amount: 18.4,
    type: "expense",
    categoryId: "transport",
    occurredAt: "2026-05-07T07:10:00.000Z",
    account: "Conta Principal",
  },
  {
    id: "5",
    title: "Renda Extra Freelance",
    amount: 2150,
    type: "income",
    categoryId: "salary",
    occurredAt: "2026-05-03T15:45:00.000Z",
    account: "Conta Principal",
  },
  {
    id: "6",
    title: "Prestacao Casa",
    amount: 1420.25,
    type: "expense",
    categoryId: "housing",
    occurredAt: "2026-05-02T08:00:00.000Z",
    account: "Conta Principal",
  },
];
