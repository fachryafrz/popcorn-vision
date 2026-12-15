"use client";

import { useEffect, useRef, useState } from "react";
import { TMDBMedia, ALL_GENRES } from "@/lib/tmdb";
import { authClient } from "@/lib/auth-client";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Play, Plus, Check, Star, Heart, Loader2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useUserLibrary } from "./user-library-provider";
import {
  addToGuestWatchlist,
  removeFromGuestWatchlist,
} from "@/lib/guest-watchlist";
import { toast } from "sonner";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import Link from "next/link";
import { STORAGE_KEYS } from "@/lib/constants";


import {
  getHeroDesktopBackdropUrl,
  getHeroMobileBackdropUrl,
  getPosterThumbnailUrl,
  getLogoUrl,
  isPlaceholderImage,
} from "@/lib/tmdb-image";
import MediaImage from "@/components/media-image";

interface HeroProps {
  items: TMDBMedia[];
  onQuickView: (media: TMDBMedia) => void;
  onAuthRequired: () => void;
}

interface HeroSlideProps {
  media: TMDBMedia;
  onQuickView: (media: TMDBMedia) => void;
  onAuthRequired: () => void;
  isFirstSlide?: boolean;
}

// Subcomponent to optimize watchlist queries without re-rendering Swiper container
function HeroSlide({
  media,
  onQuickView,
  onAuthRequired,
  isFirstSlide = false,
}: HeroSlideProps) {
  const session = authClient.useSession();

  const isLoggedIn = !!session.data?.user;
  const [watchlistLoading, setWatchlistLoading] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);

  const { isWatchlisted: checkWatchlisted, isFavorited: checkFavorited } = useUserLibrary();

  const isFavorited = checkFavorited(media.id, media.media_type || "movie");

  const addToFavorites = useMutation(api.favorites.addToFavorites);
  const removeFromFavorites = useMutation(api.favorites.removeFromFavorites);

  const handleFavoriteToggle = async (e: React.MouseEvent) => {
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
    } catch (err) {
      console.error("Favorite toggle failed:", err);
    } finally {
      setFavoriteLoading(false);
    }
  };

  const isWatchlisted = checkWatchlisted(media.id, media.media_type || "movie");

  const addToWatchlist = useMutation(api.watchlist.addToWatchlist);
  const removeFromWatchlist = useMutation(api.watchlist.removeFromWatchlist);

  const handleWatchlistToggle = async (e: React.MouseEvent) => {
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
    } catch (err) {
      console.error("Watchlist toggle failed:", err);
      toast.error("Failed to update Watchlist");
    } finally {
      setWatchlistLoading(false);
    }
  };

  const backdropUrl = getHeroDesktopBackdropUrl(media.backdrop_path);
  const mobileBackdropUrl = getHeroMobileBackdropUrl(
    media.textless_poster_path,
    media.poster_path,
  );
  const posterUrl = getPosterThumbnailUrl(media.poster_path);
  const logoUrl = getLogoUrl(media.logo_path);
  const logoError = failedLogoUrl === logoUrl;

  const releaseYear = media.release_date
    ? new Date(media.release_date).getFullYear()
    : "N/A";
  const genres = (media.genre_ids || [])
    .map((id) => ({ id, name: ALL_GENRES[id] }))
    .filter((g): g is { id: number; name: string } => Boolean(g.name))
    .slice(0, 3);
  const rating = media.vote_average
    ? media.vote_average.toFixed(media.vote_average < 10 ? 1 : 0)
    : "0.0";
  const mediaLabel = media.media_type === "tv" ? "TV Series" : "Movie";

  return (
    <div className="relative flex h-full w-full items-end px-6 pb-16 sm:px-16 sm:pb-24 md:px-20">
      {/* Responsive Backdrop using semantic picture with art-direction */}
      {isPlaceholderImage(backdropUrl) ? (
        <div className="pointer-events-none absolute inset-0 select-none">
          <MediaImage
            src={backdropUrl}
            alt={media.title || media.name || "Hero backdrop"}
            className="h-full w-full object-cover object-center"
          />
        </div>
      ) : (
        <picture className="pointer-events-none absolute inset-0 select-none">
          <source
            media="(max-width: 639px)"
            srcSet={mobileBackdropUrl}
          />
          <img
            src={backdropUrl}
            alt={media.title || media.name || "Hero backdrop"}
            fetchPriority={isFirstSlide ? "high" : "low"}
            loading={isFirstSlide ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-700"
          />
        </picture>
      )}

      {/* Black-out Overlay Gradient */}
      <div className="absolute inset-0 z-10 bg-linear-to-t from-zinc-950 via-zinc-950/45 to-black/10" />
      <div className="absolute inset-0 z-10 hidden bg-linear-to-r from-zinc-950/80 via-transparent to-transparent md:block" />

      {/* Slide Content */}
      <div className="relative z-20 flex w-full flex-col items-end gap-8 md:flex-row md:gap-10">
        <div
          onClick={() => onQuickView(media)}
          className="hidden h-76 w-52 shrink-0 transform cursor-pointer overflow-hidden rounded-2xl border border-zinc-700/30 shadow-2xl shadow-black/85 transition-all duration-300 hover:scale-102 lg:block"
        >
          <MediaImage
            src={posterUrl}
            alt={media.title || media.name}
            loading={isFirstSlide ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col items-start gap-4 text-left">
          {genres.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <Link
                  key={genre.id}
                  href={`/search?mode=discover&type=${media.media_type || "movie"}&genre=${genre.id}`}
                  prefetch={false}
                  className="hover:border-primary/50 hover:bg-primary/15 rounded-xl border border-zinc-800/80 bg-zinc-900/60 px-3 py-1 text-xs font-semibold text-zinc-300 backdrop-blur-sm transition-colors hover:text-white"
                >
                  {genre.name}
                </Link>
              ))}
            </div>
          )}

          {media.logo_path && !logoError ? (
            <div className="relative mb-2 flex h-16 max-w-[85%] items-center sm:h-20 md:h-24 lg:h-28">
              <img
                src={logoUrl}
                alt={media.title || media.name}
                loading={isFirstSlide ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-auto object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] filter"
                onError={() => setFailedLogoUrl(logoUrl)}
              />
            </div>
          ) : (
            <h1 className="line-clamp-2 text-3xl leading-tight font-black tracking-tight text-white drop-shadow-md sm:text-4xl md:text-5xl lg:text-6xl">
              {media.title || media.name}
            </h1>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <span className="border-primary/40 bg-primary/90 rounded-full border px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">
              {mediaLabel}
            </span>
            <div className="flex items-center gap-1.5 rounded-full border border-zinc-700/50 bg-zinc-900/80 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Star className="h-4 w-4 fill-current text-yellow-400" />
              <span>{rating}</span>
            </div>
            <span className="text-sm font-medium text-zinc-400">
              {releaseYear}
            </span>
          </div>

          <p className="line-clamp-3 max-w-2xl text-sm leading-relaxed text-zinc-300 drop-shadow md:text-base">
            {media.overview}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href={`/${media.media_type || "movie"}/${media.id}?playTab=watch`}
              prefetch={false}
              className="hover:bg-primary bg-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white transition-all hover:scale-105 active:scale-98 sm:px-8 sm:py-4 sm:text-base"
            >
              <Play className="h-5 w-5 fill-current" />
              Play
            </Link>

            <Link
              href={`/${media.media_type || "movie"}/${media.id}`}
              prefetch={false}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-zinc-700 bg-black/40 px-5 py-3.5 text-sm font-semibold text-zinc-300 backdrop-blur-sm transition-all hover:scale-105 hover:bg-zinc-900 hover:text-white active:scale-98 sm:px-6 sm:py-4 sm:text-base"
            >
              <Info className="h-5 w-5" />
              <span className="hidden sm:inline">More Info</span>
            </Link>


            <Button
              onClick={handleWatchlistToggle}
              disabled={watchlistLoading}
              className={cn(
                "max-w-9 aspect-square! shrink-0 cursor-pointer rounded-full border p-3.5 text-sm font-semibold transition-all hover:scale-105 active:scale-98 disabled:opacity-50 sm:px-6 sm:py-6 sm:text-base",
                isWatchlisted
                  ? "border-emerald-500 bg-emerald-600 text-white hover:bg-emerald-500"
                  : "border-zinc-700 bg-black/40 text-zinc-300 hover:bg-zinc-900 hover:text-white",
              )}
            >
              <span className="flex items-center gap-1.5">
                {watchlistLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : isWatchlisted ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <Plus className="h-5 w-5" />
                )}
              </span>
            </Button>

            <Button
              onClick={handleFavoriteToggle}
              disabled={favoriteLoading}
              className={cn(
                "max-w-9 shrink-0 cursor-pointer rounded-full border p-3.5 text-sm font-semibold transition-all hover:scale-105 active:scale-98 disabled:opacity-50 sm:px-6 sm:py-6 sm:text-base",
                isFavorited
                  ? "border-rose-500 bg-rose-600 text-white hover:bg-rose-500"
                  : "border-zinc-700 bg-black/40 text-zinc-300 hover:bg-zinc-900 hover:text-white",
              )}
            >
              <span className="flex items-center gap-1.5">
                {favoriteLoading ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <Heart
                    className={cn("h-5 w-5", isFavorited && "fill-current")}
                  />
                )}
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero({
  items,
  onQuickView,
  onAuthRequired,
}: HeroProps) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const swiperRef = useRef<SwiperType | null>(null);

  const [initialIndex] = useState(() => {
    if (typeof window !== "undefined") {
      const saved =
        sessionStorage.getItem(STORAGE_KEYS.HERO_ACTIVE_INDEX) ||
        sessionStorage.getItem(STORAGE_KEYS.LEGACY_HERO_ACTIVE_INDEX);
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed < (items?.length || 0)) {
          return parsed;
        }
      }
    }
    return 0;
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) return;

      const activeEl = document.activeElement;
      if (
        activeEl instanceof HTMLElement &&
        (activeEl.isContentEditable ||
          activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.tagName === "SELECT")
      ) {
        return;
      }

      if (
        document.querySelector(
          '[role="dialog"], [aria-modal="true"], [role="menu"]',
        )
      ) {
        return;
      }

      const heroEl = heroRef.current;
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      if (rect.bottom <= 100 || rect.top >= window.innerHeight) return;

      const swiper = swiperRef.current;
      if (!swiper || swiper.destroyed) return;

      e.preventDefault();
      if (e.key === "ArrowLeft") {
        swiper.slidePrev();
      } else {
        swiper.slideNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (!items || items.length === 0) return null;

  return (
    <div
      ref={heroRef}
      className="relative h-[90svh] w-full overflow-hidden bg-zinc-950 select-none sm:h-svh"
    >
      <Swiper
        initialSlide={initialIndex}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          if (initialIndex > 0) {
            swiper.slideToLoop(initialIndex, 0);
          }
        }}
        onSlideChange={(swiper) => {
          sessionStorage.setItem(
            STORAGE_KEYS.HERO_ACTIVE_INDEX,
            String(swiper.realIndex),
          );
          sessionStorage.removeItem(STORAGE_KEYS.LEGACY_HERO_ACTIVE_INDEX);
        }}
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        pagination={{ clickable: true }}
        autoplay={{ delay: 8000, disableOnInteraction: false }}
        loop
        className="swiper-hero h-full w-full"
      >
        {items.map((media, index) => (
          <SwiperSlide
            key={`${media.media_type}-${media.id}`}
            className="h-full w-full"
          >
            <HeroSlide
              media={media}
              isFirstSlide={index === initialIndex}
              onQuickView={onQuickView}
              onAuthRequired={onAuthRequired}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom styles to match theme */}
      <style jsx global>{`
        .swiper-hero .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.4) !important;
          width: 8px;
          height: 8px;
          transition: all 0.3s ease;
        }
        .swiper-hero .swiper-pagination-bullet-active {
          background: var(--primary) !important;
          width: 24px;
          border-radius: 4px;
        }
        .swiper-hero .swiper-pagination {
          bottom: 24px !important;
        }
      `}</style>
    </div>
  );
}
