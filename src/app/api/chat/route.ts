import { createUIMessageStream, createUIMessageStreamResponse } from "ai";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

// Mock data for different scenarios
const mockBalanceData = {
  totalBalance: 12847.52,
  monthlySpending: 2341.89,
  trend: "+8.3%",
  trendDirection: "up" as const,
  categories: [
    { name: "Food & Dining", amount: 687, percentage: 29, color: "#f59e0b" },
    { name: "Shopping", amount: 524, percentage: 22, color: "#8b5cf6" },
    { name: "Transportation", amount: 412, percentage: 18, color: "#3b82f6" },
    { name: "Entertainment", amount: 389, percentage: 17, color: "#ec4899" },
    { name: "Bills & Utilities", amount: 330, percentage: 14, color: "#10b981" },
  ],
};

const mockTradingData = {
  symbol: "NVDA",
  companyName: "NVIDIA Corporation",
  currentPrice: 142.89,
  priceChange: 4.23,
  priceChangePercent: 3.05,
  marketStatus: "open" as const,
  suggestedQuantity: 5,
};

const mockTransactionData = {
  recipientName: "Mom",
  amount: 50,
  currency: "USD",
  note: "Love you! 💕",
};

// Detect intent from user message
function detectIntent(message: string): "balance" | "trading" | "transaction" | "unknown" {
  const lowerMessage = message.toLowerCase();
  
  if (
    lowerMessage.includes("balance") ||
    lowerMessage.includes("spending") ||
    lowerMessage.includes("how am i doing") ||
    (lowerMessage.includes("money") && lowerMessage.includes("month")) ||
    lowerMessage.includes("finances") ||
    lowerMessage.includes("summary")
  ) {
    return "balance";
  }
  
  if (
    lowerMessage.includes("buy") ||
    lowerMessage.includes("sell") ||
    lowerMessage.includes("stock") ||
    lowerMessage.includes("trade") ||
    lowerMessage.includes("invest") ||
    lowerMessage.includes("nvidia") ||
    lowerMessage.includes("nvda") ||
    lowerMessage.includes("apple") ||
    lowerMessage.includes("aapl") ||
    lowerMessage.includes("tesla") ||
    lowerMessage.includes("tsla")
  ) {
    return "trading";
  }
  
  if (
    lowerMessage.includes("send") ||
    lowerMessage.includes("transfer") ||
    lowerMessage.includes("pay") ||
    lowerMessage.includes("mom") ||
    lowerMessage.includes("dad") ||
    (lowerMessage.includes("$") && lowerMessage.includes("to"))
  ) {
    return "transaction";
  }
  
  return "unknown";
}

// Parse stock symbol from message
function parseStockInfo(message: string): { symbol: string; companyName: string; currentPrice: number } {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes("nvidia") || lowerMessage.includes("nvda")) {
    return { symbol: "NVDA", companyName: "NVIDIA Corporation", currentPrice: 142.89 };
  }
  if (lowerMessage.includes("apple") || lowerMessage.includes("aapl")) {
    return { symbol: "AAPL", companyName: "Apple Inc.", currentPrice: 178.52 };
  }
  if (lowerMessage.includes("tesla") || lowerMessage.includes("tsla")) {
    return { symbol: "TSLA", companyName: "Tesla, Inc.", currentPrice: 248.34 };
  }
  if (lowerMessage.includes("amazon") || lowerMessage.includes("amzn")) {
    return { symbol: "AMZN", companyName: "Amazon.com, Inc.", currentPrice: 186.21 };
  }
  if (lowerMessage.includes("google") || lowerMessage.includes("googl")) {
    return { symbol: "GOOGL", companyName: "Alphabet Inc.", currentPrice: 175.98 };
  }
  if (lowerMessage.includes("microsoft") || lowerMessage.includes("msft")) {
    return { symbol: "MSFT", companyName: "Microsoft Corporation", currentPrice: 425.22 };
  }
  
  return { symbol: "NVDA", companyName: "NVIDIA Corporation", currentPrice: 142.89 };
}

// Parse transaction info from message
function parseTransactionInfo(message: string): { recipientName: string; amount: number } {
  const lowerMessage = message.toLowerCase();
  
  // Extract amount
  const amountMatch = message.match(/\$?(\d+(?:\.\d{2})?)/);
  const amount = amountMatch ? parseFloat(amountMatch[1]) : 50;
  
  // Extract recipient
  let recipientName = "Friend";
  if (lowerMessage.includes("mom") || lowerMessage.includes("mother")) {
    recipientName = "Mom";
  } else if (lowerMessage.includes("dad") || lowerMessage.includes("father")) {
    recipientName = "Dad";
  } else if (lowerMessage.includes("sister")) {
    recipientName = "Sister";
  } else if (lowerMessage.includes("brother")) {
    recipientName = "Brother";
  } else {
    // Try to extract name after "to"
    const toMatch = message.match(/to\s+([A-Z][a-z]+)/i);
    if (toMatch) {
      recipientName = toMatch[1];
    }
  }
  
  return { recipientName, amount };
}

export async function POST(req: Request) {
  const { messages } = await req.json();
  
  // Get the last user message
  const lastMessage = messages[messages.length - 1];
  const userText = lastMessage?.parts?.find((p: { type: string }) => p.type === "text")?.text || "";
  
  const intent = detectIntent(userText);
  
  const stream = createUIMessageStream({
    execute: async ({ writer }) => {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      const toolCallId = `call_${Date.now()}`;
      
      switch (intent) {
        case "balance": {
          // Write tool input available (tool call)
          writer.write({
            type: "tool-input-available",
            toolCallId,
            toolName: "showBalance",
            input: mockBalanceData,
          });
          // Write tool output available (result)
          writer.write({
            type: "tool-output-available",
            toolCallId,
            output: "Success",
          });
          break;
        }
        
        case "trading": {
          const stockInfo = parseStockInfo(userText);
          const tradingData = {
            ...mockTradingData,
            ...stockInfo,
            priceChange: Math.round((Math.random() - 0.3) * 1000) / 100,
            priceChangePercent: Math.round((Math.random() - 0.3) * 500) / 100,
          };
          
          writer.write({
            type: "tool-input-available",
            toolCallId,
            toolName: "showTrading",
            input: tradingData,
          });
          writer.write({
            type: "tool-output-available",
            toolCallId,
            output: "Success",
          });
          break;
        }
        
        case "transaction": {
          const txInfo = parseTransactionInfo(userText);
          const transactionData = {
            ...mockTransactionData,
            ...txInfo,
          };
          
          writer.write({
            type: "tool-input-available",
            toolCallId,
            toolName: "showTransaction",
            input: transactionData,
          });
          writer.write({
            type: "tool-output-available",
            toolCallId,
            output: "Success",
          });
          break;
        }
        
        default: {
          // Send a helpful text response
          const textId = `text_${Date.now()}`;
          const helpText = "👋 Hi! I'm WealthPilot, your AI wealth manager.\n\n" +
            "Try asking me:\n" +
            "• \"How am I doing this month?\" - See your spending summary\n" +
            "• \"I want to buy Nvidia stock\" - Trade stocks\n" +
            "• \"Send $50 to Mom\" - Transfer money";
          
          writer.write({
            type: "text-start",
            id: textId,
          });
          writer.write({
            type: "text-delta",
            id: textId,
            delta: helpText,
          });
          writer.write({
            type: "text-end",
            id: textId,
          });
        }
      }
    },
  });
  
  return createUIMessageStreamResponse({ stream });
}
