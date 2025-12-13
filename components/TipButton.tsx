"use client";

import { FC, useState } from "react";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";
import { transferSOL } from "@/lib/solana/transfer";

interface Props {
  creatorWallet: string;
  amount: number;
  onSuccess: (signature: string) => void;
  onError: (error: Error) => void;
}

export const TipButton: FC<Props> = ({
  creatorWallet,
  amount,
  onSuccess,
  onError,
}) => {
  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();
  const [loading, setLoading] = useState(false);

  const handleTip = async () => {
    if (!publicKey || !sendTransaction) return;

    setLoading(true);
    try {
      const signature = await transferSOL(
        connection,
        publicKey,
        new PublicKey(creatorWallet),
        amount,
        sendTransaction
      );
      onSuccess(signature);
    } catch (error) {
      onError(error as Error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleTip}
      disabled={!publicKey || loading || amount <= 0}
      className="w-full py-4 bg-purple-600 text-white rounded-lg font-semibold
        hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed
        transition-colors cursor-pointer"
    >
      {loading ? "Processing..." : `Send ${amount} SOL`}
    </button>
  );
};
