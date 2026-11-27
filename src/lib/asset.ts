// Prefixes local files with the site's base path. Needed when the site is
// served from a sub-folder (GitHub Pages: /BlackPiano); a no-op otherwise.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset<T extends string | undefined>(src: T): T {
  return (src && src.startsWith("/") ? BASE_PATH + src : src) as T;
}
