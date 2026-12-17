import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/** The names we added to the theme, so a later class replaces an earlier one, e.g. `shadow-none` over `shadow-raised`. */
const merge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["mock"],
      radius: ["control", "surface", "pill", "device", "device-screen"],
      container: ["content", "wide", "narrow", "line", "prompt", "headline"],
      shadow: ["raised", "float", "device", "button"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return merge(clsx(inputs))
}
