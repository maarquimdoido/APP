import { categories, monthlySummary, transactions } from "@/constants/mock-finance";

export const dashboardService = {
  async getOverview() {
    const categorySpend = categories
      .map((category) => {
        const total = transactions
          .filter((transaction) => transaction.categoryId === category.id && transaction.type === "expense")
          .reduce((sum, transaction) => sum + transaction.amount, 0);

        return { ...category, total };
      })
      .filter((category) => category.total > 0)
      .sort((a, b) => b.total - a.total);

    const cashflow = [
      { label: "Jan", value: 3400 },
      { label: "Fev", value: 2980 },
      { label: "Mar", value: 4120 },
      { label: "Abr", value: 3880 },
      { label: "Mai", value: monthlySummary.balance },
    ];

    return {
      summary: monthlySummary,
      transactions,
      categorySpend,
      cashflow,
    };
  },
};
