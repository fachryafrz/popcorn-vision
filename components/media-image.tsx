"use client";

import { useState } from "react";
import { Film, Tv, User, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import { isPlaceholderImage } from "@/lib/tmdb-image";

export type MediaFallbackType =
  | "movie"
  | "tv"
  | "person"
  | "collection"
  | "media";

const FALLBACK_ICON_MAP = {
  movie: Film,
  media: Film,
  tv: Tv,
  person: User,
  collection: Layers,
} as const;

interface MediaImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackType?: MediaFallbackType;
  fallbackLabel?: string;
  fallbackClassName?: string;
  fallbackContainerClassName?: string;
}

/**
 * Renders a media/person image with a centered Lucide icon placeholder
 * (matching the production-companies style) whenever `src` is missing,
 * points to the default placeholder, or fails to load.
 */
export default function MediaImage({
  src,
  alt,
  className,
  fallbackType = "media",
  fallbackLabel,
  fallbackClassName,
  fallbackContainerClassName,
  onError,
  ...props
}: MediaImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolvedSrc = typeof src === "string" ? src : undefined;
  const isFallback =
    !resolvedSrc ||
    isPlaceholderImage(resolvedSrc) ||
    failedSrc === resolvedSrc;

  if (isFallback) {
    const FallbackIcon = FALLBACK_ICON_MAP[fallbackType];
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col items-center justify-center gap-1.5 bg-zinc-900/70 p-3 text-center select-none",
          fallbackContainerClassName,
        )}
        aria-label={alt || fallbackLabel || undefined}
      >
        <FallbackIcon
          className={cn(
            "h-7 w-7 shrink-0 text-zinc-600 transition-colors",
            fallbackClassName,
          )}
          aria-hidden="true"
        />
        {fallbackLabel && (
          <span className="line-clamp-2 text-[11px] leading-tight font-semibold text-zinc-400">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt ?? ""}
      className={className}
      onError={(e) => {
        setFailedSrc(resolvedSrc);
        onError?.(e);
      }}
      {...props}
    />
  );
}
