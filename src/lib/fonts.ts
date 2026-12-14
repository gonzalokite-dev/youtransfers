import { Manrope, Outfit } from "next/font/google";

// Brandbook p.20: Outfit (display: Medium/SemiBold/Bold) and Manrope (text: Regular–Bold).
export const outfit = Outfit({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-outfit", display: "swap" });
export const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-manrope", display: "swap" });
