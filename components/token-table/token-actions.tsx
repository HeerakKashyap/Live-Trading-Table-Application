"use client";

import { memo, useState } from "react";
import { Token } from "@/types/token";
import { MoreVertical } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { TokenModal } from "./token-modal";
import { useAppDispatch } from "@/store/hooks";
import { setSelectedToken } from "@/store/tokenSlice";
import { cn } from "@/lib/utils";

interface TokenActionsProps {
  token: Token;
}

export const TokenActions = memo(function TokenActions({
  token,
}: TokenActionsProps) {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useAppDispatch();

  const handleViewDetails = () => {
    dispatch(setSelectedToken(token));
    setIsModalOpen(true);
    setIsPopoverOpen(false);
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        onClick={() => {
          dispatch(setSelectedToken(token));
          setIsModalOpen(true);
        }}
        size="sm"
        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 text-xs font-medium h-7"
      >
        Buy
      </Button>
      <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-40 p-1">
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={handleViewDetails}
          >
            View Details
          </Button>
        </PopoverContent>
      </Popover>
      <TokenModal
        token={token}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          dispatch(setSelectedToken(null));
        }}
      />
    </div>
  );
});

