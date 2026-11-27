// VIEW - Contagem regressiva

import React from "react";
import { Translation } from "../models/i18n";

interface CountdownProps {
  countdown: number;
  t: Translation;
}

export default function Countdown({ countdown, t }: CountdownProps) {
  return (
    <div className="py-6 text-center" role="status" aria-live="polite">
      <div
        key={countdown}
        className="anim-stamp font-display text-[7rem] leading-none font-black text-rust sm:text-[9rem]"
      >
        {countdown}
      </div>
      <p className="mt-2 text-xl text-ink-soft italic">{t.preparingDraw}</p>
    </div>
  );
}
