export const jobTypes = [
  { value: "cargo-van", label: "Cargo van driver" },
  { value: "courier", label: "Courier" },
  { value: "last-mile", label: "Last-mile" },
  { value: "owner-operator", label: "Owner-operator" },
] as const;

export type JobType = (typeof jobTypes)[number]["value"];

export const usStates = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
  "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
  "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
  "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
  "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY", "DC",
] as const;

export function jobTypeLabel(value: string): string {
  return jobTypes.find((item) => item.value === value)?.label ?? value;
}

export function isJobType(value: string): value is JobType {
  return jobTypes.some((item) => item.value === value);
}
