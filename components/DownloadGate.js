"use client";

import { Download } from "lucide-react";
import { useEffect, useState } from "react";

export default function DownloadGate({ downloadHref, fileName, smartlink }) {
  const [secondsRemaining, setSecondsRemaining] = useState(5);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (isReady) {
      return undefined;
    }

    const countdownTimer = window.setInterval(() => {
      setSecondsRemaining((currentSeconds) => {
        if (currentSeconds <= 1) {
          window.clearInterval(countdownTimer);
          setIsReady(true);
          return 0;
        }

        return currentSeconds - 1;
      });
    }, 1000);

    return () => window.clearInterval(countdownTimer);
  }, [isReady]);

  function startDownload() {
    if (!isReady) {
      return;
    }

    window.open(downloadHref, "_blank", "noopener,noreferrer");

    if (smartlink) {
      window.setTimeout(() => {
        window.location.href = smartlink;
      }, 1000);
    }
  }

  return (
    <button
      type="button"
      onClick={startDownload}
      disabled={!isReady}
      className="flex min-h-12 w-full items-center justify-between gap-4 rounded-full bg-white px-5 py-2 text-left text-black transition enabled:hover:bg-zinc-200 disabled:cursor-wait disabled:bg-zinc-800 disabled:text-zinc-500"
      aria-label={isReady ? `Download ${fileName}` : "Download link countdown"}
    >
      <span className="min-w-0 truncate text-base font-semibold">
        {isReady ? fileName : `Securing Link... ${secondsRemaining}s`}
      </span>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
        {isReady ? <Download size={18} strokeWidth={2.25} aria-hidden="true" /> : secondsRemaining}
      </span>
    </button>
  );
}
