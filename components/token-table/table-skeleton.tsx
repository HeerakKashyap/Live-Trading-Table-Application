"use client";

import { memo } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const TableSkeleton = memo(function TableSkeleton() {
  return (
    <>
      {Array.from({ length: 10 }).map((_, i) => (
        <tr key={i} className="border-b border-foreground/10">
          <td className="px-3 py-4">
            <div className="flex items-center">
              <Skeleton className="h-8 w-8 rounded-full mr-3" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
          </td>
          <td className="px-3 py-4">
            <Skeleton className="h-6 w-20 rounded-full" />
          </td>
          <td className="px-3 py-4">
            <Skeleton className="h-4 w-24" />
          </td>
          <td className="px-3 py-4">
            <Skeleton className="h-4 w-16" />
          </td>
          <td className="px-2 sm:px-3 py-4 hidden sm:table-cell">
            <Skeleton className="h-4 w-20" />
          </td>
          <td className="px-2 sm:px-3 py-4 hidden sm:table-cell">
            <Skeleton className="h-4 w-20" />
          </td>
          <td className="px-2 sm:px-3 py-4 hidden md:table-cell">
            <Skeleton className="h-4 w-20" />
          </td>
          <td className="px-3 py-4">
            <Skeleton className="h-8 w-8 rounded" />
          </td>
        </tr>
      ))}
    </>
  );
});

