"use client";

import { useState } from "react";
import Link from "next/link";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { TMDBMedia } from "@/lib/tmdb";
import { authClient } from "@/lib/auth-client";
import { Star, Plus, Check, Heart, Loader2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useUserLibrary } from "./user-library-provider";
import {
  addToGuestWatchlist,
  removeFromGuestWatchlist,
} from "@/lib/guest-watchlist";
import { toast } from "sonner";
import CountdownDisplay from "@/components/ui/countdown-display";
import { getPosterThumbnailUrl } from "@/lib/tmdb-image";
import MediaImage from "@/components/media-image";

interface CardProps {
  media: TMDBMedia;
  onQuickView: (media: TMDBMedia) => void;
  onAuthRequired: () => void;
}

export default function Card({
  media,
  onQuickView,
  onAuthRequired,
}: CardProps) {
  const session = authClient.useSession();
  const isLoggedIn = !!session.data?.user;
  const [watchlistLoading, setWatchlistLoading] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);

  const { isWatchlisted: checkWatchlisted, isFavorited: checkFavorited } = useUserLibrary();
  
  const isFavorited = checkFavorited(media.id, media.media_type || "movie");

  const addToFavorites = useMutation(api.favorites.addToFavorites);
  const removeFromFavorites = useMutation(api.favorites.removeFromFavorites);

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isLoggedIn) {
      onAuthRequired();
      return;
    }

    setFavoriteLoading(true);
    try {
      const mId = String(media.id);
      const mType = media.media_type || "movie";

      if (isFavorited) {
        await removeFromFavorites({ mediaId: mId, mediaType: mType });
      } else {
        await addToFavorites({
          mediaId: mId,
          mediaType: mType,
          title: media.title || media.name || "",
          posterPath: media.poster_path || "",
          rating: media.vote_average,
          releaseYear: media.release_date
            ? new Date(media.release_date).getFullYear().toString()
            : "N/A",
        });
      }
    } catch (error) {
      console.error("Favorite modification failed:", error);
    } finally {
      setFavoriteLoading(false);
    }
  };

  const isWatchlisted = checkWatchlisted(media.id, media.media_type || "movie");

  const addToWatchlist = useMutation(api.watchlist.addToWatchlist);
  const removeFromWatchlist = useMutation(api.watchlist.removeFromWatchlist);

  const handleWatchlistClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const mId = String(media.id);
    const mType = (media.media_type === "tv" ? "tv" : "movie");

    if (!isLoggedIn) {
      if (isWatchlisted) {
        removeFromGuestWatchlist(mId, mType);
        toast.success(`Removed "${media.title || media.name}" from Watchlist`);
      } else {
        addToGuestWatchlist({
          mediaId: mId,
          mediaType: mType,
          title: media.title || media.name || "",
          posterPath: media.poster_path || "",
          rating: media.vote_average,
          releaseYear: media.release_date
            ? new Date(media.release_date).getFullYear().toString()
            : "N/A",
        });
        toast.success(`Added "${media.title || media.name}" to Watchlist`);
      }
      return;
    }

    setWatchlistLoading(true);
    try {
      if (isWatchlisted) {
        await removeFromWatchlist({ mediaId: mId, mediaType: mType });
        toast.success(`Removed "${media.title || media.name}" from Watchlist`);
      } else {
        await addToWatchlist({
          mediaId: mId,
          mediaType: mType,
          title: media.title || media.name || "",
          posterPath: media.poster_path || "",
          rating: media.vote_average,
          releaseYear: media.release_date
            ? new Date(media.release_date).getFullYear().toString()
            : "N/A",
        });
        toast.success(`Added "${media.title || media.name}" to Watchlist`);
      }
    } catch (error) {
      console.error("Watchlist modification failed:", error);
      toast.error("Failed to update Watchlist");
    } finally {
      setWatchlistLoading(false);
    }
  };

  const posterPath = getPosterThumbnailUrl(media.poster_path);

  const rating = media.vote_average
    ? media.vote_average.toFixed(media.vote_average < 10 ? 1 : 0)
    : "0.0";
  const [now] = useState(() => Date.now());
  const releaseDateStr = media.release_date || media.first_air_date || "";
  const isUpcoming = (() => {
    if (!releaseDateStr) return false;
    const time = new Date(releaseDateStr).getTime();
    return !isNaN(time) && time > now;
  })();
  const releaseYear = releaseDateStr
    ? new Date(releaseDateStr).getFullYear()
    : "N/A";
  const mediaLabel = media.media_type === "tv" ? "TV Series" : "Movie";
  const href = `/${media.media_type || "movie"}/${media.id}`;

  return (
    <div className="group relative flex w-full shrink-0 flex-col gap-3 overflow-hidden transition-all duration-300 md:hover:-translate-y-1">
      {/* Poster area */}
      <div className="relative aspect-2/3 w-full overflow-hidden rounded-2xl border border-zinc-800/40 bg-zinc-900">
        {/* Clickable overlay link */}
        <Link
          href={href}
          prefetch={false}
          className="absolute inset-0 z-10 cursor-pointer"
          aria-label={`View ${media.title || media.name}`}
        />

        {/* Poster image */}
        <MediaImage
          src={posterPath}
          alt={media.title || media.name}
          fallbackType={media.media_type === "tv" ? "tv" : "movie"}
          className="h-full w-full object-cover transition-transform duration-500 md:group-hover:scale-105"
          loading="lazy"
          decoding="async"
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 16vw"
        />

        {/* Backdrop overlay */}
        <div className="pointer-events-none absolute inset-0 z-10 hidden bg-linear-to-t from-black/85 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block" />

        {/* Content badges */}
        <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-zinc-700/30 bg-black/60 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-zinc-300 uppercase backdrop-blur-md">
            {mediaLabel}
          </span>
        </div>

        {/* Floating action buttons on Hover - z-30 so they sit above the overlay Link */}
        <div className="absolute inset-x-0 bottom-4 z-30 hidden translate-y-3 transform justify-center gap-2 px-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:flex">
          {/* Watchlist Button */}
          <Button
            type="button"
            onClick={handleWatchlistClick}
            disabled={watchlistLoading}
            size="icon-sm"
            className={cn(
              "cursor-pointer rounded-full border shadow-lg transition-all hover:scale-105 active:translate-y-px disabled:pointer-events-none",
              isWatchlisted
                ? "border-emerald-500 bg-emerald-600/90 text-white hover:bg-emerald-500"
                : "border-zinc-700 bg-black/60 text-zinc-300 hover:bg-zinc-800 hover:text-white",
            )}
            title={isWatchlisted ? "Remove from Watchlist" : "Add to Watchlist"}
          >
            {watchlistLoading ? (
              <Loader2 className="h-4 w-4 animate-spin text-white" />
            ) : isWatchlisted ? (
              <Check className="h-4 w-4" />
            ) : (
              <Plus className="h-4 w-4" />
            )}
          </Button>

          {/* Quick View Button */}
          <Button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(media);
            }}
            size="icon-sm"
            className="cursor-pointer rounded-full border border-zinc-700 bg-black/60 text-zinc-300 shadow-lg transition-all hover:scale-105 hover:bg-zinc-800 hover:text-white active:translate-y-px disabled:pointer-events-none"
            title="Quick View"
          >
            <Eye className="h-4 w-4" />
          </Button>

          {/* Favorite Toggle Button */}
          <Button
            type="button"
            onClick={handleFavoriteClick}
            disabled={favoriteLoading}
            size="icon-sm"
            className={cn(
              "cursor-pointer rounded-full border shadow-lg transition-all hover:scale-105 active:translate-y-px disabled:pointer-events-none",
              isFavorited
                ? "border-rose-500 bg-rose-600/90 text-white hover:bg-rose-500"
                : "border-zinc-700 bg-black/60 text-zinc-300 hover:bg-zinc-800 hover:text-white",
            )}
            title={isFavorited ? "Remove from Favorites" : "Add to Favorites"}
          >
            {favoriteLoading ? (
              <Loader2 className="h-4 w-4 animate-spin text-white" />
            ) : (
              <Heart className={cn("h-4 w-4", isFavorited && "fill-current")} />
            )}
          </Button>
        </div>
      </div>

      {/* Metadata section */}
      <div className="relative flex flex-col gap-1 px-1">
        <Link
          href={href}
          prefetch={false}
          className="group-hover:text-primary line-clamp-1 text-sm font-semibold text-white transition-colors"
        >
          {media.title || media.name}
        </Link>

        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span>{releaseYear}</span>
          <div className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-current text-yellow-500" />
            <span className="font-semibold text-zinc-200">{rating}</span>
          </div>
        </div>

        {isUpcoming && (
          <div className="pt-0.5">
            <CountdownDisplay
              targetDate={releaseDateStr}
              variant="pill"
              className="w-full justify-center text-[10px] font-semibold py-0.5"
            />
          </div>
        )}
      </div>
    </div>
  );
}

