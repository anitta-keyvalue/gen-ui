"use client";

import { useChat } from "@ai-sdk/react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoadingSkeleton } from "@/components/gen-ui";
import { BalanceCard } from "@/components/gen-ui/BalanceCard";
import { TradingWidget } from "@/components/gen-ui/TradingWidget";
import { TransactionForm } from "@/components/gen-ui/TransactionForm";
import {
  Send,
  Sparkles,
  Wallet,
  TrendingUp,
  ArrowRightLeft,
  Bot,
  User,
} from "lucide-react";

const quickActions = [
  {
    label: "How am I doing this month?",
    icon: Wallet,
    gradient: "from-amber-500 to-orange-600",
  },
  {
    label: "I want to buy some Nvidia stock",
    icon: TrendingUp,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    label: "Send $50 to Mom",
    icon: ArrowRightLeft,
    gradient: "from-violet-500 to-purple-600",
  },
];

// Type for tool parts - matching AI SDK v6 UIToolInvocation
interface ToolPart {
  type: string;
  toolCallId?: string;
  toolName?: string;
  state?: string;
  input?: Record<string, unknown>;
  output?: unknown;
}

// Type for text parts
interface TextPart {
  type: "text";
  text: string;
}

// Component to render tool invocations
function ToolInvocationRenderer({ part }: { part: ToolPart }) {
  // In AI SDK v6, tool parts have type like "tool-showBalance"
  // and contain input data directly
  const type = part.type || "";
  
  // Extract tool name from type (e.g., "tool-showBalance" -> "showBalance")
  let toolName = "";
  if (type.startsWith("tool-")) {
    toolName = type.substring(5);
  } else if (part.toolName) {
    toolName = part.toolName;
  }

  // The input contains the data to render
  const args = part.input || {};

  // Check if we have enough data to render
  // Tool parts go through states: input-streaming -> input-available -> output-available
  const state = part.state || "";
  const hasOutput = state === "output-available" || state === "output" || part.output !== undefined;
  
  // Show loading if no output yet
  if (!hasOutput && Object.keys(args).length === 0) {
    return <LoadingSkeleton />;
  }

  // Render the appropriate component based on the tool
  switch (toolName) {
    case "showBalance":
      return (
        <BalanceCard
          totalBalance={args.totalBalance as number}
          monthlySpending={args.monthlySpending as number}
          trend={args.trend as string}
          trendDirection={args.trendDirection as "up" | "down"}
          categories={args.categories as Array<{
            name: string;
            amount: number;
            percentage: number;
            color: string;
          }>}
        />
      );
    case "showTrading":
      return (
        <TradingWidget
          symbol={args.symbol as string}
          companyName={args.companyName as string}
          currentPrice={args.currentPrice as number}
          priceChange={args.priceChange as number}
          priceChangePercent={args.priceChangePercent as number}
          marketStatus={args.marketStatus as "open" | "closed" | "pre-market" | "after-hours"}
          suggestedQuantity={args.suggestedQuantity as number | undefined}
        />
      );
    case "showTransaction":
      return (
        <TransactionForm
          recipientName={args.recipientName as string}
          recipientImage={args.recipientImage as string | undefined}
          amount={args.amount as number}
          currency={args.currency as string | undefined}
          note={args.note as string | undefined}
        />
      );
    default:
      // For unknown tools, show a generic card
      if (Object.keys(args).length > 0) {
        return (
          <div className="bg-slate-800/30 p-4 border border-slate-700/30 rounded-xl text-slate-300">
            <pre className="overflow-auto text-xs">{JSON.stringify(args, null, 2)}</pre>
          </div>
        );
      }
      return null;
  }
}

// Get text from message parts
function getTextFromParts(parts: unknown[]): string {
  return parts
    .filter((p): p is TextPart => (p as TextPart).type === "text")
    .map((p) => p.text)
    .join("");
}

// Check if a part is a tool part
function isToolPart(part: unknown): part is ToolPart {
  const p = part as ToolPart;
  const type = p.type || "";
  return type.startsWith("tool-") || type === "dynamic-tool";
}

export default function WealthPilot() {
  const { messages, sendMessage, status } = useChat();
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isLoading = status === "streaming" || status === "submitted";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (userInput: string) => {
    if (!userInput.trim() || isLoading) return;
    setInput("");
    await sendMessage({ text: userInput });
    inputRef.current?.focus();
  };

  return (
    <div className="flex flex-col bg-slate-950 min-h-screen">
      {/* Ambient Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="-top-40 -right-40 absolute bg-amber-500/10 blur-3xl rounded-full w-96 h-96" />
        <div className="top-1/2 -left-40 absolute bg-violet-500/10 blur-3xl rounded-full w-96 h-96" />
        <div className="right-1/3 -bottom-40 absolute bg-emerald-500/10 blur-3xl rounded-full w-96 h-96" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02]" />
      </div>

      {/* Header */}
      <header className="z-10 relative bg-slate-900/50 backdrop-blur-xl border-slate-800/50 border-b">
        <div className="flex items-center gap-3 mx-auto px-4 py-4 max-w-2xl">
          <div className="flex justify-center items-center bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-500/20 shadow-lg rounded-xl w-10 h-10">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-white text-lg tracking-tight">
              WealthPilot
            </h1>
            <p className="text-slate-500 text-xs">
              Your Intelligent Wealth Manager
            </p>
          </div>
        </div>
      </header>

      {/* Messages Container */}
      <main className="z-10 relative flex-1 overflow-y-auto">
        <div className="space-y-6 mx-auto px-4 py-6 max-w-2xl">
          {/* Welcome Message */}
          {messages.length === 0 && (
            <div className="space-y-8 py-12 text-center">
              <div className="space-y-3">
                <div className="flex justify-center items-center bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 shadow-2xl shadow-amber-500/30 mx-auto rounded-2xl w-20 h-20 rotate-3 hover:rotate-0 transition-transform">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h2 className="font-bold text-white text-2xl">
                  Welcome to WealthPilot
                </h2>
                <p className="mx-auto max-w-md text-slate-400">
                  I&apos;m your AI-powered wealth manager. Ask me about your
                  spending, trade stocks, or send money — I&apos;ll show you exactly
                  what you need.
                </p>
              </div>

              {/* Quick Actions */}
              <div className="space-y-3">
                <p className="font-medium text-slate-500 text-xs uppercase tracking-wider">
                  Try asking me
                </p>
                <div className="flex sm:flex-row flex-col justify-center gap-3">
                  {quickActions.map((action) => (
                    <button
                      key={action.label}
                      onClick={() => handleSubmit(action.label)}
                      disabled={isLoading}
                      className={`group flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-all hover:bg-slate-800 disabled:opacity-50`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg bg-gradient-to-br ${action.gradient} flex items-center justify-center shadow-lg`}
                      >
                        <action.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-slate-300 group-hover:text-white text-sm transition-colors">
                        {action.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((message) => {
            const parts = message.parts || [];
            const textContent = getTextFromParts(parts);
            const toolParts = parts.filter(isToolPart);

            return (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <div className="flex flex-shrink-0 justify-center items-center bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-500/20 shadow-lg rounded-lg w-8 h-8">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] ${
                    message.role === "user" ? "order-1" : ""
                  }`}
                >
                  {message.role === "user" ? (
                    <div className="bg-gradient-to-br from-amber-500 to-orange-600 shadow-amber-500/20 shadow-lg px-4 py-3 rounded-2xl rounded-tr-md text-white">
                      {textContent}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Render text content */}
                      {textContent && (
                        <div className="bg-slate-800/30 p-4 border border-slate-700/30 rounded-xl text-slate-300 whitespace-pre-wrap">
                          {textContent}
                        </div>
                      )}
                      
                      {/* Render tool invocations */}
                      {toolParts.map((part, i) => (
                        <ToolInvocationRenderer key={i} part={part as ToolPart} />
                      ))}
                    </div>
                  )}
                </div>

                {message.role === "user" && (
                  <div className="flex flex-shrink-0 justify-center items-center order-2 bg-slate-700 rounded-lg w-8 h-8">
                    <User className="w-4 h-4 text-slate-300" />
                  </div>
                )}
              </div>
            );
          })}

          {/* Loading State */}
          {isLoading && messages.length > 0 && messages[messages.length - 1].role === "user" && (
            <div className="flex gap-3">
              <div className="flex flex-shrink-0 justify-center items-center bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-500/20 shadow-lg rounded-lg w-8 h-8">
                <Bot className="w-4 h-4 text-white animate-pulse" />
              </div>
              <div className="flex-1 max-w-[85%]">
                <LoadingSkeleton />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <footer className="z-10 relative bg-slate-900/80 backdrop-blur-xl border-slate-800/50 border-t">
        <div className="mx-auto px-4 py-4 max-w-2xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(input);
            }}
            className="flex gap-3"
          >
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your money..."
              disabled={isLoading}
              className="flex-1 bg-slate-800/50 border-slate-700 focus-visible:border-amber-500/50 rounded-xl focus-visible:ring-amber-500/50 h-12 text-white placeholder:text-slate-500"
            />
            <Button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="bg-gradient-to-r from-amber-500 hover:from-amber-600 to-orange-600 hover:to-orange-700 disabled:opacity-50 shadow-amber-500/20 shadow-lg px-6 rounded-xl h-12 text-white"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
          <p className="mt-3 text-slate-600 text-xs text-center">
            WealthPilot uses AI to generate dynamic interfaces • No API key needed (mocked)
          </p>
        </div>
      </footer>
    </div>
  );
}
