import { Skeleton } from "@/components/ui/skeleton";

type DashboardSkeletonProps = {
  label: string;
  variant?: "cards" | "table";
};

export function DashboardSkeleton({ label, variant = "table" }: DashboardSkeletonProps) {
  return (
    <div role="status" aria-label={label} className="space-y-4" aria-busy="true">
      <span className="sr-only">{label}</span>
      {variant === "cards" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="space-y-4 rounded-xl border p-6">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-8 w-1/3" />
            </div>
          ))}
        </div>
      ) : null}
      <div className="space-y-3 rounded-xl border p-4" aria-hidden="true">
        <Skeleton className="h-5 w-1/3" />
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="flex gap-4 border-t pt-3">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-4 flex-1" />
          </div>
        ))}
      </div>
    </div>
  );
}
