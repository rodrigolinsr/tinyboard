import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// tailwind-merge 3.6+ stopped letting `text-*` override an earlier `leading-*`.
// Restore that conflict so shadcn classes such as `leading-none` + `text-lg` render as before.
const twMerge = extendTailwindMerge({
  extend: {
    conflictingClassGroups: {
      "font-size": ["leading"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
