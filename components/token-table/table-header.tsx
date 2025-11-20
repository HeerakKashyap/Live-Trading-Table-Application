"use client";

import { memo } from "react";
import { SortField, SortDirection } from "@/types/token";
import { ChevronUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface TableHeaderProps {
  field: SortField;
  label: string;
  currentField: SortField;
  direction: SortDirection;
  onSort: (field: SortField) => void;
}

export const TableHeader = memo(function TableHeader({
  field,
  label,
  currentField,
  direction,
  onSort,
}: TableHeaderProps) {
  const isActive = currentField === field;

  const hiddenClass = 
    field === "volume24h" ? "hidden sm:table-cell" :
    field === "marketCap" ? "hidden md:table-cell" : "";
  
  return (
    <th
      className={cn(
        "px-3 sm:px-4 py-3.5 text-left text-xs font-semibold text-foreground/80 uppercase tracking-wider cursor-pointer hover:text-foreground hover:bg-foreground/5 transition-all",
        hiddenClass
      )}
      onClick={() => onSort(field)}
    >
      <div className="flex items-center gap-1">
        <span>{label}</span>
        {isActive ? (
          direction === "asc" ? (
            <ChevronUp className="h-3 w-3" />
          ) : (
            <ChevronDown className="h-3 w-3" />
          )
        ) : (
          <div className="h-3 w-3" />
        )}
      </div>
    </th>
  );
});

