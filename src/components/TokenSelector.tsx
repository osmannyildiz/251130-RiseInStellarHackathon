import { ChevronDown, Search, X } from "lucide-react";
import { useState } from "react";
import type { Token } from "../types";

interface TokenSelectorProps {
  selectedToken: Token | null;
  onSelectToken: (token: Token) => void;
  availableTokens: Token[];
  label: string;
}

export function TokenSelector({
  selectedToken,
  onSelectToken,
  availableTokens,
  label,
}: TokenSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTokens = availableTokens.filter(
    (token) =>
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleSelect = (token: Token) => {
    onSelectToken(token);
    setIsOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="relative">
      <label className="mb-2 block text-sm text-gray-400">{label}</label>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="hover:bg-gray-750 flex w-full items-center justify-between rounded-xl border border-gray-700 bg-gray-800 px-4 py-3 transition-all duration-200"
      >
        {selectedToken ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center rounded-full bg-linear-to-br from-cyan-500 to-blue-500 px-2 py-1 font-semibold text-white">
              {selectedToken.symbol}
            </div>
            <div className="text-left">
              <div className="font-semibold text-white">
                {selectedToken.symbol}
              </div>
              <div className="text-xs text-gray-400">{selectedToken.name}</div>
            </div>
          </div>
        ) : (
          <span className="text-gray-400">Select token</span>
        )}
        <ChevronDown
          className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-gray-700 bg-gray-800 shadow-2xl">
            <div className="border-b border-gray-700 p-3">
              <div className="relative">
                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tokens..."
                  className="w-full rounded-lg border border-gray-700 bg-gray-900 py-2 pr-3 pl-10 text-sm text-white placeholder-gray-500 focus:border-cyan-500 focus:outline-none"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute top-1/2 right-3 -translate-y-1/2"
                  >
                    <X className="h-4 w-4 text-gray-400 hover:text-white" />
                  </button>
                )}
              </div>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {filteredTokens.map((token) => (
                <button
                  key={token.symbol}
                  onClick={() => handleSelect(token)}
                  className="hover:bg-gray-750 flex w-full items-center justify-between px-4 py-3 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center rounded-full bg-linear-to-br from-cyan-500 to-blue-500 px-2 py-1 font-semibold text-white">
                      {token.symbol}
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-white">
                        {token.symbol}
                      </div>
                      <div className="text-xs text-gray-400">{token.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-white">{token.balance}</div>
                    <div className="text-xs text-gray-400">Balance</div>
                  </div>
                </button>
              ))}
              {filteredTokens.length === 0 && (
                <div className="px-4 py-8 text-center text-gray-400">
                  No tokens found
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
