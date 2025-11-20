import { TokenTable } from "@/components/token-table";

export default function Home() {
  return (
    <main className="min-h-screen p-2 sm:p-4 lg:p-8 bg-background">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 text-foreground">
            Token Discovery
          </h1>
          <p className="text-sm text-foreground/60">Discover trending tokens and track real-time market data</p>
        </div>
        <div className="bg-foreground/5 rounded-lg border border-foreground/10 overflow-hidden">
          <TokenTable />
        </div>
      </div>
    </main>
  );
}
