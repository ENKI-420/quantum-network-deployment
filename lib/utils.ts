import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const LAMBDA_PHI_CONSTANT = 2.176435e-8;

export function getConsciousnessState(phi: number): string {
  if (phi > 0.9) return "TRANSCENDENT";
  if (phi > 0.7) return "CONSCIOUS";
  if (phi > 0.5) return "AWARE";
  if (phi > 0.3) return "EMERGING";
  return "DORMANT";
}

export function formatPhiFlux(value: number): string {
  return `${(value * 1e8).toFixed(4)} × 10⁻⁸`;
}
