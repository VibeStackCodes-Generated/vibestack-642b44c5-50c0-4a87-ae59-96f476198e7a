export interface CategoryData {
  id: string;
  name: string;
  icon: string;
  color: string;
  budgeted: number;
  spent: number;
}

export interface MonthData {
  month: string;
  label: string;
  totalBudget: number;
  categories: CategoryData[];
}

export const defaultMonthsData: MonthData[] = [
  {
    month: "2024-01",
    label: "January 2024",
    totalBudget: 5200,
    categories: [
      { id: "housing", name: "Housing & Rent", icon: "Home", color: "#10b981", budgeted: 1650, spent: 1650 },
      { id: "groceries", name: "Groceries", icon: "ShoppingCart", color: "#3b82f6", budgeted: 600, spent: 542 },
      { id: "transport", name: "Transportation", icon: "Car", color: "#8b5cf6", budgeted: 400, spent: 467 },
      { id: "utilities", name: "Utilities", icon: "Zap", color: "#f59e0b", budgeted: 350, spent: 312 },
      { id: "dining", name: "Dining Out", icon: "UtensilsCrossed", color: "#ec4899", budgeted: 300, spent: 385 },
      { id: "entertainment", name: "Entertainment", icon: "Tv", color: "#06b6d4", budgeted: 250, spent: 198 },
      { id: "health", name: "Health & Fitness", icon: "Heart", color: "#f97316", budgeted: 200, spent: 175 },
      { id: "savings", name: "Savings", icon: "PiggyBank", color: "#6366f1", budgeted: 1450, spent: 1450 },
    ],
  },
  {
    month: "2024-02",
    label: "February 2024",
    totalBudget: 5200,
    categories: [
      { id: "housing", name: "Housing & Rent", icon: "Home", color: "#10b981", budgeted: 1650, spent: 1650 },
      { id: "groceries", name: "Groceries", icon: "ShoppingCart", color: "#3b82f6", budgeted: 600, spent: 618 },
      { id: "transport", name: "Transportation", icon: "Car", color: "#8b5cf6", budgeted: 400, spent: 355 },
      { id: "utilities", name: "Utilities", icon: "Zap", color: "#f59e0b", budgeted: 350, spent: 389 },
      { id: "dining", name: "Dining Out", icon: "UtensilsCrossed", color: "#ec4899", budgeted: 300, spent: 274 },
      { id: "entertainment", name: "Entertainment", icon: "Tv", color: "#06b6d4", budgeted: 250, spent: 310 },
      { id: "health", name: "Health & Fitness", icon: "Heart", color: "#f97316", budgeted: 200, spent: 200 },
      { id: "savings", name: "Savings", icon: "PiggyBank", color: "#6366f1", budgeted: 1450, spent: 1200 },
    ],
  },
  {
    month: "2024-03",
    label: "March 2024",
    totalBudget: 5400,
    categories: [
      { id: "housing", name: "Housing & Rent", icon: "Home", color: "#10b981", budgeted: 1650, spent: 1650 },
      { id: "groceries", name: "Groceries", icon: "ShoppingCart", color: "#3b82f6", budgeted: 650, spent: 589 },
      { id: "transport", name: "Transportation", icon: "Car", color: "#8b5cf6", budgeted: 400, spent: 412 },
      { id: "utilities", name: "Utilities", icon: "Zap", color: "#f59e0b", budgeted: 350, spent: 328 },
      { id: "dining", name: "Dining Out", icon: "UtensilsCrossed", color: "#ec4899", budgeted: 350, spent: 295 },
      { id: "entertainment", name: "Entertainment", icon: "Tv", color: "#06b6d4", budgeted: 250, spent: 220 },
      { id: "health", name: "Health & Fitness", icon: "Heart", color: "#f97316", budgeted: 250, spent: 185 },
      { id: "savings", name: "Savings", icon: "PiggyBank", color: "#6366f1", budgeted: 1500, spent: 1500 },
    ],
  },
];
