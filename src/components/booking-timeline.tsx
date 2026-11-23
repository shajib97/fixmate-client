import { statusLabels, type BookingStatus } from "@/components/booking-status-badge";

type TimelineStatus = BookingStatus | "paid";
type StatusChange = { status: TimelineStatus; changedAt: string };

const steps = ["requested", "accepted", "in-progress", "completed", "paid"] as const;
const labels = { ...statusLabels, paid: "Paid" };
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Dhaka",
});

export function BookingTimeline({
  status,
  paymentStatus,
  statusHistory = [],
}: {
  status: BookingStatus;
  paymentStatus: "paid" | "unpaid";
  statusHistory?: StatusChange[];
}) {
  const currentStep = status === "rejected" || status === "cancelled"
    ? 0
    : steps.indexOf(paymentStatus === "paid" ? "paid" : status);

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold">Job timeline</h3>
      <ol className="grid grid-cols-5 gap-1" aria-label="Booking progress">
        {steps.map((step, index) => {
          const change = statusHistory.find((entry) => entry.status === step);
          const reached = index <= currentStep;
          return (
            <li key={step} className="min-w-0 text-center">
              <div className={`mx-auto mb-1 h-2.5 w-2.5 rounded-full ${reached ? "bg-emerald-600" : "bg-slate-300"}`} />
              <span className={`block text-[11px] leading-tight ${reached ? "font-semibold" : "text-muted-foreground"}`}>{labels[step]}</span>
              {change && <time className="mt-1 block text-[10px] leading-tight text-muted-foreground" dateTime={change.changedAt}>{dateFormat.format(new Date(change.changedAt))}</time>}
            </li>
          );
        })}
      </ol>
      {(status === "rejected" || status === "cancelled") && (
        <p className="text-xs text-muted-foreground">
          {labels[status]}
          {statusHistory.find((entry) => entry.status === status)?.changedAt && (
            <> · {dateFormat.format(new Date(statusHistory.find((entry) => entry.status === status)!.changedAt))}</>
          )}
        </p>
      )}
    </div>
  );
}
