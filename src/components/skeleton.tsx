import React from "react";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  dark?: boolean;
}

export function Skeleton({ className = "", dark = false, ...props }: SkeletonProps) {
  return (
    <div
      className={`${dark ? "skeleton-dark" : "skeleton"} ${className}`}
      aria-hidden="true"
      {...props}
    />
  );
}

/**
 * Hero Section Skeleton (Dark Navy theme matching HomzCare Hero)
 */
export function HeroSkeleton() {
  return (
    <section className="relative overflow-hidden bg-navy text-white min-h-[calc(100vh-65px)] min-h-[calc(100dvh-65px)] flex items-center">
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-navy to-slate-900" />
      <div className="relative container-x py-12 md:py-16 text-white w-full">
        <div className="max-w-3xl space-y-6">
          {/* Kicker */}
          <Skeleton dark className="h-7 w-64 rounded-full" />

          {/* H1 Title Lines */}
          <div className="space-y-3 pt-2">
            <Skeleton dark className="h-12 sm:h-14 lg:h-16 w-11/12 rounded-2xl" />
            <Skeleton dark className="h-12 sm:h-14 lg:h-16 w-3/4 rounded-2xl" />
          </div>

          {/* Subtext Lines */}
          <div className="space-y-2 pt-2">
            <Skeleton dark className="h-5 w-full max-w-xl rounded-lg" />
            <Skeleton dark className="h-5 w-5/6 max-w-lg rounded-lg" />
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3.5 pt-4">
            <Skeleton dark className="h-13 w-48 rounded-xl" />
            <Skeleton dark className="h-13 w-64 rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Service Card Skeleton (for Grids and Carousels)
 */
export function ServiceCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4 shadow-xs">
      <Skeleton className="h-12 w-12 rounded-xl" />
      <Skeleton className="h-6 w-3/4 rounded-lg" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-5/6 rounded-md" />
      </div>
      <div className="pt-2 flex items-center justify-between">
        <Skeleton className="h-4 w-20 rounded-md" />
        <Skeleton className="h-4 w-12 rounded-md" />
      </div>
    </div>
  );
}

/**
 * Editorial Blog Card Skeleton (for /blog index)
 */
export function BlogCardSkeleton() {
  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs flex flex-col h-full">
      <Skeleton className="aspect-[16/10] w-full rounded-none" />
      <div className="p-6 space-y-3.5 flex-1 flex flex-col">
        <Skeleton className="h-4 w-28 rounded-full" />
        <Skeleton className="h-6 w-11/12 rounded-lg" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-4 w-4/5 rounded-md" />
        </div>
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
          <Skeleton className="h-4 w-24 rounded-md" />
          <Skeleton className="h-4 w-20 rounded-md" />
        </div>
      </div>
    </div>
  );
}

/**
 * Blog Article Detail Page Skeleton (for /blog/[slug])
 */
export function BlogArticleSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50/50 pb-16">
      {/* Cinematic Hero Skeleton */}
      <div className="bg-navy text-white min-h-[440px] flex items-end relative overflow-hidden">
        <div className="container-x py-12 w-full space-y-4">
          <Skeleton dark className="h-12 sm:h-14 lg:h-16 w-4/5 rounded-2xl" />
          <Skeleton dark className="h-6 w-3/5 rounded-lg" />
          <div className="flex gap-4 pt-2">
            <Skeleton dark className="h-5 w-32 rounded-md" />
            <Skeleton dark className="h-5 w-24 rounded-md" />
            <Skeleton dark className="h-5 w-20 rounded-md" />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container-x max-w-[1280px] mx-auto pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-10 lg:gap-14">
          <div className="bg-white rounded-none p-6 sm:p-10 border border-slate-100 space-y-6">
            {/* Intro Lead */}
            <div className="space-y-2">
              <Skeleton className="h-5 w-full rounded-none" />
              <Skeleton className="h-5 w-11/12 rounded-none" />
              <Skeleton className="h-5 w-4/5 rounded-none" />
            </div>

            {/* Key Takeaways Box Skeleton */}
            <div className="p-6 sm:p-8 rounded-none border border-slate-200/80 bg-slate-50/40 space-y-3.5">
              <Skeleton className="h-3 w-28 rounded-none" />
              <Skeleton className="h-6 w-48 rounded-none" />
              <Skeleton className="h-4 w-full rounded-none" />
              <Skeleton className="h-4 w-11/12 rounded-none" />
              <Skeleton className="h-4 w-4/5 rounded-none" />
            </div>

            {/* Specs Table Skeleton */}
            <div className="space-y-3 py-2">
              <div className="flex justify-between items-baseline">
                <div className="space-y-1">
                  <Skeleton className="h-3 w-32 rounded-none" />
                  <Skeleton className="h-6 w-56 rounded-none" />
                </div>
                <Skeleton className="h-3 w-24 rounded-none" />
              </div>
              <div className="border border-slate-200 rounded-none bg-white p-4 space-y-3">
                <div className="border-b border-slate-200 pb-2 flex justify-between">
                  <Skeleton className="h-3 w-28 rounded-none" />
                  <Skeleton className="h-3 w-28 rounded-none" />
                </div>
                <div className="divide-y divide-slate-100">
                  <div className="py-2.5 flex justify-between">
                    <Skeleton className="h-4 w-40 rounded-none" />
                    <Skeleton className="h-4 w-32 rounded-none" />
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <Skeleton className="h-4 w-44 rounded-none" />
                    <Skeleton className="h-4 w-36 rounded-none" />
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <Skeleton className="h-4 w-36 rounded-none" />
                    <Skeleton className="h-4 w-28 rounded-none" />
                  </div>
                </div>
              </div>
            </div>

            {/* Article Sections */}
            <div className="space-y-4 pt-4">
              <Skeleton className="h-8 w-3/4 rounded-none" />
              <Skeleton className="h-4 w-full rounded-none" />
              <Skeleton className="h-4 w-full rounded-none" />
              <Skeleton className="h-4 w-5/6 rounded-none" />
            </div>
          </div>

          {/* Sticky Sidebar Skeleton */}
          <div className="hidden lg:block space-y-6 w-[300px]">
            <div className="bg-white rounded-none p-6 border border-slate-200 space-y-3">
              <Skeleton className="h-4 w-28 rounded-none" />
              <Skeleton className="h-9 w-full rounded-none" />
              <Skeleton className="h-9 w-full rounded-none" />
              <Skeleton className="h-9 w-full rounded-none" />
            </div>
            <div className="bg-[#102a50]/[0.04] rounded-none p-6 border border-slate-900/10 space-y-3">
              <Skeleton className="h-3 w-24 rounded-none" />
              <Skeleton className="h-6 w-3/4 rounded-none" />
              <Skeleton className="h-10 w-full rounded-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Service Detail Page Skeleton (for /services/[slug])
 */
export function ServiceDetailSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50/50 pb-16">
      {/* Service Hero */}
      <div className="bg-navy text-white py-16">
        <div className="container-x max-w-5xl space-y-4">
          <Skeleton dark className="h-6 w-36 rounded-full" />
          <Skeleton dark className="h-12 sm:h-14 w-3/4 rounded-2xl" />
          <Skeleton dark className="h-6 w-1/2 rounded-lg" />
        </div>
      </div>

      <div className="container-x max-w-5xl mx-auto pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 bg-white rounded-3xl p-8 border border-slate-100 space-y-6">
            <Skeleton className="h-8 w-1/2 rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-3/4 rounded-md" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <Skeleton className="h-28 rounded-2xl" />
              <Skeleton className="h-28 rounded-2xl" />
            </div>
          </div>

          <div className="lg:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 space-y-4">
            <Skeleton className="h-6 w-40 rounded-lg" />
            <Skeleton className="h-10 w-full rounded-xl" />
            <Skeleton className="h-10 w-full rounded-xl" />
            <Skeleton className="h-24 w-full rounded-xl" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
