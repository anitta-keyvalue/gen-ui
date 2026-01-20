# WealthPilot - Generative UI Demo

An intelligent wealth management assistant built with Next.js and the Vercel AI SDK v6. This project demonstrates **Generative UI** - where AI dynamically selects and streams React components based on user intent.

## ✨ Features

- **Dynamic UI Generation**: The AI understands your request and renders the appropriate interface
- **Streaming Components**: UI components stream in real-time using `streamText` with tools
- **Type-Safe**: Full TypeScript + Zod schema validation between AI and components
- **Beautiful Dark Theme**: Premium finance aesthetic with amber gold accents

### Example Interactions

| User Says | AI Returns |
|-----------|------------|
| "How am I doing this month?" | 📊 Spending Summary Card with breakdown chart |
| "I want to buy some Nvidia stock" | 📈 Live Trading Widget with Confirm Buy button |
| "Send $50 to Mom" | 💸 Pre-filled Transaction Form |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- OpenAI API key

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a `.env.local` file with your OpenAI API key:

```
OPENAI_API_KEY=sk-your-api-key-here
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts     # API route with streamText + tools
│   ├── page.tsx             # Main chat interface with useChat
│   ├── layout.tsx           # Root layout with metadata
│   └── globals.css          # Custom WealthPilot theme
├── components/
│   ├── gen-ui/              # Generative UI components
│   │   ├── BalanceCard.tsx     # Spending summary
│   │   ├── TradingWidget.tsx   # Stock trading interface
│   │   ├── TransactionForm.tsx # Send money form
│   │   ├── LoadingSkeleton.tsx # Loading state
│   │   └── index.ts            # Exports
│   └── ui/                  # shadcn/ui components
└── lib/
    └── utils.ts             # Utility functions
```

## 🧠 How It Works

### 1. User Input → API Route

The user's message is sent to a Next.js API route (`/api/chat`) that uses the Vercel AI SDK v6.

### 2. AI Decision Making

GPT-4o analyzes the input and decides which "tool" (component) to call using Zod schemas:

```typescript
tools: {
  showBalance: tool({
    description: "Show spending summary...",
    inputSchema: z.object({
      totalBalance: z.number(),
      categories: z.array(...)
    }),
  }),
  showTrading: tool({ ... }),
  showTransaction: tool({ ... })
}
```

### 3. Client-Side Rendering

The `useChat` hook from `@ai-sdk/react` receives tool invocations and renders the appropriate React component:

```typescript
const { messages, sendMessage, status } = useChat();

// In render:
{toolParts.map((part) => (
  <ToolInvocationRenderer part={part} />
))}
```

### 4. Dynamic Component Selection

Based on the tool type, the appropriate component is rendered with the AI-generated data:

```typescript
switch (toolName) {
  case "showBalance":
    return <BalanceCard {...args} />;
  case "showTrading":
    return <TradingWidget {...args} />;
  case "showTransaction":
    return <TransactionForm {...args} />;
}
```

## 🎨 Customization

### Adding New Components

1. Create a new component in `src/components/gen-ui/`
2. Add a new tool with Zod schema in `src/app/api/chat/route.ts`
3. Add a case to the `ToolInvocationRenderer` in `src/app/page.tsx`

### Changing the Theme

Edit `src/app/globals.css` to customize the color palette. The theme uses OKLCH colors for better perceptual uniformity.

## 📦 Technologies

- **Next.js 16** - React framework with App Router
- **Vercel AI SDK v6** - `streamText` + tools + `useChat` for generative interfaces
- **OpenAI GPT-4o** - Language model for decision making
- **Zod v4** - Schema validation
- **shadcn/ui** - Component primitives
- **Tailwind CSS v4** - Styling
- **Lucide React** - Icons

## 🔮 Future Enhancements

- [ ] Add real backend integration
- [ ] Portfolio visualization component
- [ ] Bill payment component
- [ ] Voice input support
- [ ] Mobile responsive optimizations

## 📄 License

MIT

---

Built with ❤️ using Generative UI
