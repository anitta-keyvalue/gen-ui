"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Wallet, CreditCard, PiggyBank } from "lucide-react";

interface SpendingCategory {
  name: string;
  amount: number;
  percentage: number;
  color: string;
}

interface BalanceCardProps {
  totalBalance: number;
  monthlySpending: number;
  trend: string;
  trendDirection: "up" | "down";
  categories: SpendingCategory[];
}

export function BalanceCard({
  totalBalance,
  monthlySpending,
  trend,
  trendDirection,
  categories,
}: BalanceCardProps) {
  const TrendIcon = trendDirection === "up" ? TrendingUp : TrendingDown;
  const trendColor = trendDirection === "up" ? "text-emerald-400" : "text-rose-400";

  return (
    <Card className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-slate-700/50 shadow-2xl overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
      
      <CardHeader className="relative pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-slate-400 text-sm font-medium tracking-wide uppercase">
            Monthly Summary
          </CardTitle>
          <Badge variant="outline" className="border-amber-500/30 text-amber-400 bg-amber-500/10">
            <TrendIcon className="w-3 h-3 mr-1" />
            {trend}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="relative space-y-6">
        {/* Balance Display */}
        <div className="space-y-1">
          <p className="text-4xl font-bold text-white tracking-tight">
            ${totalBalance.toLocaleString("en-US", { minimumFractionDigits: 2 })}
          </p>
          <p className="text-slate-500 text-sm">
            Total Balance
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/50">
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
              <CreditCard className="w-3.5 h-3.5" />
              <span>Spent this month</span>
            </div>
            <p className="text-lg font-semibold text-white">
              ${monthlySpending.toLocaleString()}
            </p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700/50">
            <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
              <PiggyBank className="w-3.5 h-3.5" />
              <span>Saved</span>
            </div>
            <p className={`text-lg font-semibold ${trendColor}`}>
              {trend}
            </p>
          </div>
        </div>

        {/* Spending Breakdown */}
        <div className="space-y-3">
          <h4 className="text-slate-400 text-xs font-medium uppercase tracking-wide">
            Spending Breakdown
          </h4>
          
          {/* Chart Bar */}
          <div className="h-3 bg-slate-800 rounded-full overflow-hidden flex">
            {categories.map((category, index) => (
              <div
                key={category.name}
                className="h-full transition-all duration-500 ease-out"
                style={{
                  width: `${category.percentage}%`,
                  backgroundColor: category.color,
                }}
              />
            ))}
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-2">
            {categories.map((category) => (
              <div key={category.name} className="flex items-center gap-2">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <span className="text-slate-400 text-xs">{category.name}</span>
                <span className="text-slate-500 text-xs ml-auto">
                  ${category.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
