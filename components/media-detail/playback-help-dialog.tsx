"use client";

import { useState, useRef, useEffect } from "react";
import { HelpCircle, Copy, Check, ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface BrowserFlagEntry {
  browser: string;
  flagUrl: string;
}

const BROWSER_FLAGS: readonly BrowserFlagEntry[] = [
  {
    browser: "Chrome",
    flagUrl: "chrome://flags/#disable-accelerated-video-decode",
  },
  {
    browser: "Brave",
    flagUrl: "brave://flags/#disable-accelerated-video-decode",
  },
  {
    browser: "Edge",
    flagUrl: "edge://flags/#disable-accelerated-video-decode",
  },
];

const DISCUSSION_URL =
  "https://github.com/fachryafrz/popcorn-vision/discussions/253";

export default function PlaybackHelpDialog() {
  const [copiedFlag, setCopiedFlag] = useState<string | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const handleCopyFlag = async (flagUrl: string) => {
    try {
      await navigator.clipboard.writeText(flagUrl);
      setCopiedFlag(flagUrl);
      if (resetTimerRef.current !== null) {
        clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = setTimeout(() => {
        setCopiedFlag(null);
      }, 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <Dialog>
      <DialogTrigger
        render={
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950/70 px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-white focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:outline-none"
          />
        }
      >
        <HelpCircle className="h-3.5 w-3.5 shrink-0 text-primary" />
        <span>Playback skipping?</span>
      </DialogTrigger>

      <DialogContent className="max-w-md rounded-3xl border border-zinc-800 bg-zinc-950 text-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 pr-8 text-lg font-bold text-white">
            <HelpCircle className="h-5 w-5 shrink-0 text-primary" />
            Video Playback Skipping?
          </DialogTitle>
          <DialogDescription className="text-xs leading-relaxed text-zinc-400">
            If embedded video occasionally jumps forward on its own, it may be
            caused by browser hardware video decoding. This is an optional
            browser-side workaround and may not resolve all playback issues.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 text-xs leading-relaxed text-zinc-300">
          <ol className="space-y-3">
            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[11px] font-bold text-white">
                1
              </span>
              <span>
                Keep{" "}
                <strong className="font-semibold text-white">
                  Graphics Acceleration
                </strong>{" "}
                enabled in your browser settings so page scrolling and rendering
                stay smooth.
              </span>
            </li>

            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[11px] font-bold text-white">
                2
              </span>
              <div className="min-w-0 flex-1 space-y-2">
                <p>
                  Copy the flag below for your browser, paste it into the
                  address bar, and disable{" "}
                  <strong className="font-semibold text-white">
                    Hardware-accelerated video decode
                  </strong>
                  :
                </p>

                <div className="space-y-1.5">
                  {BROWSER_FLAGS.map(({ browser, flagUrl }) => {
                    const isCopied = copiedFlag === flagUrl;
                    return (
                      <div
                        key={browser}
                        className="flex items-center justify-between gap-2 rounded-xl border border-zinc-800/90 bg-zinc-900/70 px-3 py-2"
                      >
                        <div className="min-w-0 flex-1">
                          <span className="block text-[10px] font-semibold tracking-wider text-zinc-400 uppercase">
                            {browser}
                          </span>
                          <code className="block truncate font-mono text-[11px] text-zinc-200">
                            {flagUrl}
                          </code>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleCopyFlag(flagUrl)}
                          aria-label={`Copy ${browser} flag URL`}
                          className="shrink-0 rounded-lg text-zinc-400 hover:bg-zinc-800 hover:text-white"
                        >
                          {isCopied ? (
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </li>

            <li className="flex gap-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[11px] font-bold text-white">
                3
              </span>
              <span>Restart your browser and retry playback.</span>
            </li>
          </ol>

          <p className="rounded-xl border border-zinc-800/70 bg-zinc-900/40 px-3 py-2 text-[11px] text-zinc-400">
            Note: Experimental flags may not be available in every browser
            version. Popcorn Vision never modifies your browser settings
            automatically.
          </p>
        </div>

        <DialogFooter className="items-center justify-between gap-2 sm:justify-between">
          <a
            href={DISCUSSION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary underline-offset-4 transition-colors hover:text-primary/80 hover:underline"
          >
            <span>Read full guide</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-xl border-zinc-800 bg-zinc-900 text-xs text-zinc-200 hover:bg-zinc-800 hover:text-white"
              />
            }
          >
            Close
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
