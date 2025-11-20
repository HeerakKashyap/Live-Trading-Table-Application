import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Token, SortConfig, SortField } from "@/types/token";

interface TokenState {
  tokens: Token[];
  sortConfig: SortConfig;
  selectedToken: Token | null;
}

const initialState: TokenState = {
  tokens: [],
  sortConfig: {
    field: "volume24h",
    direction: "desc",
  },
  selectedToken: null,
};

const tokenSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      state.tokens = action.payload;
    },
    updateTokenPrice: (
      state,
      action: PayloadAction<{ id: string; price: number }>
    ) => {
      const token = state.tokens.find((t) => t.id === action.payload.id);
      if (token) {
        token.price = action.payload.price;
        token.lastUpdated = Date.now();
      }
    },
    setSortConfig: (state, action: PayloadAction<SortConfig>) => {
      state.sortConfig = action.payload;
    },
    setSelectedToken: (state, action: PayloadAction<Token | null>) => {
      state.selectedToken = action.payload;
    },
  },
});

export const { setTokens, updateTokenPrice, setSortConfig, setSelectedToken } =
  tokenSlice.actions;
export default tokenSlice.reducer;

