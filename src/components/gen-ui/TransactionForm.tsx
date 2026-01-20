"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Send, User, DollarSign, MessageSquare, CheckCircle2, Loader2, Sparkles } from "lucide-react";

interface TransactionFormProps {
  recipientName: string;
  recipientImage?: string;
  amount: number;
  currency?: string;
  note?: string;
}

export function TransactionForm({
  recipientName,
  recipientImage,
  amount: initialAmount,
  currency = "USD",
  note: initialNote = "",
}: TransactionFormProps) {
  const [amount, setAmount] = useState(initialAmount);
  const [note, setNote] = useState(initialNote);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsConfirmed(true);
  };

  if (isConfirmed) {
    return (
      <Card className="bg-gradient-to-br from-violet-900/50 via-slate-900 to-slate-900 border-violet-500/30 shadow-2xl">
        <CardContent className="p-8 text-center space-y-4">
          <div className="relative">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-violet-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-violet-500/30">
              {recipientName.charAt(0).toUpperCase()}
            </div>
            <div className="absolute -bottom-1 -right-1 left-0 right-0 mx-auto w-fit">
              <div className="bg-emerald-500 rounded-full p-1.5">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
          
          <div className="space-y-1">
            <h3 className="text-xl font-semibold text-white">Money Sent!</h3>
            <p className="text-slate-400">
              ${amount.toFixed(2)} sent to {recipientName}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-slate-500 text-sm">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Instant transfer completed</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-slate-700/50 shadow-2xl overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-500/10 via-transparent to-transparent" />

      <CardHeader className="relative pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-slate-400 text-sm font-medium tracking-wide uppercase">
            Send Money
          </CardTitle>
          <Badge variant="outline" className="border-violet-500/30 text-violet-400 bg-violet-500/10">
            <Send className="w-3 h-3 mr-1" />
            Quick Transfer
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="relative space-y-5">
        {/* Recipient Display */}
        <div className="flex items-center gap-4 bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
          <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-violet-500/20">
            {recipientName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <p className="text-white font-semibold text-lg">{recipientName}</p>
            <p className="text-slate-500 text-sm flex items-center gap-1">
              <User className="w-3 h-3" />
              Contact
            </p>
          </div>
        </div>

        {/* Amount Input */}
        <div className="space-y-2">
          <label className="text-slate-400 text-xs font-medium uppercase tracking-wide flex items-center gap-1">
            <DollarSign className="w-3 h-3" />
            Amount
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-slate-400">$</span>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              className="text-center text-3xl font-bold bg-slate-800/50 border-slate-600 text-white h-16 pl-10"
              step="0.01"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500">{currency}</span>
          </div>
        </div>

        {/* Quick Amount Buttons */}
        <div className="flex gap-2">
          {[25, 50, 100, 200].map((quickAmount) => (
            <Button
              key={quickAmount}
              variant="outline"
              size="sm"
              className={`flex-1 border-slate-600 ${
                amount === quickAmount
                  ? "bg-violet-500/20 border-violet-500/50 text-violet-400"
                  : "text-slate-400 hover:text-white"
              }`}
              onClick={() => setAmount(quickAmount)}
            >
              ${quickAmount}
            </Button>
          ))}
        </div>

        {/* Note Input */}
        <div className="space-y-2">
          <label className="text-slate-400 text-xs font-medium uppercase tracking-wide flex items-center gap-1">
            <MessageSquare className="w-3 h-3" />
            Note (optional)
          </label>
          <Input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What's this for?"
            className="bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-500"
          />
        </div>

        {/* Summary */}
        <div className="bg-gradient-to-r from-violet-500/10 to-purple-500/10 rounded-xl p-4 border border-violet-500/20">
          <div className="flex justify-between items-center">
            <span className="text-slate-400">You're sending</span>
            <span className="text-2xl font-bold text-white">
              ${amount.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-700/50">
            <span className="text-slate-500 text-sm">To {recipientName}</span>
            <span className="text-emerald-400 text-sm">No fees</span>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700"
          onClick={handleSubmit}
          disabled={isSubmitting || amount <= 0}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Send ${amount.toFixed(2)}
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
