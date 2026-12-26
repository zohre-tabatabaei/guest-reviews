import { describe, expect, it } from "vitest";
import { contentSecurityPolicy, createNonce } from "./content-security-policy";

describe("contentSecurityPolicy", () => {
  it("allows scripts only with the nonce", () => {
    const policy = contentSecurityPolicy("abc", false);
    expect(policy).toContain("script-src 'self' 'nonce-abc' 'strict-dynamic'");
    expect(policy).not.toMatch(/script-src[^;]*unsafe-inline/);
    expect(policy).not.toContain("unsafe-eval");
  });

  it("allows eval only in development, where React needs it", () => {
    expect(contentSecurityPolicy("abc", true)).toContain("'unsafe-eval'");
  });

  it("denies by default and opens only what the page uses", () => {
    const policy = contentSecurityPolicy("abc", false);
    expect(policy).toContain("default-src 'none'");
    for (const directive of ["img-src 'self'", "font-src 'self'", "connect-src 'self'", "style-src 'self'"]) {
      expect(policy).toContain(directive);
    }
  });

  it("blocks plugins and framing", () => {
    const policy = contentSecurityPolicy("abc", false);
    expect(policy).toContain("object-src 'none'");
    expect(policy).toContain("frame-ancestors 'none'");
  });
});

describe("createNonce", () => {
  it("is different for every request", () => {
    expect(createNonce()).not.toBe(createNonce());
  });
});
