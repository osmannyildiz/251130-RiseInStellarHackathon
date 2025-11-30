import { Sparkles } from "lucide-react";

export function GaslessInfo() {
  return (
    <div className="rounded-xl border border-cyan-500/20 bg-linear-to-br from-cyan-500/10 to-blue-500/10 p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-cyan-500 to-blue-500">
          <Sparkles className="h-4 w-4 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="mb-1 flex items-center gap-2 font-semibold text-white">
            Enjoy your Gasless Swaps!
          </h3>
          <p className="text-sm leading-relaxed text-gray-300">
            You don't need any XLM to start. The swap happens using a special
            atomic transaction where both sides of the trade and the network fee
            are bundled into one operation. The network allows a third-party fee
            payer to sponsor that cost on your behalf, so the swap executes even
            if your balance is zero. The result feels gasless from your
            perspective, because the system handles the fee behind the scenes
            while keeping everything secure and trustless. It's the same
            technology Stellar uses for multi-signature and fee-bump
            transactions.
          </p>
        </div>
      </div>
    </div>
  );
}
