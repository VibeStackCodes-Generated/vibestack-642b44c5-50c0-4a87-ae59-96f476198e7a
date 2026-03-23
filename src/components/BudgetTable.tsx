import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pencil, Home, ShoppingCart, Car, Zap, UtensilsCrossed, Tv, Heart, PiggyBank } from "lucide-react";
import { CategoryData } from "@/data/budgetData";

const iconMap: Record<string, any> = {
  Home,
  ShoppingCart,
  Car,
  Zap,
  UtensilsCrossed,
  Tv,
  Heart,
  PiggyBank,
};

interface BudgetTableProps {
  categories: CategoryData[];
  onEdit: (category: CategoryData) => void;
}

export function BudgetTable({ categories, onEdit }: BudgetTableProps) {
  return (
    <Card className="border-0 shadow-sm overflow-hidden">
      <div className="p-6 pb-3">
        <h3 className="text-lg font-semibold">Budget Breakdown</h3>
        <p className="text-sm text-muted-foreground">Track spending against your budget for each category</p>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-6">Category</TableHead>
              <TableHead className="text-right">Budgeted</TableHead>
              <TableHead className="text-right">Spent</TableHead>
              <TableHead className="text-right">Remaining</TableHead>
              <TableHead className="w-[180px]">Progress</TableHead>
              <TableHead className="text-right pr-6">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((cat) => {
              const remaining = cat.budgeted - cat.spent;
              const percent = cat.budgeted > 0 ? (cat.spent / cat.budgeted) * 100 : 0;
              const isOver = percent > 100;
              const IconComponent = iconMap[cat.icon] || Home;

              return (
                <TableRow key={cat.id} className="group">
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: cat.color + "18" }}
                      >
                        <IconComponent className="h-4 w-4" style={{ color: cat.color }} />
                      </div>
                      <span className="font-medium text-sm">{cat.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium text-sm">
                    ${cat.budgeted.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right text-sm">
                    ${cat.spent.toLocaleString()}
                  </TableCell>
                  <TableCell className={`text-right text-sm font-medium ${
                    remaining >= 0 ? "text-emerald-600" : "text-red-600"
                  }`}>
                    {remaining >= 0 ? "$" + remaining.toLocaleString() : "-$" + Math.abs(remaining).toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isOver ? "bg-red-500" : percent > 85 ? "bg-amber-500" : "bg-emerald-500"
                          }`}
                          style={{ width: `${Math.min(percent, 100)}%` }}
                        />
                      </div>
                      <span className={`text-xs font-medium w-10 text-right ${
                        isOver ? "text-red-600" : "text-muted-foreground"
                      }`}>
                        {Math.round(percent)}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(cat)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 p-0"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
