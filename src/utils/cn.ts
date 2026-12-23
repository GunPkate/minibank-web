import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Custom names must be listed here. Without this, cn() reads `text-title`
// as a color and drops it when a text color follows.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "caption",
        "body",
        "subtitle",
        "title",
        "page",
        "display-sm",
        "display-md",
        "display-lg",
      ],
      shadow: ["control", "overlay"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
