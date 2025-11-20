"use client";

import { memo, useState } from "react";
import { Token } from "@/types/token";
import { formatCurrency, formatNumber, formatPercentage, formatTimeAgo, cn } from "@/lib/utils";
import { PriceCell } from "./price-cell";
import { StatusBadge } from "./status-badge";
import { TokenActions } from "./token-actions";
import { Sparkline } from "./sparkline";
import { motion } from "framer-motion";

interface TableRowProps {
  token: Token;
  previousPrice?: number;
}

export const TableRow = memo(function TableRow({
  token,
  previousPrice,
}: TableRowProps) {
  const [isHovered, setIsHovered] = useState(false);

  const priceChange = previousPrice
    ? ((token.price - previousPrice) / previousPrice) * 100
    : 0;

  return (
    <motion.tr
      className={cn(
        "border-b border-foreground/10 hover:bg-foreground/5 transition-all duration-150",
        isHovered && "bg-foreground/5"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-pink-500/30 border border-foreground/20 flex items-center justify-center mr-3 shadow-sm">
            <span className="text-xs sm:text-sm font-bold text-foreground">
              {token.symbol.charAt(0)}
            </span>
          </div>
          <div className="min-w-0">
            <div className="text-sm sm:text-base font-semibold text-foreground truncate">
              {token.symbol}
            </div>
            <div className="text-xs text-foreground/60 truncate">{token.name}</div>
            <div className="text-xs text-foreground/50 mt-0.5">{formatTimeAgo(token.listedAt)} ago</div>
          </div>
        </div>
      </td>
      <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
        <StatusBadge status={token.status} />
      </td>
      <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
        <PriceCell price={token.price} change={priceChange} />
      </td>
      <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
        <span className={cn(
          "text-sm font-semibold",
          token.priceChange24h >= 0 ? "text-green-400" : "text-red-400"
        )}>
          {formatPercentage(token.priceChange24h)}
        </span>
      </td>
      <td className="px-3 sm:px-4 py-3 whitespace-nowrap text-sm text-foreground/90 hidden sm:table-cell">
        <div className="font-semibold">{formatNumber(token.liquidity)}</div>
      </td>
      <td className="px-3 sm:px-4 py-3 whitespace-nowrap text-sm text-foreground/90 hidden sm:table-cell">
        <div className="font-semibold">{formatNumber(token.volume24h)}</div>
      </td>
      <td className="px-3 sm:px-4 py-3 whitespace-nowrap hidden md:table-cell">
        <div className="flex items-center gap-3">
          <div className="text-sm font-semibold text-foreground/90">
            {formatNumber(token.marketCap)}
          </div>
          <Sparkline 
            data={token.priceHistory} 
            isPositive={token.priceChange24h >= 0}
          />
        </div>
      </td>
      <td className="px-3 sm:px-4 py-3 whitespace-nowrap">
        <TokenActions token={token} />
      </td>
    </motion.tr>
  );
});

