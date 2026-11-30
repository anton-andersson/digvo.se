/** Tiny className joiner – avoids pulling in clsx for a static site. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}
