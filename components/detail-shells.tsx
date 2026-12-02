"use client";

import { useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { usePathnameParam } from "@/hooks/use-pathname-param";
import MediaDetailClient from "@/components/media-detail-client";
import PersonDetailClient from "@/components/person-detail-client";
import CompanyDetailClient from "@/components/company-detail-client";
import CollectionDetailClient from "@/components/collection-detail-client";
import ListDetailClient from "@/components/custom-lists/list-detail-client";
import UserProfileClient from "@/components/profile/user-profile-client";
import {
  MediaDetailSkeleton,
  PersonDetailSkeleton,
  CompanyDetailSkeleton,
} from "@/components/skeletons";

interface RouteParamShellProps {
  prefixes: string | string[];
  fallback: ReactNode;
  children: (param: string) => ReactNode;
}

function RouteParamShell({
  prefixes,
  fallback,
  children,
}: RouteParamShellProps) {
  const router = useRouter();
  const { param, isHydrated } = usePathnameParam(prefixes);

  useEffect(() => {
    if (isHydrated && !param) {
      router.replace("/");
    }
  }, [isHydrated, param, router]);

  if (!isHydrated || !param) {
    return <>{fallback}</>;
  }

  return <>{children(param)}</>;
}

export function MovieShell() {
  return (
    <RouteParamShell prefixes="/movie/" fallback={<MediaDetailSkeleton />}>
      {(id) => <MediaDetailClient key={id} mediaType="movie" id={id} />}
    </RouteParamShell>
  );
}

export function TvShell() {
  return (
    <RouteParamShell prefixes="/tv/" fallback={<MediaDetailSkeleton />}>
      {(id) => <MediaDetailClient key={id} mediaType="tv" id={id} />}
    </RouteParamShell>
  );
}

export function PersonShell() {
  return (
    <RouteParamShell prefixes="/person/" fallback={<PersonDetailSkeleton />}>
      {(id) => <PersonDetailClient key={id} id={id} />}
    </RouteParamShell>
  );
}

export function CompanyShell() {
  return (
    <RouteParamShell prefixes="/company/" fallback={<CompanyDetailSkeleton />}>
      {(id) => <CompanyDetailClient key={id} id={id} />}
    </RouteParamShell>
  );
}

export function CollectionShell() {
  return (
    <RouteParamShell prefixes="/collection/" fallback={<MediaDetailSkeleton />}>
      {(id) => <CollectionDetailClient key={id} id={id} />}
    </RouteParamShell>
  );
}

export function ListShell() {
  return (
    <RouteParamShell prefixes="/lists/" fallback={null}>
      {(id) => <ListDetailClient key={id} id={id} />}
    </RouteParamShell>
  );
}

export function UserShell() {
  return (
    <RouteParamShell prefixes={["/user/", "/@"]} fallback={null}>
      {(username) => <UserProfileClient key={username} username={username} />}
    </RouteParamShell>
  );
}
