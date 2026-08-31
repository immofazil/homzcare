import { Skeleton } from "@/components/skeleton";

export default function ContactLoading() {
  return (
    <div className="min-h-screen bg-slate-50/50">
      <section className="bg-navy text-white py-16">
        <div className="container-x max-w-4xl mx-auto text-center space-y-4">
          <Skeleton dark className="h-6 w-36 mx-auto rounded-full" />
          <Skeleton dark className="h-10 sm:h-12 w-3/4 mx-auto rounded-xl" />
          <Skeleton dark className="h-5 w-full max-w-md mx-auto rounded-md" />
        </div>
      </section>

      <section className="container-x py-14">
        <div className="grid lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          {/* Contact Details Skeleton */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3">
              <Skeleton className="h-6 w-32 rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-4/5 rounded-md" />
            </div>
            <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3">
              <Skeleton className="h-6 w-28 rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
            </div>
          </div>

          {/* Form Skeleton */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-200 space-y-4">
            <Skeleton className="h-7 w-48 rounded-lg" />
            <Skeleton className="h-11 w-full rounded-xl" />
            <Skeleton className="h-11 w-full rounded-xl" />
            <Skeleton className="h-11 w-full rounded-xl" />
            <Skeleton className="h-28 w-full rounded-xl" />
            <Skeleton className="h-13 w-full rounded-xl" />
          </div>
        </div>
      </section>
    </div>
  );
}
