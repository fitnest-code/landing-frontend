"use client";

import { useState } from "react";
import { formatManat } from "@/features/offers/lib/price";

const COINS_PER_MANAT = 20;

/** Shows what an amount of Coin is worth when paying for a subscription. */
const CoinConverter = ({ title, description }: { title: string; description: string }) => {
  const [coins, setCoins] = useState(1240);

  return (
    <div className="flex flex-col justify-between gap-12 rounded-3xl bg-(image:--fn-panel) p-6 text-heading md:p-10">
      <div className="flex flex-col gap-3">
        <h2 className="text-[1.75rem] leading-[1.2] font-medium text-balance md:text-4xl">{title}</h2>
        <p className="max-w-lg text-base leading-7 text-ink/75 dark:text-white/80">{description}</p>
      </div>
      <div className="flex flex-col gap-6">
        <output htmlFor="coin-amount" className="flex flex-wrap items-baseline gap-x-4 gap-y-1 tabular-nums">
          <span className="text-5xl font-medium text-[#a86f00] dark:text-[#ffd044] md:text-7xl">{formatManat(coins / COINS_PER_MANAT)} ₼</span>
          <span className="text-xl text-ink/75 dark:text-white/80">{coins} Coin</span>
        </output>
        <input
          id="coin-amount"
          type="range"
          min={COINS_PER_MANAT}
          max={2000}
          step={COINS_PER_MANAT}
          value={coins}
          onChange={(event) => setCoins(Number(event.target.value))}
          aria-label="Coin"
          aria-valuetext={`${coins} Coin = ${formatManat(coins / COINS_PER_MANAT)} ₼`}
          className="h-11 w-full cursor-pointer accent-[#e0a100] dark:accent-[#ffd044] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
        />
      </div>
    </div>
  );
};

export default CoinConverter;
