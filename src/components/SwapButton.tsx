import { Loader2, Zap } from "lucide-react";

interface SwapButtonProps {
  isLoading: boolean;
  isDisabled: boolean;
  onClick: () => void;
  status: "idle" | "confirming" | "processing" | "success" | "error";
}

export function SwapButton({
  isLoading,
  isDisabled,
  onClick,
  status,
}: SwapButtonProps) {
  const getButtonText = () => {
    switch (status) {
      case "confirming":
        return "Confirm Swap";
      case "processing":
        return "Processing Swap";
      case "success":
        return "Swap Successful!";
      case "error":
        return "Try Again";
      default:
        return "Swap Tokens";
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={isDisabled || isLoading}
      className={`flex w-full items-center justify-center gap-2 rounded-xl py-4 text-lg font-semibold transition-all duration-300 ${
        isDisabled && status !== "success"
          ? "cursor-not-allowed bg-gray-700 text-gray-500"
          : status === "success"
            ? "bg-linear-to-r from-green-500 to-emerald-500 text-white"
            : status === "error"
              ? "bg-linear-to-r from-red-500 to-orange-500 text-white hover:shadow-lg hover:shadow-red-500/30"
              : "bg-linear-to-r from-cyan-500 to-blue-500 text-white hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/30"
      }`}
    >
      {isLoading ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" />
          {getButtonText()}
        </>
      ) : (
        <>
          <Zap className="h-5 w-5" />
          {getButtonText()}
        </>
      )}
    </button>
  );
}
