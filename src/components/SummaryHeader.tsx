import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, DollarSign, Wallet, PiggyBank } from "lucide-react";
import { CategoryData } from "@/data/budgetData";

interface SummaryHeaderProps {
  categories: CategoryData[];
  prevCategories?: CategoryData[];
}

export function SummaryHeader({ categories, prevCategories }: SummaryHeaderProps) {
  const totalBudget = categories.reduce((sum, c) => sum + c.budgeted, 0);
  const totalSpent = categories.reduce((sum, c) => sum + c.spent, 0);
  const remaining = totalBudget - totalSpent;

  const prevTotalSpent = prevCategories
    ? prevCategories.reduce((sum, c) => sum + c.spent, 0)
    : null;

  const spentTrend = prevTotalSpent !== null ? totalSpent - prevTotalSpent : 0;
  const spentTrendPercent = prevTotalSpent ? ((spentTrend / prevTotalSpent) * 100).toFixed(1) : "0";

  const cards = [
    {
      title: "Total Budget",
      value: totalBudget,
      icon: Wallet,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      trend: null,
    },
    {
      title: "Total Spent",
      value: totalSpent,
      icon: DollarSign,
      color: totalSpent > totalBudget ? "text-red-600" : "text-blue-600",
      bgColor: totalSpent > totalBudget ? "bg-red-50" : "bg-blue-50",
      trend: spentTrend,
      trendPercent: spentTrendPercent,
    },
    {
      title: "Remaining",
      value: remaining,
      icon: PiggyBank,
      color: remaining >= 0 ? "text-emerald-600" : "text-red-600",
      bgColor: remaining >= 0 ? "bg-emerald-50" : "bg-red-50",
      trend: null,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => (
        <Card key={card.title} className="p-5 border-0 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">{card.title}</p>
              <p className="text-2xl font-bold tracking-tight">
                {card.value < 0 ? "-" : ""}${Math.abs(card.value).toLocaleString()}
              </p>
              {card.trend !== null && card.trend !== 0 && (
                <div className={`flex items-center gap-1 text-xs font-medium ${
                  card.trend > 0 ? "text-red-500" : "text-emerald-500"
                }`}>
                  {card.trend > 0 ? (
                    <TrendingUp className="h-3.5 w-3.5" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {card.trend > 0 ? "+" : ""}{card.trendPercent}% vs last month
                  </span>
                </div>
              )}
            </div>
            <div className={`p-2.5 rounded-xl ${card.bgColor}`}>
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
