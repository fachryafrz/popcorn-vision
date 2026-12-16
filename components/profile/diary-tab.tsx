"use client";

import React from "react";
import {
  Loader2,
  Calendar,
  History,
  Edit2,
  Trash2,
  Star,
  Search,
  X,
  Check,
} from "lucide-react";
import Link from "next/link";
import { DiaryItem } from "./types";
import { cn } from "@/lib/utils";
import MediaImage from "@/components/media-image";

interface DiaryTabProps {
  diary: DiaryItem[] | undefined;
  isOwner: boolean;
  deletingId: string | null;
  handleDeleteDiary: (diaryId: string) => void;
  setEditingEntry: (entry: DiaryItem) => void;
  isEditMode?: boolean;
  selectedItems?: Set<string>;
  handleToggleSelectItem?: (diaryId: string) => void;
}

export function DiaryTab({
  diary,
  isOwner,
  deletingId,
  handleDeleteDiary,
  setEditingEntry,
  isEditMode = false,
  selectedItems = new Set(),
  handleToggleSelectItem,
}: DiaryTabProps) {
  const [searchQuery, setSearchQuery] = React.useState("");

  if (!diary) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="text-primary h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (diary.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-zinc-900 bg-zinc-900/10 p-8 py-20 text-center">
        <Calendar className="mb-1 h-10 w-10 text-zinc-700" />
        <p className="text-sm font-medium text-zinc-400">
          No watch entries logged yet.
        </p>
      </div>
    );
  }

  // Filter diary entries based on search query
  const filteredDiary = diary.filter((entry) => {
    if (!searchQuery.trim()) return true;
    return entry.title.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Sort diary entries: descending by watchedDate, then TV episodes descending, then added time descending
  const sortedFilteredDiary = [...filteredDiary].sort((a, b) => {
    if (b.watchedDate !== a.watchedDate) {
      return b.watchedDate - a.watchedDate;
    }

    // If same show (TV), sort by season and episode descending
    if (
      a.mediaId === b.mediaId &&
      a.mediaType === "tv" &&
      b.mediaType === "tv"
    ) {
      const aSeason = a.season ?? 0;
      const bSeason = b.season ?? 0;
      if (bSeason !== aSeason) {
        return bSeason - aSeason;
      }
      const aEpisode = a.episode ?? 0;
      const bEpisode = b.episode ?? 0;
      return bEpisode - aEpisode;
    }

    // Fallback: sort by addedAt or _creationTime descending
    const aAdded = a.addedAt ?? a._creationTime ?? 0;
    const bAdded = b.addedAt ?? b._creationTime ?? 0;
    return bAdded - aAdded;
  });

  // Group sorted diary entries by date
  const groups: { [key: string]: DiaryItem[] } = {};
  sortedFilteredDiary.forEach((entry) => {
    const dateKey = new Date(entry.watchedDate).toISOString().split("T")[0];
    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(entry);
  });

  const sortedDateKeys = Object.keys(groups).sort((a, b) => b.localeCompare(a));

  return (
    <div className="space-y-6">
      {/* Search Input Container */}
      <div className="relative max-w-xs">
        <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
        <input
          type="text"
          autoComplete="off"
          placeholder="Search diary by title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-9 w-full rounded-full border border-zinc-800/80 bg-zinc-950/30 pr-8 pl-9 text-xs text-white placeholder-zinc-500 transition-all outline-none focus:border-zinc-700 focus:bg-zinc-950/60"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-zinc-500 hover:bg-zinc-900 hover:text-white"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>

      {filteredDiary.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-3xl border border-zinc-900 bg-zinc-900/10 p-8 py-16 text-center">
          <p className="text-sm font-medium text-zinc-400">
            No entries match &ldquo;{searchQuery}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="text-primary text-xs font-bold hover:underline"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="relative ml-4 space-y-8 border-l border-zinc-800 py-4 pl-6 sm:pl-8">
          {sortedDateKeys.map((dateKey) => {
            const entries = groups[dateKey];
            const dateObj = new Date(entries[0].watchedDate);
            const dateStr = dateObj.toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
              year: "numeric",
            });

            return (
              <div key={dateKey} className="relative space-y-3.5">
                {/* Day Header */}
                <div className="mb-2 flex items-center gap-2">
                  <span className="border-zinc-850 rounded-full border bg-zinc-900 px-2.5 py-1 text-[10px] leading-none font-black tracking-wider text-zinc-500 uppercase shadow-inner">
                    {dateStr}
                  </span>
                  <div className="h-px flex-1 bg-zinc-900/50" />
                </div>

                {/* Watches on same day grouped closely */}
                <div className="space-y-3">
                  {entries.map((entry) => (
                    <div
                      key={entry._id}
                      onClick={(e) => {
                        if (isEditMode && handleToggleSelectItem) {
                          e.preventDefault();
                          e.stopPropagation();
                          handleToggleSelectItem(entry._id);
                        }
                      }}
                      className={cn(
                        "group relative flex items-start gap-4 rounded-2xl border border-zinc-900/50 bg-zinc-900/10 p-4 shadow-md transition-all duration-300",
                        isEditMode
                          ? "cursor-pointer hover:border-zinc-700 hover:bg-zinc-900/40"
                          : "hover:border-zinc-800 hover:bg-zinc-900/30",
                        isEditMode &&
                          selectedItems.has(entry._id) &&
                          "border-primary/50 bg-primary/5",
                      )}
                    >
                      {/* Timeline dot */}
                      <div className="border-primary ring-background absolute top-1/2 left-[-31px] h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 bg-zinc-950 ring-4 sm:left-[-39px]" />

                      {/* Edit Selection Checkbox */}
                      {isEditMode && (
                        <div className="flex shrink-0 items-center self-center">
                          <div
                            className={cn(
                              "flex h-5 w-5 items-center justify-center rounded-md border shadow-md transition-all",
                              selectedItems.has(entry._id)
                                ? "border-primary bg-primary scale-110 text-white"
                                : "border-zinc-700 bg-black/60 text-transparent hover:border-zinc-500",
                            )}
                          >
                            <Check className="h-3.5 w-3.5 stroke-3" />
                          </div>
                        </div>
                      )}

                      {/* Thumbnail poster */}
                      <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 shadow-md">
                        <MediaImage
                          src={
                            entry.posterPath
                              ? `https://image.tmdb.org/t/p/w92${entry.posterPath}`
                              : undefined
                          }
                          alt={entry.title}
                          fallbackType={
                            entry.mediaType === "tv" ? "tv" : "movie"
                          }
                          fallbackClassName="h-5 w-5"
                          className="h-full w-full object-cover"
                        />
                        {entry.rewatch && (
                          <div
                            className="absolute top-1 right-1 flex items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-600/90 p-0.5 text-white shadow"
                            title="Rewatch"
                          >
                            <History className="h-2.5 w-2.5 stroke-[2.5]" />
                          </div>
                        )}
                      </div>

                      {/* Watch Details */}
                      <div className="min-w-0 flex-1 space-y-1.5 text-left">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                          {isEditMode ? (
                            <h3 className="text-sm font-bold text-white">
                              {entry.title}
                            </h3>
                          ) : (
                            <Link href={`/${entry.mediaType}/${entry.mediaId}`} prefetch={false}>
                              <h3 className="cursor-pointer text-sm font-bold text-white hover:underline">
                                {entry.title}
                              </h3>
                            </Link>
                          )}
                          {isOwner && !isEditMode && (
                            <div className="flex items-center gap-1.5 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100">
                              <button
                                type="button"
                                onClick={() => setEditingEntry(entry)}
                                className="cursor-pointer rounded-lg p-1 text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white"
                                title="Edit Watch Log"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteDiary(entry._id)}
                                disabled={deletingId === entry._id}
                                className="animate-in fade-in cursor-pointer rounded-lg p-1 text-zinc-400 transition-colors duration-100 hover:bg-red-950/20 hover:text-red-400 disabled:opacity-50"
                                title="Delete Watch Log"
                              >
                                {deletingId === entry._id ? (
                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                  <Trash2 className="h-3.5 w-3.5" />
                                )}
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="border-zinc-850 rounded-lg border bg-zinc-900 px-2 py-0.5 text-[9px] font-bold tracking-wide text-zinc-400 uppercase">
                            {entry.mediaType} • {entry.releaseYear}
                            {(() => {
                              const type =
                                entry.diaryType ??
                                (entry.season !== undefined &&
                                entry.episode !== undefined
                                  ? "episode"
                                  : entry.season !== undefined
                                    ? "season"
                                    : "tv");
                              if (
                                type === "episode" &&
                                entry.season !== undefined &&
                                entry.episode !== undefined
                              ) {
                                return ` • S${entry.season} E${entry.episode}`;
                              }
                              if (
                                type === "season" &&
                                entry.season !== undefined
                              ) {
                                return ` • Season ${entry.season}`;
                              }
                              return "";
                            })()}
                          </span>
                          {entry.rating && (
                            <div className="flex items-center gap-1 text-[10px] font-black text-yellow-500">
                              <Star className="h-3 w-3 fill-current" />
                              <span>{Number(entry.rating).toFixed(0)}/10</span>
                            </div>
                          )}
                        </div>

                        {entry.review && (
                          <p className="relative mt-2 max-w-2xl rounded-xl border border-zinc-900/80 bg-zinc-950/40 p-2.5 text-xs leading-relaxed whitespace-pre-wrap text-zinc-400 italic">
                            &ldquo;{entry.review}&rdquo;
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
