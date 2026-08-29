import { Skeleton, ServiceCardSkeleton } from "@/components/skeleton";

export default function ServicesLoading() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Services Header Banner Skeleton */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container-x max-w-4xl mx-auto text-center space-y-4">
          <Skeleton dark className="h-6 w-48 mx-auto rounded-full" />
          <Skeleton dark className="h-10 sm:h-12 w-3/4 mx-auto rounded-xl" />
          <Skeleton dark className="h-5 w-full max-w-xl mx-auto rounded-md" />
        </div>
      </section>

      {/* Services Grid Skeleton */}
      <section className="container-x py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ServiceCardSkeleton />
          <ServiceCardSkeleton />
          <ServiceCardSkeleton />
          <ServiceCardSkeleton />
          <ServiceCardSkeleton />
          <ServiceCardSkeleton />
        </div>
      </section>
    </div>
  );
}
