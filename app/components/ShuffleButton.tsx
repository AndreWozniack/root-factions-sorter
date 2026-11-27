// VIEW - Botão de sortear (fixo no rodapé no celular)

import React from "react";
import { Translation } from "../models/i18n";

interface ShuffleButtonProps {
  isShuffling: boolean;
  onClick: () => void;
  t: Translation;
}

export default function ShuffleButton({
  isShuffling,
  onClick,
  t,
}: ShuffleButtonProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-ink bg-paper/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:static sm:border-0 sm:bg-transparent sm:p-0">
      <button
        type="button"
        onClick={onClick}
        disabled={isShuffling}
        className="font-display mx-auto block min-h-16 w-full max-w-xl rounded-[3px] border-2 border-ink bg-rust px-8 text-2xl font-black tracking-wider text-paper-light uppercase shadow-heavy transition-transform active:translate-x-[5px] active:translate-y-[5px] active:shadow-none disabled:cursor-not-allowed disabled:bg-ink-soft sm:hover:-translate-x-px sm:hover:-translate-y-px"
      >
        {isShuffling ? t.shuffling : t.shuffleButton}
      </button>
    </div>
  );
}
