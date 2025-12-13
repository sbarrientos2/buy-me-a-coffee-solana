"use client";

import { FC, useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";

interface Props {
  onSuccess: (username: string) => void;
}

export const CreatorRegistrationForm: FC<Props> = ({ onSuccess }) => {
  const { publicKey } = useWallet();
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!publicKey) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/creators", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.toLowerCase(),
          displayName: displayName || username,
          bio,
          walletAddress: publicKey.toBase58(),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to register");
      }

      onSuccess(username.toLowerCase());
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="username"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
        >
          Username *
        </label>
        <div className="flex items-center">
          <span className="px-3 py-2 bg-zinc-100 dark:bg-zinc-800 border border-r-0 border-zinc-300 dark:border-zinc-600 rounded-l-lg text-zinc-500">
            yoursite.com/
          </span>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase())}
            placeholder="username"
            required
            pattern="[a-z0-9_]{3,20}"
            className="flex-1 px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-r-lg
              bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white
              focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>
        <p className="mt-1 text-xs text-zinc-500">
          3-20 lowercase letters, numbers, or underscores
        </p>
      </div>

      <div>
        <label
          htmlFor="displayName"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
        >
          Display Name
        </label>
        <input
          id="displayName"
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Your Name"
          className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg
            bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white
            focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
        />
      </div>

      <div>
        <label
          htmlFor="bio"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2"
        >
          Bio
        </label>
        <textarea
          id="bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell supporters about yourself..."
          rows={3}
          className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg
            bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white resize-none
            focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
        />
      </div>

      {error && (
        <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400 rounded-lg text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading || !username}
        className="w-full py-3 bg-purple-600 text-white rounded-lg font-semibold
          hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed
          transition-colors cursor-pointer"
      >
        {loading ? "Creating..." : "Create My Page"}
      </button>
    </form>
  );
};
