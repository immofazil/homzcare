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
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[0, 1, 2].map((i) => (
            <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200 space-y-3">
              <Skeleton className="h-6 w-32 rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-4/5 rounded-md" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
