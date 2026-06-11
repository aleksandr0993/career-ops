import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function gradeColor(grade: string): string {
  switch (grade) {
    case "A":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "B":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "C":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "D":
      return "bg-orange-100 text-orange-800 border-orange-200";
    case "F":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

export function verdictLabel(verdict: string): string {
  const labels: Record<string, string> = {
    apply_now: "Apply now",
    apply_after_edits: "Apply after edits",
    maybe: "Maybe",
    skip: "Skip",
  };
  return labels[verdict] ?? verdict;
}
