import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Card } from "@/components/ui/card";
import { CategoryData } from "@/data/budgetData";

interface DonutChartProps {
  categories: CategoryData[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white rounded-lg shadow-lg border border-border px-3 py-2">
        <p className="text-sm font-semibold">{data.name}</p>
        <p className="text-sm text-muted-foreground">
          ${data.budgeted.toLocaleString()} budgeted
        </p>
      </div>
    );
  }
  return null;
};

export function DonutChart({ categories }: DonutChartProps) {
  const totalBudget = categories.reduce((sum, c) => sum + c.budgeted, 0);

  return (
    <Card className="p-6 border-0 shadow-sm">
      <h3 className="text-lg font-semibold mb-1">Budget Allocation</h3>
      <p className="text-sm text-muted-foreground mb-4">How your monthly budget is distributed</p>
      <div className="relative">
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={categories}
              cx="50%"
              cy="50%"
              innerRadius={75}
              outerRadius={120}
              paddingAngle={2}
              dataKey="budgeted"
              stroke="none"
            >
              {categories.map((entry) => (
                <Cell key={entry.id} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="text-2xl font-bold">${totalBudget.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Total Budget</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4">
        {categories.map((cat) => (
          <div key={cat.id} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: cat.color }}
            />
            <span className="text-xs text-muted-foreground truncate">{cat.name}</span>
            <span className="text-xs font-medium ml-auto">${cat.budgeted.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
