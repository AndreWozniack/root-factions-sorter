// VIEW - Contagem regressiva

import React from "react";
import { Translation } from "../models/i18n";

interface CountdownProps {
  countdown: number;
  t: Translation;
}

export default function Countdown({ countdown, t }: CountdownProps) {
  return (
    <div
      className="rounded-[3px] border-2 border-ink bg-paper-light py-8 text-center shadow-heavy"
      role="status"
      aria-live="polite"
    >
      <div className="anim-deck mx-auto mb-2 inline-block border-2 border-ink bg-paper px-4 py-1 text-xs font-bold tracking-widest text-ink-soft uppercase shadow-heavy-sm">
        {t.preparingDraw}
      </div>
      <div
        key={countdown}
        className="anim-stamp font-display text-[6rem] leading-none font-black text-rust sm:text-[8rem]"
      >
        {countdown}
      </div>
    </div>
  );
}
