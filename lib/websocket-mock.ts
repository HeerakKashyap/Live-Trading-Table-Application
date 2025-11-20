import { Token } from "@/types/token";

type PriceUpdateCallback = (updates: Map<string, { price: number; timestamp: number }>) => void;

class WebSocketMock {
  private callbacks: Set<PriceUpdateCallback> = new Set();
  private intervalId: NodeJS.Timeout | null = null;
  private tokenIds: string[] = [];

  connect(tokenIds: string[]) {
    this.tokenIds = tokenIds;
    this.startUpdates();
  }

  disconnect() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.callbacks.clear();
  }

  subscribe(callback: PriceUpdateCallback) {
    this.callbacks.add(callback);
    return () => {
      this.callbacks.delete(callback);
    };
  }

  private startUpdates() {
    this.intervalId = setInterval(() => {
      const updates = new Map<string, { price: number; timestamp: number }>();
      
      this.tokenIds.forEach((id) => {
        const change = (Math.random() - 0.5) * 0.1;
        const currentPrice = 100 + Math.random() * 900;
        updates.set(id, {
          price: currentPrice * (1 + change),
          timestamp: Date.now(),
        });
      });

      this.callbacks.forEach((callback) => callback(updates));
    }, 1000);
  }
}

export const wsMock = new WebSocketMock();

