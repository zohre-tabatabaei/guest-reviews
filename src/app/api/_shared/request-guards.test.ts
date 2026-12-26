import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { isSameSiteJson, readVisitorId } from "./request-guards";

const URL = "https://example.com/api/reviews/a/helpful";

function post(headers: Record<string, string>) {
  return new NextRequest(URL, { method: "POST", headers });
}

describe("isSameSiteJson", () => {
  it("accepts JSON from the same site", () => {
    expect(isSameSiteJson(post({ "content-type": "application/json", "sec-fetch-site": "same-origin" }))).toBe(true);
  });

  it("refuses requests from another site", () => {
    expect(isSameSiteJson(post({ "content-type": "application/json", "sec-fetch-site": "cross-site" }))).toBe(false);
    expect(isSameSiteJson(post({ "content-type": "application/json", origin: "https://evil.example" }))).toBe(false);
  });

  it("refuses bodies a plain form can send", () => {
    expect(isSameSiteJson(post({ "content-type": "text/plain", "sec-fetch-site": "same-origin" }))).toBe(false);
  });
});

describe("readVisitorId", () => {
  it("accepts only ids in the expected format", () => {
    const id = "123e4567-e89b-42d3-a456-426614174000";
    expect(readVisitorId(post({ cookie: `visitor=${id}` }))).toBe(id);
    expect(readVisitorId(post({ cookie: "visitor=anything" }))).toBeNull();
  });
});
