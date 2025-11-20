export type TokenStatus = "new" | "final-stretch" | "migrated";

export interface Token {
  id: string;
  symbol: string;
  name: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  marketCap: number;
  status: TokenStatus;
  liquidity: number;
  holders: number;
  lastUpdated: number;
  listedAt: number;
  priceHistory: number[];
  buyCount: number;
  sellCount: number;
}

export type SortField = "price" | "volume24h" | "marketCap" | "priceChange24h" | "symbol" | "liquidity";
export type SortDirection = "asc" | "desc";

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

