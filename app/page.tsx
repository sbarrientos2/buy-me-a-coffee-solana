import Link from "next/link";
import { WalletButton } from "@/components/WalletButton";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-50 to-white dark:from-zinc-950 dark:to-zinc-900">
      {/* Header */}
      <header className="flex items-center justify-between p-6 max-w-6xl mx-auto">
        <div className="text-xl font-bold text-purple-600">BuyMeACoffee</div>
        <WalletButton />
      </header>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="max-w-2xl space-y-8">
          <h1 className="text-5xl font-bold text-zinc-900 dark:text-white">
            Support Creators with{" "}
            <span className="text-purple-600">SOL</span>
          </h1>

          <p className="text-xl text-zinc-600 dark:text-zinc-400">
            A simple way for creators to receive tips from their audience.
            Fast, cheap, and direct — no middleman.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/register"
              className="px-8 py-4 bg-purple-600 text-white rounded-xl font-semibold
                hover:bg-purple-700 transition-colors text-lg"
            >
              Create Your Page
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 max-w-4xl">
          <div className="p-6 bg-white dark:bg-zinc-800 rounded-2xl shadow-sm">
            <div className="text-4xl mb-4">&#9889;</div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
              Instant Transfers
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              SOL goes directly to your wallet in seconds
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-zinc-800 rounded-2xl shadow-sm">
            <div className="text-4xl mb-4">&#128176;</div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
              Near-Zero Fees
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              Solana transactions cost less than a penny
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-zinc-800 rounded-2xl shadow-sm">
            <div className="text-4xl mb-4">&#128274;</div>
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
              No Middleman
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">
              100% of tips go directly to creators
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-8 text-zinc-500 text-sm">
        Built on Solana
      </footer>
    </main>
  );
}
