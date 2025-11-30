import type { Token } from "../types";

interface SwapInputProps {
  token: Token | null;
  amount: string;
  onAmountChange: (value: string) => void;
  label: string;
  readOnly?: boolean;
}

export function SwapInput({
  token,
  amount,
  onAmountChange,
  label,
  readOnly = false,
}: SwapInputProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      onAmountChange(value);
    }
  };

  const handleMaxClick = () => {
    if (token) {
      onAmountChange(token.balance);
    }
  };

  return (
    <div className="rounded-xl border border-gray-700 bg-gray-800 p-4">
      <div className="mb-2 flex items-center justify-between">
        <label className="text-sm text-gray-400">{label}</label>
        {token && !readOnly && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">
              Balance: {token.balance}
            </span>
            <button
              onClick={handleMaxClick}
              className="text-xs font-semibold text-cyan-400 transition-colors hover:text-cyan-300"
            >
              MAX
            </button>
          </div>
        )}
      </div>
      <div className="flex items-center gap-3">
        {token && (
          <div className="flex shrink-0 items-center justify-center rounded-full bg-linear-to-br from-cyan-500 to-blue-500 px-2 py-1 text-lg font-semibold text-white">
            {token.symbol}
          </div>
        )}
        <input
          type="text"
          value={amount}
          onChange={handleInputChange}
          placeholder="0.00"
          readOnly={readOnly}
          className={`flex-1 bg-transparent text-2xl font-semibold text-white placeholder-gray-600 focus:outline-none ${readOnly ? "cursor-not-allowed" : ""}`}
        />
      </div>
    </div>
  );
}
