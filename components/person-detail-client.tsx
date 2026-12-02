"use client";

import { useState, useMemo, Suspense, useEffect, useCallback } from "react";
import { TMDBMedia, cleanMediaData, TMDBRawItem } from "@/lib/tmdb";
import {
  getPersonDetails,
  getPersonCredits,
  getCachedPersonDetails,
  getCachedPersonCredits,
} from "@/lib/tmdb-actions";
import { useAuthModalStore } from "@/lib/auth-modal-store";
import { PersonDetailSkeleton, CardSkeleton } from "@/components/skeletons";
import MediaImage from "@/components/media-image";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Film,
  Tv,
  MapPin,
  Award,
  User,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import Card from "@/components/card";
import QuickViewModal from "@/components/quick-view-modal";
import { useQuickViewMediaState } from "@/hooks/use-query-modal-state";
import AuthModal from "@/components/auth-modal";
import moment from "moment";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface TMDBPerson {
  id: number;
  name: string;
  biography: string;
  profile_path: string | null;
  birthday: string | null;
  deathday: string | null;
  place_of_birth: string | null;
  known_for_department: string;
  popularity: number;
}

export interface CreditItem extends TMDBRawItem {
  character?: string;
  job?: string;
  department?: string;
}

export interface PersonCredits {
  cast: CreditItem[];
  crew: CreditItem[];
}

interface PersonDetailClientProps {
  id: string;
  initialPerson?: TMDBPerson | null;
  initialCredits?: PersonCredits | null;
}

type MediaFilter = "all" | "movie" | "tv";
type RoleFilter = "all" | "cast" | "crew";
type SortOption = "popularity" | "release_date" | "vote_average";

export default function PersonDetailClient({
  id,
  initialPerson,
  initialCredits,
}: PersonDetailClientProps) {
  const router = useRouter();
  const {
    open: openAuth,
    isOpen: isAuthOpen,
    close: closeAuth,
  } = useAuthModalStore();

  const cachedPerson = useMemo(() => getCachedPersonDetails(id), [id]);
  const cachedCredits = useMemo(() => getCachedPersonCredits(id), [id]);

  const [person, setPerson] = useState<TMDBPerson | null>(
    () => initialPerson ?? cachedPerson ?? null,
  );
  const [credits, setCredits] = useState<PersonCredits>(
    () => initialCredits ?? cachedCredits ?? { cast: [], crew: [] },
  );
  const [isLoading, setIsLoading] = useState(
    () => !(initialPerson || cachedPerson),
  );
  const [isCreditsLoading, setIsCreditsLoading] = useState(
    () => !(initialCredits || cachedCredits),
  );

  useEffect(() => {
    let cancelled = false;

    const hasInitialPerson = Boolean(
      initialPerson && String(initialPerson.id) === id,
    );
    const resolvedPerson = hasInitialPerson
      ? (initialPerson ?? null)
      : getCachedPersonDetails(id);

    const hasInitialCredits = Boolean(
      initialCredits && (!initialPerson || String(initialPerson.id) === id),
    );
    const resolvedCredits = hasInitialCredits
      ? (initialCredits ?? null)
      : getCachedPersonCredits(id);

    const needsPerson = !resolvedPerson;
    const needsCredits = !resolvedCredits;

    if (!needsPerson && !needsCredits) {
      return;
    }

    Promise.all([
      needsPerson ? getPersonDetails(id) : Promise.resolve(resolvedPerson),
      needsCredits ? getPersonCredits(id) : Promise.resolve(resolvedCredits),
    ])
      .then(([personData, creditsData]) => {
        if (cancelled) return;
        if (!personData) throw new Error("Not found");
        setPerson(personData);
        setCredits(creditsData ?? { cast: [], crew: [] });
      })
      .catch(() => {
        if (!cancelled) router.push("/");
      })
      .finally(() => {
        if (cancelled) return;
        setIsLoading(false);
        setIsCreditsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, router, initialPerson, initialCredits]);


  const [isBioExpanded, setIsBioExpanded] = useState(false);
  const [mediaFilter, setMediaFilter] = useState<MediaFilter>("all");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("popularity");
  const [quickViewMediaRef, setQuickViewMediaRef] = useQuickViewMediaState();

  const quickViewMedia = useMemo<TMDBMedia | null>(() => {
    if (!quickViewMediaRef) return null;
    return {
      id: Number(quickViewMediaRef.id),
      media_type: quickViewMediaRef.media_type,
    } as TMDBMedia;
  }, [quickViewMediaRef]);

  const setQuickViewMedia = useCallback((media: TMDBMedia | null) => {
    if (media) {
      setQuickViewMediaRef({ id: String(media.id), media_type: media.media_type || "movie" });
    } else {
      setQuickViewMediaRef(null);
    }
  }, [setQuickViewMediaRef]);

  // Merge cast & crew details uniquely
  const mergedCredits = useMemo(() => {
    const seen = new Set<string>();
    const list: (TMDBMedia & {
      roleLabel: string;
      isCast: boolean;
      isCrew: boolean;
    })[] = [];

    // Cast Credits
    if (credits?.cast) {
      credits.cast.forEach((item) => {
        const key = `${item.media_type || "movie"}-${item.id}`;
        if (!seen.has(key)) {
          seen.add(key);
          const cleaned = cleanMediaData([item])[0];
          if (cleaned) {
            list.push({
              ...cleaned,
              roleLabel: item.character ? `as ${item.character}` : "Cast",
              isCast: true,
              isCrew: false,
            });
          }
        }
      });
    }

    // Crew Credits
    if (credits?.crew) {
      credits.crew.forEach((item) => {
        const key = `${item.media_type || "movie"}-${item.id}`;
        const existing = list.find((x) => `${x.media_type}-${x.id}` === key);
        if (existing) {
          existing.isCrew = true;
          if (item.job) {
            existing.roleLabel = `${existing.roleLabel} / ${item.job}`;
          }
        } else {
          seen.add(key);
          const cleaned = cleanMediaData([item])[0];
          if (cleaned) {
            list.push({
              ...cleaned,
              roleLabel: item.job || "Crew",
              isCast: false,
              isCrew: true,
            });
          }
        }
      });
    }

    return list;
  }, [credits]);

  // Filter & Sort
  const filteredAndSortedCredits = useMemo(() => {
    let result = [...mergedCredits];

    // Filter by Media Type
    if (mediaFilter !== "all") {
      result = result.filter((item) => item.media_type === mediaFilter);
    }

    // Filter by Role
    if (roleFilter === "cast") {
      result = result.filter((item) => item.isCast);
    } else if (roleFilter === "crew") {
      result = result.filter((item) => item.isCrew);
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "popularity") {
        return b.popularity - a.popularity;
      }
      if (sortBy === "vote_average") {
        return b.vote_average - a.vote_average;
      }
      if (sortBy === "release_date") {
        const dateA = a.release_date ? new Date(a.release_date).getTime() : 0;
        const dateB = b.release_date ? new Date(b.release_date).getTime() : 0;
        return dateB - dateA;
      }
      return 0;
    });

    return result;
  }, [mergedCredits, mediaFilter, roleFilter, sortBy]);

  // Age calculation
  const age = useMemo(() => {
    if (!person?.birthday) return null;
    const birth = moment(person.birthday);
    if (person.deathday) {
      const death = moment(person.deathday);
      return `${death.diff(birth, "years")} (Deceased)`;
    }
    return moment().diff(birth, "years");
  }, [person]);

  if (isLoading) return <PersonDetailSkeleton />;
  if (!person) return null;

  const profileUrl = person.profile_path
    ? `https://image.tmdb.org/t/p/h632${person.profile_path}`
    : "/logo/v2/popcorn_cropped_transparent.png";

  return (
    <main className="bg-background text-foreground min-h-svh pt-24 pb-16 transition-colors duration-300">
      <div className="px-6 sm:px-12 lg:px-20">
        {/* Back Link */}
        <button
          type="button"
          onClick={() => router.back()}
          className="mb-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-xs font-semibold text-zinc-200 backdrop-blur-md transition-colors hover:bg-black/75 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>

        {/* Profile Header Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[280px_1fr] lg:gap-16">
          {/* Left Column: Photo & Details */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <div className="aspect-2/3 w-full max-w-70 overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900 shadow-2xl">
              <MediaImage
                src={profileUrl}
                alt={person.name}
                fallbackType="person"
                fallbackClassName="h-10 w-10"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-8 w-full space-y-4 text-sm text-zinc-300">
              <h3 className="border-zinc-850 border-b pb-2 text-base font-bold text-white">
                Personal Info
              </h3>

              {person.known_for_department && (
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                    Known For
                  </span>
                  <span className="text-zinc-200">
                    {person.known_for_department}
                  </span>
                </div>
              )}

              {person.birthday && (
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                    Birth Date
                  </span>
                  <span className="text-zinc-200">
                    {moment(person.birthday).format("MMM Do, YYYY")}
                    {age && ` (Age ${age})`}
                  </span>
                </div>
              )}

              {person.deathday && (
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                    Day of Death
                  </span>
                  <span className="text-zinc-200">
                    {moment(person.deathday).format("MMM Do, YYYY")}
                  </span>
                </div>
              )}

              {person.place_of_birth && (
                <div className="flex flex-col items-center md:items-start">
                  <span className="block text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                    Place of Birth
                  </span>
                  <span className="mt-0.5 flex items-center gap-1 text-zinc-200">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                    {person.place_of_birth}
                  </span>
                </div>
              )}

              {person.popularity !== undefined && (
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                    Popularity Score
                  </span>
                  <span className="mt-1 flex items-center justify-center gap-1.5 md:justify-start">
                    <Award className="h-4 w-4 text-yellow-500" />
                    <span className="font-bold text-white">
                      {person.popularity.toFixed(1)}
                    </span>
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Bio & Filmography */}
          <div className="flex flex-col gap-8">
            <div>
              <h1 className="bg-linear-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl">
                {person.name}
              </h1>

              {person.biography && (
                <div className="mt-6">
                  <h3 className="mb-2 text-lg font-bold text-white">
                    Biography
                  </h3>
                  <p
                    className={cn(
                      "text-sm leading-relaxed text-zinc-300 transition-all duration-300 sm:text-base",
                      !isBioExpanded &&
                        person.biography.length > 350 &&
                        "line-clamp-4",
                    )}
                  >
                    {person.biography}
                  </p>
                  {person.biography.length > 350 && (
                    <button
                      onClick={() => setIsBioExpanded(!isBioExpanded)}
                      className="mt-2 flex items-center gap-1 text-xs font-bold text-zinc-400 hover:text-white"
                    >
                      {isBioExpanded ? (
                        <>
                          Show Less <ChevronUp className="h-3 w-3" />
                        </>
                      ) : (
                        <>
                          Read Full Bio <ChevronDown className="h-3 w-3" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Filmography Section */}
            <div>
              <div className="mb-6 flex flex-col gap-4 border-b border-zinc-800/80 pb-4 lg:flex-row lg:items-center lg:justify-between">
                <h2 className="text-2xl font-bold tracking-tight text-white">
                  Filmography ({filteredAndSortedCredits.length})
                </h2>

                {/* Filters & Sorting controls */}
                <div className="flex flex-wrap items-center gap-3">
                  {/* Media Type Filter */}
                  <div className="flex items-center gap-1 rounded-xl border border-zinc-800/40 bg-zinc-900/60 p-1">
                    <button
                      onClick={() => setMediaFilter("all")}
                      className={cn(
                        "rounded-lg px-3 py-1 text-xs font-semibold transition-all",
                        mediaFilter === "all"
                          ? "bg-zinc-800 text-white"
                          : "text-zinc-400 hover:text-zinc-200",
                      )}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setMediaFilter("movie")}
                      className={cn(
                        "flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-semibold transition-all",
                        mediaFilter === "movie"
                          ? "bg-zinc-800 text-white"
                          : "text-zinc-400 hover:text-zinc-200",
                      )}
                    >
                      <Film className="h-3 w-3" /> Movies
                    </button>
                    <button
                      onClick={() => setMediaFilter("tv")}
                      className={cn(
                        "flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-semibold transition-all",
                        mediaFilter === "tv"
                          ? "bg-zinc-800 text-white"
                          : "text-zinc-400 hover:text-zinc-200",
                      )}
                    >
                      <Tv className="h-3 w-3" /> TV
                    </button>
                  </div>

                  {/* Role Filter */}
                  <div className="flex items-center gap-1 rounded-xl border border-zinc-800/40 bg-zinc-900/60 p-1">
                    <button
                      onClick={() => setRoleFilter("all")}
                      className={cn(
                        "rounded-lg px-3 py-1 text-xs font-semibold transition-all",
                        roleFilter === "all"
                          ? "bg-zinc-800 text-white"
                          : "text-zinc-400 hover:text-zinc-200",
                      )}
                    >
                      Any Role
                    </button>
                    <button
                      onClick={() => setRoleFilter("cast")}
                      className={cn(
                        "rounded-lg px-3 py-1 text-xs font-semibold transition-all",
                        roleFilter === "cast"
                          ? "bg-zinc-800 text-white"
                          : "text-zinc-400 hover:text-zinc-200",
                      )}
                    >
                      Cast
                    </button>
                    <button
                      onClick={() => setRoleFilter("crew")}
                      className={cn(
                        "rounded-lg px-3 py-1 text-xs font-semibold transition-all",
                        roleFilter === "crew"
                          ? "bg-zinc-800 text-white"
                          : "text-zinc-400 hover:text-zinc-200",
                      )}
                    >
                      Crew
                    </button>
                  </div>

                  {/* Sorting */}
                  <Select
                    value={sortBy}
                    onValueChange={(val) => setSortBy(val as SortOption)}
                  >
                    <SelectTrigger className="h-9 rounded-xl border border-zinc-800/40 bg-zinc-900/60 px-3 text-xs font-semibold text-zinc-300 outline-none hover:text-white">
                      <SelectValue>
                        {sortBy === "popularity" && "Popularity"}
                        {sortBy === "release_date" && "Release Date"}
                        {sortBy === "vote_average" && "Rating"}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border border-zinc-800 bg-zinc-900 text-white shadow-xl">
                      <SelectGroup>
                        <SelectItem
                          value="popularity"
                          className="hover:bg-zinc-850 cursor-pointer rounded-lg px-3 py-2 text-xs text-zinc-300 hover:text-white focus:bg-zinc-800 focus:text-white"
                        >
                          Popularity
                        </SelectItem>
                        <SelectItem
                          value="release_date"
                          className="hover:bg-zinc-850 cursor-pointer rounded-lg px-3 py-2 text-xs text-zinc-300 hover:text-white focus:bg-zinc-800 focus:text-white"
                        >
                          Release Date
                        </SelectItem>
                        <SelectItem
                          value="vote_average"
                          className="hover:bg-zinc-850 cursor-pointer rounded-lg px-3 py-2 text-xs text-zinc-300 hover:text-white focus:bg-zinc-800 focus:text-white"
                        >
                          Rating
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Grid of movies/tv shows */}
              {isCreditsLoading ? (
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="flex flex-col gap-2">
                      <CardSkeleton />
                      <Skeleton className="mx-auto h-3 w-16 rounded" />
                    </div>
                  ))}
                </div>
              ) : filteredAndSortedCredits.length > 0 ? (
                <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {filteredAndSortedCredits.map((item) => (
                    <div
                      key={`${item.media_type}-${item.id}`}
                      className="flex flex-col gap-2"
                    >
                      <Card
                        media={item}
                        onQuickView={setQuickViewMedia}
                        onAuthRequired={openAuth}
                      />
                      {/* Character/Role label */}
                      {item.roleLabel && (
                        <span
                          className="line-clamp-2 px-1 text-center text-[10px] leading-tight text-zinc-500"
                          title={item.roleLabel}
                        >
                          {item.roleLabel}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/20 text-center">
                  <User className="mb-2 h-8 w-8 text-zinc-600" />
                  <p className="text-sm font-semibold text-zinc-400">
                    No media matches the selected filters.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewMedia && (
        <QuickViewModal
          media={quickViewMedia}
          isOpen={!!quickViewMedia}
          onClose={() => setQuickViewMedia(null)}
        />
      )}

      {/* Auth Modal */}
      <Suspense>
        <AuthModal isOpen={isAuthOpen} onClose={closeAuth} />
      </Suspense>
    </main>
  );
}
