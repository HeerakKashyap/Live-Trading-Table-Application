"use client";

import { memo, useEffect, useState } from "react";
import { formatCurrency, cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface PriceCellProps {
  price: number;
  change: number;
}

export const PriceCell = memo(function PriceCell({
  price,
  change,
}: PriceCellProps) {
  const [previousPrice, setPreviousPrice] = useState(price);
  const [colorClass, setColorClass] = useState("");

  useEffect(() => {
    if (price > previousPrice) {
      setColorClass("text-green-400");
      setTimeout(() => setColorClass(""), 1000);
    } else if (price < previousPrice) {
      setColorClass("text-red-400");
      setTimeout(() => setColorClass(""), 1000);
    }
    setPreviousPrice(price);
  }, [price, previousPrice]);

  return (
    <motion.div
      className={cn("text-sm font-medium", colorClass || "text-foreground")}
      key={price}
      initial={{ scale: 1 }}
      animate={{ scale: colorClass ? 1.05 : 1 }}
      transition={{ duration: 0.2 }}
    >
      {formatCurrency(price)}
    </motion.div>
  );
});

