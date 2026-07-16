import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatTimecode(index: number): string {
  const h = Math.floor(index / 3600);
  const m = Math.floor((index % 3600) / 60);
  const s = index % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
