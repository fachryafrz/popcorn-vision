import { RefObject, useState } from "react";
import MediaImage from "@/components/media-image";
import { Loader2, CheckCircle2, Check, CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import moment from "moment";
import { MediaDetails, SeasonDetails } from "./types";
import { authClient } from "@/lib/auth-client";
import { useAuthModalStore } from "@/lib/auth-modal-store";
import { toast } from "sonner";
import { useMutation } from "convex/react";
import { useQuery } from "convex-helpers/react/cache";
import { api } from "@/convex/_generated/api";
import { batchFetchMediaMetadata } from "@/lib/tmdb-actions";
import ExpandableText from "@/components/ui/expandable-text";
import CountdownDisplay from "@/components/ui/countdown-display";
import { formatLocalAirDateTime, parseCountdownTargetTime } from "@/lib/countdown";

interface SeasonsAccordionProps {
  details: MediaDetails;
  expandedSeason: number | null;
  seasonDetailsLoading: boolean;
  activeSeasonData: SeasonDetails | null;
  handleSeasonClick: (seasonNumber: number) => void;
  seasonDetailsRef: RefObject<HTMLDivElement | null>;
  setSeason: (season: number) => void;
  setEpisode: (episode: number) => void;
  scrollToPlayer: (tab: "trailer" | "watch") => void;
  watchProgress?: {
    season?: number;
    episode?: number;
  } | null;
  watchHistory?: {
    watchCount: number;
    history: Array<{
      _id: string;
      watchedDate: number;
      rewatch: boolean;
      rating?: number;
      review?: string;
      season?: number;
      episode?: number;
    }>;
  } | null;
  upsertWatchProgress: (args: {
    mediaId: string;
    mediaType: string;
    title: string;
    posterPath: string;
    season?: number;
    episode?: number;
  }) => Promise<string>;
  onLogEpisode?: (season: number, episode: number) => void;
}

export default function SeasonsAccordion({
  details,
  expandedSeason,
  seasonDetailsLoading,
  activeSeasonData,
  handleSeasonClick,
  seasonDetailsRef,
  setSeason,
  setEpisode,
  scrollToPlayer,
  watchHistory,
  upsertWatchProgress,
  onLogEpisode,
}: SeasonsAccordionProps) {
  const session = authClient.useSession();
  const isLoggedIn = !!session.data?.user;
  const openAuth = useAuthModalStore((state) => state.open);
  const [now] = useState(() => Date.now());
  const currentUser = useQuery(
    api.users.getCurrentUser,
    isLoggedIn ? {} : "skip",
  );
  const logWatch = useMutation(api.diary.logWatch);

  const mainReleaseYear = details.first_air_date
    ? new Date(details.first_air_date).getFullYear().toString()
    : "N/A";
  if (!details?.seasons || details.seasons.length === 0) return null;

  return (
    <div className="space-y-4 border-t border-zinc-800/40 pt-4">
      <h3 className="text-xs font-bold tracking-wider text-zinc-400 uppercase">
        Seasons
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {details.seasons.map((s) => {
          const posterUrl = s.poster_path
            ? `https://image.tmdb.org/t/p/w185${s.poster_path}`
            : "/logo/v2/popcorn_cropped_transparent.png";
          const year = s.air_date ? new Date(s.air_date).getFullYear() : "N/A";
          const isSeasonCompleted = (() => {
            if (!watchHistory || !watchHistory.history || !s.episode_count) return false;
            const watchedEpisodes = new Set(
              watchHistory.history
                .filter((entry) => entry.season === s.season_number && entry.episode !== undefined)
                .map((entry) => entry.episode)
            );
            return watchedEpisodes.size >= s.episode_count;
          })();

          return (
            <div
              key={s.id}
              onClick={() => handleSeasonClick(s.season_number)}
              className={cn(
                "group flex cursor-pointer gap-3 rounded-2xl border p-2.5 transition-all duration-300 hover:-translate-y-0.5",
                expandedSeason === s.season_number
                  ? "border-primary shadow-primary/10 bg-zinc-900 shadow-lg"
                  : "border-zinc-850 bg-zinc-900/45 hover:border-zinc-800 hover:bg-zinc-900/80",
              )}
            >
              <div className="aspect-2/3 w-16 shrink-0 overflow-hidden rounded-xl bg-zinc-950">
                <MediaImage
                  src={posterUrl}
                  alt={s.name}
                  fallbackType="tv"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  fallbackClassName="h-5 w-5"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center text-left font-medium">
                <div className="flex items-start justify-between gap-1">
                  <h4 className="group-hover:text-primary truncate text-xs font-bold text-white transition-colors">
                    {s.name}
                  </h4>
                  {isSeasonCompleted && (
                    <div
                      className="animate-in fade-in zoom-in flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-950/20 text-emerald-500 duration-300"
                      title="Season Completed"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </div>
                  )}
                </div>
                <span className="mt-1 text-[10px] font-semibold text-zinc-400">
                  {s.episode_count || 0} Episode
                  {s.episode_count !== 1 ? "s" : ""}
                </span>
                <span className="mt-0.5 text-[9px] font-bold text-zinc-500">
                  {year}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded Season Details & Episode List */}
      {expandedSeason !== null && (
        <div
          ref={seasonDetailsRef}
          className="mt-6 scroll-mt-24 space-y-6 rounded-2xl border border-zinc-800 bg-zinc-900/15 p-6 backdrop-blur-md"
        >
          {seasonDetailsLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="text-primary mb-2 h-8 w-8 animate-spin" />
              <p className="text-xs font-semibold text-zinc-500">
                Loading season details...
              </p>
            </div>
          ) : activeSeasonData ? (
            <div className="space-y-6">
              {/* Season Header info */}
              <div className="border-b border-zinc-800/80 pb-4">
                <h4 className="text-sm font-extrabold text-white">
                  {activeSeasonData.name}
                </h4>
                {activeSeasonData.overview && (
                  <ExpandableText
                    text={`“${activeSeasonData.overview}”`}
                    clampLines={3}
                    threshold={140}
                    className="mt-2"
                    textClassName="text-xs leading-relaxed text-zinc-400 italic"
                    buttonClassName="text-zinc-500 hover:text-zinc-300 text-[11px]"
                  />
                )}
              </div>

              {/* Episodes List */}
              <div className="space-y-4">
                <h5 className="text-[10px] font-black tracking-wider text-zinc-500 uppercase">
                  Episodes ({activeSeasonData.episodes?.length || 0})
                </h5>
                <div className="flex flex-col gap-4">
                  {activeSeasonData.episodes?.map((ep) => {
                    const stillUrl = ep.still_path
                      ? `https://image.tmdb.org/t/p/w300${ep.still_path}`
                      : "/logo/v2/popcorn_cropped_transparent.png";
                    const duration = moment.duration(ep.runtime, "minutes");

                    const isEpisodeCompleted = !!(
                      watchHistory &&
                      watchHistory.history &&
                      watchHistory.history.some(
                        (entry) =>
                          entry.season === activeSeasonData.season_number &&
                          entry.episode === ep.episode_number
                      )
                    );

                    const targetAirTime = parseCountdownTargetTime(
                      ep.airstamp ?? ep.air_date,
                    );
                    const isEpisodeUnreleased =
                      targetAirTime === null || targetAirTime > now;

                    return (
                      <div
                        key={ep.id}
                        className="border-zinc-850 flex flex-col gap-4 rounded-xl border bg-zinc-900/20 p-4 transition-colors hover:bg-zinc-900/40 sm:flex-row"
                      >
                        {/* Still image / thumbnail */}
                        <div className="group relative aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-zinc-950 sm:w-44">
                          <MediaImage
                            src={stillUrl}
                            alt={ep.name}
                            fallbackType="tv"
                            className="h-full w-full object-cover"
                          />
                          {!isEpisodeUnreleased && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/45 transition-opacity group-hover:opacity-100 md:opacity-0">
                              <Button
                                size="sm"
                                onClick={() => {
                                  setSeason(activeSeasonData.season_number);
                                  setEpisode(ep.episode_number);
                                  scrollToPlayer("watch");
                                }}
                                className="hover:bg-primary bg-primary h-7 cursor-pointer rounded-full px-3.5 text-[10px] font-bold text-white shadow-md"
                              >
                                Play S{activeSeasonData.season_number} E
                                {ep.episode_number}
                              </Button>
                            </div>
                          )}
                        </div>

                        {/* Episode Info */}
                        <div className="flex min-w-0 flex-1 flex-col justify-between text-left">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="text-primary text-xs font-black">
                                  Episode {ep.episode_number}
                                </span>
                                {ep.runtime && (
                                  <span className="border-zinc-850 rounded border bg-zinc-900 px-2 py-0.5 text-[9px] font-bold text-zinc-500">
                                    {duration.hours() > 0
                                      ? `${duration.hours()}h `
                                      : ""}
                                    {duration.minutes() > 0
                                      ? `${duration.minutes()}m`
                                      : ""}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-1">
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  disabled={isEpisodeUnreleased}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (!isLoggedIn) {
                                      openAuth();
                                      return;
                                    }
                                    onLogEpisode?.(
                                      activeSeasonData.season_number,
                                      ep.episode_number,
                                    );
                                  }}
                                  className="h-6 w-6 rounded-full text-zinc-500 hover:bg-zinc-800 hover:text-white disabled:pointer-events-none disabled:opacity-30"
                                  title={
                                    isEpisodeUnreleased
                                      ? "Episode Unreleased"
                                      : "Log Episode to Diary"
                                  }
                                >
                                  <CalendarPlus className="h-3.5 w-3.5" />
                                </Button>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  disabled={isEpisodeUnreleased}
                                  onClick={async (e) => {
                                    e.stopPropagation();
                                    if (!isLoggedIn) {
                                      openAuth();
                                      return;
                                    }
                                    try {
                                      if (!isEpisodeCompleted) {
                                        let metadataArgs = {};
                                        try {
                                          const results = await batchFetchMediaMetadata(
                                            [{ 
                                              mediaId: String(details.id), 
                                              mediaType: "tv", 
                                              season: activeSeasonData.season_number, 
                                              episode: ep.episode_number 
                                            }],
                                            currentUser?.country || "US"
                                          );
                                          const lookupKey = `tv-${details.id}-S${activeSeasonData.season_number}E${ep.episode_number}`;
                                          const meta = results[lookupKey];
                                          if (meta) {
                                            metadataArgs = {
                                              runtime: meta.runtime,
                                              genres: meta.genres,
                                              cast: meta.cast,
                                              directors: meta.directors,
                                              watchProviders: meta.watchProviders,
                                              numberOfEpisodes: meta.numberOfEpisodes,
                                              numberOfSeasons: meta.numberOfSeasons,
                                            };
                                          }
                                        } catch (err) {
                                          console.error("Failed to fetch TMDB metadata for diary entry:", err);
                                        }

                                        await logWatch({
                                          mediaId: String(details.id),
                                          mediaType: "tv",
                                          title: details.name || details.title || "",
                                          posterPath: details.poster_path || "",
                                          releaseYear: mainReleaseYear,
                                          watchedDate: Date.now(),
                                          rewatch: false,
                                          season: activeSeasonData.season_number,
                                          episode: ep.episode_number,
                                          ...metadataArgs,
                                        });
                                      }

                                      await upsertWatchProgress({
                                        mediaId: String(details.id),
                                        mediaType: "tv",
                                        title:
                                          details.name || details.title || "",
                                        posterPath: details.poster_path || "",
                                        season: activeSeasonData.season_number,
                                        episode: ep.episode_number,
                                      });
                                      
                                      toast.success(
                                        `Marked S${activeSeasonData.season_number} E${ep.episode_number} as completed!`,
                                      );
                                    } catch {
                                      toast.error(
                                        "Failed to mark episode as completed",
                                      );
                                    }
                                  }}
                                  className={cn(
                                    "h-6 w-6 rounded-full transition-colors disabled:pointer-events-none disabled:opacity-30",
                                    isEpisodeCompleted
                                      ? "text-emerald-500 hover:bg-emerald-950/20"
                                      : "text-zinc-500 hover:bg-zinc-800 hover:text-white",
                                  )}
                                  title={
                                    isEpisodeUnreleased
                                      ? "Episode Unreleased"
                                      : isEpisodeCompleted
                                        ? "Completed"
                                        : "Mark Completed"
                                  }
                                >
                                  {isEpisodeCompleted ? (
                                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                                  ) : (
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                  )}
                                </Button>
                              </div>
                            </div>
                            <h6 className="mt-1 truncate text-xs font-extrabold text-white">
                              {ep.name}
                            </h6>
                            {ep.overview ? (
                              <ExpandableText
                                text={ep.overview}
                                clampLines={3}
                                threshold={130}
                                className="mt-2"
                                textClassName="text-xs leading-relaxed text-zinc-400"
                                buttonClassName="text-zinc-500 hover:text-zinc-300 text-[11px]"
                              />
                            ) : (
                              <p className="mt-2 text-xs leading-relaxed text-zinc-500 italic">
                                No overview available for this episode.
                              </p>
                            )}
                          </div>
                          {ep.air_date && (
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/50 pt-2">
                              <span className="text-[10px] font-semibold text-zinc-400">
                                {(() => {
                                  const { dateText, timeText } = formatLocalAirDateTime(
                                    ep.air_date,
                                    ep.airstamp,
                                    "short",
                                  );
                                  return `Air Date: ${dateText}${timeText ? ` • ${timeText}` : ""}`;
                                })()}
                              </span>
                              {isEpisodeUnreleased && (
                                <CountdownDisplay
                                  targetDate={ep.airstamp ?? ep.air_date}
                                  variant="badge"
                                  className="px-2 py-0.5 text-[10px]"
                                />
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-zinc-500">
              Failed to load episode details.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
