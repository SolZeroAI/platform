type UrlConstructorWithCanParse = typeof URL & {
  canParse?: (input: string, base?: string) => boolean
}

export function urlCanParse(input: string, base?: string): boolean {
  // SAFETY: URL.canParse exists on current runtimes. Older URL constructors omit it, so the method stays optional.
  return (URL as UrlConstructorWithCanParse).canParse?.(input, base) === true
}
