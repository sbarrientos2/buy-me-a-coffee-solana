"use client";

import { useState } from "react";
import Link from "next/link";
import { useWallet } from "@solana/wallet-adapter-react";
import { Creator } from "@/types";
import { WalletButton } from "@/components/WalletButton";
import { AmountSelector } from "@/components/AmountSelector";
import { TipButton } from "@/components/TipButton";
import { TransactionStatus } from "@/components/TransactionStatus";

interface Props {
  creator: Creator;
}

export function TipPageClient({ creator }: Props) {
  const { publicKey } = useWallet();
  const [amount, setAmount] = useState<number>(0.1);
  const [status, setStatus] = useState<
    "idle" | "pending" | "success" | "error"
  >("idle");
  const [signature, setSignature] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleSuccess = (sig: string) => {
    setSignature(sig);
    setStatus("success");
  };

  const handleError = (err: Error) => {
    setError(err.message);
    setStatus("error");
  };

  const handleTipClick = () => {
    setStatus("pending");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-50 to-white dark:from-zinc-950 dark:to-zinc-900 flex flex-col items-center justify-center p-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <Link href="/" className="text-xl font-bold text-purple-600">
            BuyMeACoffee
          </Link>
        </div>

        {/* Creator Info */}
        <div className="text-center space-y-4">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto flex items-center justify-center shadow-lg">
            <span className="text-5xl">&#9749;</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
              {creator.displayName}
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400">@{creator.username}</p>
          </div>
          {creator.bio && (
            <p className="text-zinc-600 dark:text-zinc-400 max-w-sm mx-auto">
              {creator.bio}
            </p>
          )}
        </div>

        {/* Tip Interface */}
        <div className="bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-lg space-y-6">
          {!publicKey ? (
            <div className="text-center space-y-4">
              <p className="text-zinc-600 dark:text-zinc-400">
                Connect your wallet to send a tip
              </p>
              <div className="flex justify-center">
                <WalletButton />
              </div>
            </div>
          ) : status === "success" ? (
            <div className="space-y-4">
              <TransactionStatus
                status={status}
                signature={signature}
                error={error}
              />
              <button
                onClick={() => {
                  setStatus("idle");
                  setSignature("");
                  setError("");
                }}
                className="w-full py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg
                  hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
              >
                Send Another Tip
              </button>
            </div>
          ) : (
            <>
              <AmountSelector
                selectedAmount={amount}
                onAmountSelect={setAmount}
              />

              <div onClick={handleTipClick}>
                <TipButton
                  creatorWallet={creator.walletAddress}
                  amount={amount}
                  onSuccess={handleSuccess}
                  onError={handleError}
                />
              </div>

              {status !== "idle" && (
                <TransactionStatus
                  status={status}
                  signature={signature}
                  error={error}
                />
              )}
            </>
          )}
        </div>

        {/* Wallet Address */}
        <div className="text-center text-xs text-zinc-500 dark:text-zinc-400">
          <p>Wallet:</p>
          <p className="font-mono">
            {creator.walletAddress.slice(0, 12)}...
            {creator.walletAddress.slice(-12)}
          </p>
        </div>

        {/* Connected Wallet Info */}
        {publicKey && (
          <div className="flex justify-center">
            <WalletButton />
          </div>
        )}
      </div>
    </main>
  );
}
