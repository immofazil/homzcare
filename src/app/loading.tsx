import { HeroSkeleton, ServiceCardSkeleton } from "@/components/skeleton";

export default function RootLoading() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section Skeleton */}
      <HeroSkeleton />

      {/* Services Section Skeleton */}
      <section className="container-x py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ServiceCardSkeleton />
          <ServiceCardSkeleton />
          <ServiceCardSkeleton />
          <ServiceCardSkeleton />
        </div>
      </section>
    </div>
  );
}
