"use client";

import { memo } from "react";
import { Token } from "@/types/token";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { formatCurrency, formatNumber, formatPercentage } from "@/lib/utils";
import { StatusBadge } from "./status-badge";

interface TokenModalProps {
  token: Token;
  isOpen: boolean;
  onClose: () => void;
}

export const TokenModal = memo(function TokenModal({
  token,
  isOpen,
  onClose,
}: TokenModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-foreground/10 flex items-center justify-center">
              <span className="text-lg font-medium">
                {token.symbol.charAt(0)}
              </span>
            </div>
            <div>
              <div className="text-xl">{token.symbol}</div>
              <div className="text-sm text-foreground/60 font-normal">
                {token.name}
              </div>
            </div>
          </DialogTitle>
          <DialogDescription className="pt-4">
            <StatusBadge status={token.status} />
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-foreground/60 mb-1">Price</div>
              <div className="text-lg font-semibold">
                {formatCurrency(token.price)}
              </div>
            </div>
            <div>
              <div className="text-xs text-foreground/60 mb-1">24h Change</div>
              <div className="text-lg font-semibold">
                {formatPercentage(token.priceChange24h)}
              </div>
            </div>
            <div>
              <div className="text-xs text-foreground/60 mb-1">Volume 24h</div>
              <div className="text-lg font-semibold">
                {formatNumber(token.volume24h)}
              </div>
            </div>
            <div>
              <div className="text-xs text-foreground/60 mb-1">Market Cap</div>
              <div className="text-lg font-semibold">
                {formatNumber(token.marketCap)}
              </div>
            </div>
            <div>
              <div className="text-xs text-foreground/60 mb-1">Liquidity</div>
              <div className="text-lg font-semibold">
                {formatNumber(token.liquidity)}
              </div>
            </div>
            <div>
              <div className="text-xs text-foreground/60 mb-1">Holders</div>
              <div className="text-lg font-semibold">
                {formatNumber(token.holders)}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
});

