import { useQuery } from "@tanstack/react-query";
import { useAppDispatch } from "@/store/hooks";
import { setTokens } from "@/store/tokenSlice";
import { Token } from "@/types/token";
import { useEffect } from "react";

async function fetchTokens(): Promise<Token[]> {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const tokens: Token[] = Array.from({ length: 50 }, (_, i) => {
    const statuses: Token["status"][] = ["new", "final-stretch", "migrated"];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const basePrice = 10 + Math.random() * 990;
    const priceChange = (Math.random() - 0.5) * 20;
    const listedMinutesAgo = Math.floor(Math.random() * 1440);
    const listedAt = Date.now() - listedMinutesAgo * 60 * 1000;
    
    const priceHistory = Array.from({ length: 20 }, () => basePrice * (0.8 + Math.random() * 0.4));

    return {
      id: `token-${i + 1}`,
      symbol: `TOKEN${i + 1}`,
      name: `Token ${i + 1}`,
      price: basePrice,
      priceChange24h: priceChange,
      volume24h: Math.random() * 10000000,
      marketCap: basePrice * (1000000 + Math.random() * 9000000),
      status,
      liquidity: Math.random() * 5000000,
      holders: Math.floor(Math.random() * 100000),
      lastUpdated: Date.now(),
      listedAt,
      priceHistory,
      buyCount: Math.floor(Math.random() * 5000),
      sellCount: Math.floor(Math.random() * 5000),
    };
  });

  return tokens;
}

export function useTokens() {
  const dispatch = useAppDispatch();

  const query = useQuery({
    queryKey: ["tokens"],
    queryFn: fetchTokens,
    refetchInterval: 30000,
  });

  useEffect(() => {
    if (query.data) {
      dispatch(setTokens(query.data));
    }
  }, [query.data, dispatch]);

  return query;
}

