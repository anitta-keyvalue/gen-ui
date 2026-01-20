"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus, Plus, CheckCircle2, Loader2 } from "lucide-react";

interface TradingWidgetProps {
  symbol: string;
  companyName: string;
  currentPrice: number;
  priceChange: number;
  priceChangePercent: number;
  marketStatus: "open" | "closed" | "pre-market" | "after-hours";
  suggestedQuantity?: number;
}

export function TradingWidget({
  symbol,
  companyName,
  currentPrice,
  priceChange,
  priceChangePercent,
  marketStatus,
  suggestedQuantity = 1,
}: TradingWidgetProps) {
  const [quantity, setQuantity] = useState(suggestedQuantity);
  const [orderType, setOrderType] = useState<"buy" | "sell">("buy");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const isPositive = priceChange >= 0;
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;
  const totalCost = quantity * currentPrice;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsConfirmed(true);
  };

  const marketStatusColors = {
    open: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    closed: "bg-slate-500/20 text-slate-400 border-slate-500/30",
    "pre-market": "bg-amber-500/20 text-amber-400 border-amber-500/30",
    "after-hours": "bg-purple-500/20 text-purple-400 border-purple-500/30",
  };

  if (isConfirmed) {
    return (
      <Card className="bg-gradient-to-br from-emerald-900/50 via-slate-900 to-slate-900 border-emerald-500/30 shadow-2xl">
        <CardContent className="p-8 text-center space-y-4">
          <div className="w-16 h-16 mx-auto bg-emerald-500/20 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white">Order Confirmed!</h3>
            <p className="text-slate-400 mt-1">
              {orderType === "buy" ? "Bought" : "Sold"} {quantity} shares of {symbol}
            </p>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
            <p className="text-2xl font-bold text-white">
              ${totalCost.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
            <p className="text-slate-500 text-sm">Total {orderType === "buy" ? "Cost" : "Value"}</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-slate-700/50 shadow-2xl overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-500/5 via-transparent to-transparent" />

      <CardHeader className="relative pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-2xl font-bold text-white">{symbol}</CardTitle>
            <p className="text-slate-400 text-sm">{companyName}</p>
          </div>
          <Badge variant="outline" className={marketStatusColors[marketStatus]}>
            {marketStatus.charAt(0).toUpperCase() + marketStatus.slice(1).replace("-", " ")}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="relative space-y-5">
        {/* Price Display */}
        <div className="flex items-end gap-3">
          <span className="text-4xl font-bold text-white">
            ${currentPrice.toFixed(2)}
          </span>
          <div className={`flex items-center gap-1 pb-1 ${isPositive ? "text-emerald-400" : "text-rose-400"}`}>
            <TrendIcon className="w-4 h-4" />
            <span className="text-sm font-medium">
              {isPositive ? "+" : ""}${priceChange.toFixed(2)} ({isPositive ? "+" : ""}{priceChangePercent.toFixed(2)}%)
            </span>
          </div>
        </div>

        {/* Order Type Toggle */}
        <div className="flex gap-2">
          <Button
            variant={orderType === "buy" ? "default" : "outline"}
            className={`flex-1 ${orderType === "buy" ? "bg-emerald-600 hover:bg-emerald-700" : "border-slate-600 text-slate-400"}`}
            onClick={() => setOrderType("buy")}
          >
            Buy
          </Button>
          <Button
            variant={orderType === "sell" ? "default" : "outline"}
            className={`flex-1 ${orderType === "sell" ? "bg-rose-600 hover:bg-rose-700" : "border-slate-600 text-slate-400"}`}
            onClick={() => setOrderType("sell")}
          >
            Sell
          </Button>
        </div>

        {/* Quantity Selector */}
        <div className="space-y-2">
          <label className="text-slate-400 text-xs font-medium uppercase tracking-wide">
            Quantity
          </label>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              className="border-slate-600 text-slate-400 hover:text-white"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <Input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="text-center text-lg font-semibold bg-slate-800/50 border-slate-600 text-white"
            />
            <Button
              variant="outline"
              size="icon"
              className="border-slate-600 text-slate-400 hover:text-white"
              onClick={() => setQuantity(quantity + 1)}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Estimated Cost */}
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
          <div className="flex justify-between items-center">
            <span className="text-slate-400">Estimated {orderType === "buy" ? "Cost" : "Value"}</span>
            <span className="text-2xl font-bold text-white">
              ${totalCost.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          className={`w-full py-6 text-lg font-semibold ${
            orderType === "buy"
              ? "bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600"
              : "bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-700 hover:to-rose-600"
          }`}
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            `Confirm ${orderType === "buy" ? "Buy" : "Sell"}`
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
