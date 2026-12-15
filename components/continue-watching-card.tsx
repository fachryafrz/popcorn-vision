"use client";

import Link from "next/link";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Play, Trash2 } from "lucide-react";
import moment from "moment";
import { toast } from "sonner";
import { useState } from "react";

import { removeGuestWatchProgress } from "@/lib/guest-watch";
import { getStillThumbnailUrl } from "@/lib/tmdb-image";
import MediaImage from "@/components/media-image";

export interface ContinueWatchingItem {
  _id: string;
  mediaId: string;
  mediaType: string;
  title: string;
  posterPath: string;
  backdropPath?: string;
  episodeStillPath?: string;
  season?: number;
  episode?: number;
  updatedAt: number;
}

interface ContinueWatchingCardProps {
  item: ContinueWatchingItem;
  isGuest?: boolean;
  onRemoveSuccess?: () => void;
}

export default function ContinueWatchingCard({
  item,
  isGuest = false,
  onRemoveSuccess,
}: ContinueWatchingCardProps) {
  const removeProgress = useMutation(api.continueWatching.removeProgress);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleRemove = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDeleting(true);
    try {
      if (isGuest) {
        removeGuestWatchProgress(item.mediaId, item.mediaType);
      } else {
        await removeProgress({
          mediaId: item.mediaId,
          mediaType: item.mediaType,
        });
      }
      toast.success(`Removed "${item.title}" from Continue Watching`);
      onRemoveSuccess?.();
    } catch (err) {
      console.error(err);
      toast.error("Failed to remove progress");
    } finally {
      setIsDeleting(false);
    }
  };

  let rawImage = "/logo/v2/popcorn_cropped_transparent.png";

  if (item.mediaType === "tv") {
    // TV Series: Prioritize episode still image (w300), then backdrop, then poster
    const still = item.episodeStillPath || item.backdropPath || item.posterPath;
    if (still) {
      rawImage = getStillThumbnailUrl(still);
    }
  } else {
    // Movie: Prioritize backdrop image, then poster
    const backdrop = item.backdropPath || item.posterPath;
    if (backdrop) {
      rawImage = getStillThumbnailUrl(backdrop);
    }
  }

  const imagePath = rawImage;

  const relativeTime = moment(item.updatedAt).fromNow();

  const queryParams = new URLSearchParams();
  queryParams.set("playTab", "watch");
  if (item.season !== undefined) {
    queryParams.set("season", String(item.season));
  }
  if (item.episode !== undefined) {
    queryParams.set("episode", String(item.episode));
  }
  const href = `/${item.mediaType}/${item.mediaId}?${queryParams.toString()}`;

  return (
    <div className="group relative flex w-full shrink-0 flex-col gap-3 overflow-hidden rounded-2xl transition-all duration-300 md:hover:-translate-y-1">
      {/* Backdrop area (Landscape) */}
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-zinc-800/40 bg-zinc-900">
        <Link
          href={href}
          prefetch={false}
          className="absolute inset-0 z-10 cursor-pointer"
          aria-label={`Continue watching ${item.title}`}
        />

        <MediaImage
          src={imagePath}
          alt={item.title}
          fallbackType={item.mediaType === "tv" ? "tv" : "movie"}
          className="h-full w-full object-cover transition-transform duration-500 md:group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />

        {/* Hover overlay with a Play button */}
        <div className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:flex">
          <div className="shadow-primary/35 bg-primary flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </div>
        </div>

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-3 left-3 z-20 flex gap-2">
          <span className="rounded-full border border-zinc-700/30 bg-black/70 px-2.5 py-0.5 text-[9px] font-extrabold tracking-wider text-zinc-300 uppercase backdrop-blur-md">
            {item.mediaType === "tv" ? "TV Series" : "Movie"}
          </span>
        </div>

        {/* Delete button (trash icon) - z-30 outside <a> so it doesn't trigger NextTopLoader */}
        <button
          type="button"
          onClick={handleRemove}
          disabled={isDeleting}
          className="absolute top-3 right-3 z-30 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-zinc-800/50 bg-black/60 text-zinc-400 backdrop-blur-md transition-colors hover:border-red-800/50 hover:bg-red-950/80 hover:text-red-400 disabled:pointer-events-none disabled:opacity-50"
          title="Remove from Continue Watching"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Info / Metadata */}
      <div className="relative flex flex-col gap-1 px-1">
        <Link
          href={href}
          prefetch={false}
          className="group-hover:text-primary line-clamp-1 text-sm font-semibold text-white transition-colors"
        >
          {item.title}
        </Link>

        {item.mediaType === "tv" && (
          <p className="text-primary text-xs font-bold">
            S{item.season} E{item.episode}
          </p>
        )}

        <p className="text-[10px] font-medium text-zinc-500">
          Watched {relativeTime}
        </p>
      </div>
    </div>
  );
}

