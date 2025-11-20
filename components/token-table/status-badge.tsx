"use client";

import { memo } from "react";
import { TokenStatus } from "@/types/token";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: TokenStatus;
}

export const StatusBadge = memo(function StatusBadge({
  status,
}: StatusBadgeProps) {
  const config = {
    new: {
      label: "New Pairs",
      className: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    },
    "final-stretch": {
      label: "Final Stretch",
      className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    },
    migrated: {
      label: "Migrated",
      className: "bg-green-500/20 text-green-400 border-green-500/30",
    },
  };

  const { label, className } = config[status];

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        className
      )}
    >
      {label}
    </span>
  );
});

