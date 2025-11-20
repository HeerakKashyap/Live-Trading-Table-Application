import { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateTokenPrice } from "@/store/tokenSlice";
import { wsMock } from "@/lib/websocket-mock";

export function useWebSocket() {
  const dispatch = useAppDispatch();
  const tokens = useAppSelector((state) => state.tokens.tokens);
  const unsubscribeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (tokens.length === 0) return;

    const tokenIds = tokens.map((t) => t.id);
    wsMock.connect(tokenIds);

    const unsubscribe = wsMock.subscribe((updates) => {
      updates.forEach((update, id) => {
        dispatch(updateTokenPrice({ id, price: update.price }));
      });
    });

    unsubscribeRef.current = unsubscribe;

    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
      }
      wsMock.disconnect();
    };
  }, [tokens.length, dispatch]);
}

