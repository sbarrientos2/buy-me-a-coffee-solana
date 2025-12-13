"use client";

import { FC, useState } from "react";

interface Props {
  selectedAmount: number;
  onAmountSelect: (amount: number) => void;
}

const PRESET_AMOUNTS = [0.1, 0.5, 1];

export const AmountSelector: FC<Props> = ({
  selectedAmount,
  onAmountSelect,
}) => {
  const [customAmount, setCustomAmount] = useState<string>("");
  const [isCustom, setIsCustom] = useState(false);

  const handlePresetClick = (amount: number) => {
    setIsCustom(false);
    setCustomAmount("");
    onAmountSelect(amount);
  };

  const handleCustomChange = (value: string) => {
    setCustomAmount(value);
    setIsCustom(true);
    const parsed = parseFloat(value);
    if (!isNaN(parsed) && parsed > 0) {
      onAmountSelect(parsed);
    }
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
        Select Amount
      </label>
      <div className="flex gap-3">
        {PRESET_AMOUNTS.map((amount) => (
          <button
            key={amount}
            type="button"
            onClick={() => handlePresetClick(amount)}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors cursor-pointer
              ${
                selectedAmount === amount && !isCustom
                  ? "bg-purple-600 text-white"
                  : "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white"
              }`}
          >
            {amount} SOL
          </button>
        ))}
      </div>
      <div>
        <input
          type="number"
          placeholder="Custom amount (SOL)"
          value={customAmount}
          onChange={(e) => handleCustomChange(e.target.value)}
          onFocus={() => setIsCustom(true)}
          min="0.01"
          step="0.01"
          className={`w-full px-4 py-3 rounded-lg border transition-colors
            ${
              isCustom && customAmount
                ? "border-purple-500 ring-2 ring-purple-500/20"
                : "border-zinc-300 dark:border-zinc-600"
            }
            bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white
            placeholder-zinc-400 dark:placeholder-zinc-500
            focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20`}
        />
      </div>
    </div>
  );
};
