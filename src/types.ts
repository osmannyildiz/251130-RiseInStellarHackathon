export interface Token {
  symbol: string;
  name: string;
  balance: string;
}

export interface SwapState {
  fromToken: Token | null;
  fromAmount: string;
  toAmount: string;
  isLoading: boolean;
  status: "idle" | "confirming" | "processing" | "success" | "error";
  errorMessage?: string;
}
