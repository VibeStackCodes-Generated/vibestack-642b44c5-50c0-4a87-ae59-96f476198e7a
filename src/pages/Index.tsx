import { useState, useCallback } from "react";
import { SummaryHeader } from "@/components/SummaryHeader";
import { DonutChart } from "@/components/DonutChart";
import { BudgetTable } from "@/components/BudgetTable";
import { EditBudgetDialog } from "@/components/EditBudgetDialog";
import { MonthSelector } from "@/components/MonthSelector";
import { defaultMonthsData, CategoryData, MonthData } from "@/data/budgetData";
import { toast } from "sonner";

export default function Index() {
  const [monthsData, setMonthsData] = useState<MonthData[]>(defaultMonthsData);
  const [selectedMonth, setSelectedMonth] = useState(defaultMonthsData[2].month);
  const [editCategory, setEditCategory] = useState<CategoryData | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const currentMonthIndex = monthsData.findIndex((m) => m.month === selectedMonth);
  const currentData = monthsData[currentMonthIndex];
  const prevData = currentMonthIndex > 0 ? monthsData[currentMonthIndex - 1] : undefined;

  const handleEdit = useCallback((category: CategoryData) => {
    setEditCategory(category);
    setDialogOpen(true);
  }, []);

  const handleSave = useCallback(
    (categoryId: string, newBudget: number) => {
      setMonthsData((prev) =>
        prev.map((month) => {
          if (month.month !== selectedMonth) return month;
          return {
            ...month,
            categories: month.categories.map((cat) =>
              cat.id === categoryId ? { ...cat, budgeted: newBudget } : cat
            ),
          };
        })
      );
      toast.success("Budget updated", {
        description: `Budget has been updated successfully.`,
      });
    },
    [selectedMonth]
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/50 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">BudgetWise</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Monthly Budget Planner</p>
            </div>
          </div>
          <MonthSelector
            months={monthsData}
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
          />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <SummaryHeader
          categories={currentData.categories}
          prevCategories={prevData?.categories}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <DonutChart categories={currentData.categories} />
          </div>
          <div className="lg:col-span-2">
            <BudgetTable categories={currentData.categories} onEdit={handleEdit} />
          </div>
        </div>
      </main>

      <EditBudgetDialog
        category={editCategory}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSave={handleSave}
      />
    </div>
  );
}
