export type ApprovalStatus = "pending" | "approved" | "rejected";

export type ManagedService = {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  basePrice: number;
  estimatedDuration: string;
  serviceMode: "Home Visit" | "Shop Drop-off";
  serviceArea: string;
  technicianName: string;
  approvalStatus: ApprovalStatus;
  isAvailable: boolean;
};

export type ManagedServiceList = { items: ManagedService[] };

export function apiError(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}
