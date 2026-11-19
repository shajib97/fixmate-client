import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="loading-page">
      <Skeleton className="loading-orbit" />
      <p>Getting things ready...</p>
    </div>
  );
}
