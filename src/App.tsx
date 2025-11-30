import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { GaslessInfo } from "./components/GaslessInfo";
import { Header } from "./components/Header";
import { SwapButton } from "./components/SwapButton";
import { SwapInput } from "./components/SwapInput";
import { TokenSelector } from "./components/TokenSelector";
import type { SwapState, Token } from "./types";

const FROM_TOKENS: Token[] = [
  { symbol: "USDC", name: "USD Coin", balance: "1250.00" },
];

const TO_TOKEN: Token = {
  symbol: "XLM",
  name: "Stellar Lumens",
  balance: "0.00",
};

const MOCK_RATIO = 0.25442834508811;

function App() {
  const [swapState, setSwapState] = useState<SwapState>({
    fromToken: FROM_TOKENS[0],
    fromAmount: "",
    toAmount: "",
    isLoading: false,
    status: "idle",
  });

  useEffect(() => {
    if (swapState.fromAmount) {
      const toAmount = (Number(swapState.fromAmount) * MOCK_RATIO).toString();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSwapState((prev) => ({ ...prev, toAmount }));
    }
  }, [swapState.fromAmount]);

  return (
    <div className="container mx-auto flex flex-col items-center">
      <Header />

      <h2 className="text-3xl font-bold">Out of Gas? No Problem!</h2>
      <p>
        Swap your USDC for XLM, even if you don't have enough XLM to cover the
        transaction fee.
      </p>

      <div className="mt-8 mb-12 grid grid-cols-2 gap-4">
        <div className="w-[422px]">
          <GaslessInfo />
        </div>

        <div className="space-y-4 rounded-2xl border border-gray-700/50 bg-gray-800/50 p-6 shadow-2xl backdrop-blur-xl">
          <TokenSelector
            selectedToken={swapState.fromToken}
            onSelectToken={(token) =>
              setSwapState({ ...swapState, fromToken: token })
            }
            availableTokens={FROM_TOKENS}
            label="Pay in"
          />

          <SwapInput
            token={swapState.fromToken}
            amount={swapState.fromAmount}
            onAmountChange={(amount) =>
              setSwapState({ ...swapState, fromAmount: amount })
            }
            label="You Pay"
          />

          <div className="text-center text-4xl">🌟</div>

          <SwapInput
            token={TO_TOKEN}
            amount={swapState.toAmount}
            onAmountChange={() => {}}
            label="You Receive"
            readOnly
          />

          <SwapButton
            isLoading={swapState.isLoading}
            isDisabled={false}
            onClick={() => toast("To be implemented")}
            status={swapState.status}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
