"use client";

import { useState } from "react";
import Link from "next/link";
import { useWallet } from "@solana/wallet-adapter-react";
import { WalletButton } from "@/components/WalletButton";
import { CreatorRegistrationForm } from "@/components/CreatorRegistrationForm";

export default function RegisterPage() {
  const { publicKey } = useWallet();
  const [registeredUsername, setRegisteredUsername] = useState<string | null>(
    null
  );

  if (registeredUsername) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-purple-50 to-white dark:from-zinc-950 dark:to-zinc-900 flex flex-col items-center justify-center p-8">
        <div className="max-w-md w-full text-center space-y-6 bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-lg">
          <div className="text-6xl">&#127881;</div>
          <h1 className="text-3xl font-bold text-green-600">Success!</h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Your creator page has been created.
          </p>
          <div className="p-4 bg-zinc-100 dark:bg-zinc-700 rounded-lg">
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">
              Your page URL:
            </p>
            <p className="font-mono text-purple-600 font-medium">
              /{registeredUsername}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href={`/${registeredUsername}`}
              className="w-full py-3 bg-purple-600 text-white rounded-lg font-semibold
                hover:bg-purple-700 transition-colors"
            >
              View My Page
            </Link>
            <Link
              href="/"
              className="w-full py-3 border border-zinc-300 dark:border-zinc-600 rounded-lg
                hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
            >
              Go Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!publicKey) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-purple-50 to-white dark:from-zinc-950 dark:to-zinc-900 flex flex-col items-center justify-center p-8">
        <div className="max-w-md w-full text-center space-y-6">
          <Link href="/" className="text-xl font-bold text-purple-600">
            BuyMeACoffee
          </Link>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Create Your Page
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Connect your wallet to get started
          </p>
          <div className="flex justify-center">
            <WalletButton />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-50 to-white dark:from-zinc-950 dark:to-zinc-900 flex flex-col items-center justify-center p-8">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center">
          <Link href="/" className="text-xl font-bold text-purple-600">
            BuyMeACoffee
          </Link>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white mt-4">
            Create Your Page
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2">
            Connected: {publicKey.toBase58().slice(0, 8)}...
            {publicKey.toBase58().slice(-8)}
          </p>
        </div>

        <div className="bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-lg">
          <CreatorRegistrationForm onSuccess={setRegisteredUsername} />
        </div>

        <div className="text-center">
          <WalletButton />
        </div>
      </div>
    </main>
  );
}
