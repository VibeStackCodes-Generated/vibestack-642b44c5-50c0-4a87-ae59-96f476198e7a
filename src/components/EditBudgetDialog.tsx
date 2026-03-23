import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CategoryData } from "@/data/budgetData";

interface EditBudgetDialogProps {
  category: CategoryData | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (categoryId: string, newBudget: number) => void;
}

export function EditBudgetDialog({ category, open, onOpenChange, onSave }: EditBudgetDialogProps) {
  const [amount, setAmount] = useState("");

  useEffect(() => {
    if (category) {
      setAmount(category.budgeted.toString());
    }
  }, [category]);

  const handleSave = () => {
    if (category && amount) {
      const parsed = parseFloat(amount);
      if (!isNaN(parsed) && parsed >= 0) {
        onSave(category.id, parsed);
        onOpenChange(false);
      }
    }
  };

  if (!category) return null;

  const remaining = parseFloat(amount || "0") - category.spent;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Budget</DialogTitle>
          <DialogDescription>
            Adjust the budget for {category.name}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: category.color }} />
            <div>
              <p className="font-medium text-sm">{category.name}</p>
              <p className="text-xs text-muted-foreground">
                Currently spent: ${category.spent.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="budget-amount">Budget Amount</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                id="budget-amount"
                type="number"
                min="0"
                step="10"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-7"
                onKeyDown={(e) => e.key === "Enter" && handleSave()}
              />
            </div>
          </div>
          <div className={`text-sm p-3 rounded-lg ${
            remaining >= 0 ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
          }`}>
            {remaining >= 0
              ? `$${remaining.toLocaleString()} will remain after spending`
              : `$${Math.abs(remaining).toLocaleString()} over budget`}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700">
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
