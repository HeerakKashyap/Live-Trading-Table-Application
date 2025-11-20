"use client";

import { memo, useMemo } from "react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { setSortConfig } from "@/store/tokenSlice";
import { SortField } from "@/types/token";
import { useTokens } from "@/hooks/use-tokens";
import { useWebSocket } from "@/hooks/use-websocket";
import { ErrorBoundary } from "@/components/error-boundary";
import { TableHeader } from "./table-header";
import { TableRow } from "./table-row";
import { TableSkeleton } from "./table-skeleton";
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";

function TokenTableComponent() {
  const dispatch = useAppDispatch();
  const { tokens, sortConfig } = useAppSelector((state) => state.tokens);
  const { isLoading, isError } = useTokens();
  useWebSocket();

  const sortedTokens = useMemo(() => {
    const sorted = [...tokens];
    sorted.sort((a, b) => {
      let aValue: number | string;
      let bValue: number | string;

      switch (sortConfig.field) {
        case "price":
          aValue = a.price;
          bValue = b.price;
          break;
        case "volume24h":
          aValue = a.volume24h;
          bValue = b.volume24h;
          break;
        case "marketCap":
          aValue = a.marketCap;
          bValue = b.marketCap;
          break;
        case "priceChange24h":
          aValue = a.priceChange24h;
          bValue = b.priceChange24h;
          break;
        case "liquidity":
          aValue = a.liquidity;
          bValue = b.liquidity;
          break;
        case "symbol":
          aValue = a.symbol;
          bValue = b.symbol;
          break;
        default:
          return 0;
      }

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortConfig.direction === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return sortConfig.direction === "asc"
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number);
    });

    return sorted;
  }, [tokens, sortConfig]);

  const handleSort = (field: SortField) => {
    const direction =
      sortConfig.field === field && sortConfig.direction === "desc"
        ? "asc"
        : "desc";
    dispatch(setSortConfig({ field, direction }));
  };

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-foreground/70 mb-2">Failed to load tokens</p>
          <button
            onClick={() => window.location.reload()}
            className="text-sm text-foreground underline"
          >
            Reload
          </button>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <TooltipProvider>
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <table className="min-w-full divide-y divide-foreground/10">
            <thead className="bg-foreground/5 border-b border-foreground/10">
              <tr>
                <TableHeader
                  field="symbol"
                  label="Token"
                  currentField={sortConfig.field}
                  direction={sortConfig.direction}
                  onSort={handleSort}
                />
                <TableHeader
                  field="symbol"
                  label="Status"
                  currentField={sortConfig.field}
                  direction={sortConfig.direction}
                  onSort={() => {}}
                />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <TableHeader
                      field="price"
                      label="Price"
                      currentField={sortConfig.field}
                      direction={sortConfig.direction}
                      onSort={handleSort}
                    />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Current token price in USD</p>
                  </TooltipContent>
                </Tooltip>
                <TableHeader
                  field="priceChange24h"
                  label="24h Change"
                  currentField={sortConfig.field}
                  direction={sortConfig.direction}
                  onSort={handleSort}
                />
                <TableHeader
                  field="liquidity"
                  label="Liquidity"
                  currentField={sortConfig.field}
                  direction={sortConfig.direction}
                  onSort={handleSort}
                />
                <TableHeader
                  field="volume24h"
                  label="Volume 24h"
                  currentField={sortConfig.field}
                  direction={sortConfig.direction}
                  onSort={handleSort}
                />
                <TableHeader
                  field="marketCap"
                  label="Market Cap"
                  currentField={sortConfig.field}
                  direction={sortConfig.direction}
                  onSort={handleSort}
                />
                <th className="px-3 sm:px-4 py-3.5 text-left text-xs font-semibold text-foreground/80 uppercase tracking-wider">
                  <span>Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="bg-background divide-y divide-foreground/10">
              {isLoading ? (
                <TableSkeleton />
              ) : (
                sortedTokens.map((token, index) => {
                  const previousToken = index > 0 ? sortedTokens[index - 1] : undefined;
                  return (
                    <TableRow
                      key={token.id}
                      token={token}
                      previousPrice={previousToken?.price}
                    />
                  );
                })
              )}
            </tbody>
          </table>
          </div>
        </div>
      </TooltipProvider>
    </ErrorBoundary>
  );
}

export const TokenTable = memo(TokenTableComponent);

