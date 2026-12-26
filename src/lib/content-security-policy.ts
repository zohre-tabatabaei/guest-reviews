// Scripts run only when they carry this request's nonce ('strict-dynamic' lets them load the
// page's own chunks). Next.js adds the nonce to its scripts by itself; the layout adds it to ours.
// Styles keep 'unsafe-inline' because a few components set widths and colours in style attributes,
// which a nonce cannot cover; styles cannot run code.
// Everything starts closed (default-src 'none') and each kind of resource the page uses is opened on its own.
export function contentSecurityPolicy(nonce: string, isDev: boolean): string {
  return [
    "default-src 'none'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

export function createNonce(): string {
  return btoa(crypto.randomUUID());
}
