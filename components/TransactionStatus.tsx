"use client";

import { FC } from "react";

interface Props {
  status: "idle" | "pending" | "success" | "error";
  signature?: string;
  error?: string;
}

export const TransactionStatus: FC<Props> = ({ status, signature, error }) => {
  if (status === "idle") return null;

  const explorerUrl = signature
    ? `https://explorer.solana.com/tx/${signature}?cluster=devnet`
    : null;

  return (
    <div
      className={`p-4 rounded-lg ${
        status === "success"
          ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
          : status === "error"
            ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
            : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
      }`}
    >
      {status === "pending" && (
        <div className="flex items-center gap-2">
          <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
          <span>Transaction pending...</span>
        </div>
      )}
      {status === "success" && (
        <div className="space-y-2">
          <p className="font-medium">Transaction successful!</p>
          {explorerUrl && (
            <a
              href={explorerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-sm hover:no-underline"
            >
              View on Solana Explorer
            </a>
          )}
        </div>
      )}
      {status === "error" && (
        <div>
          <p className="font-medium">Transaction failed</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      )}
    </div>
  );
};
