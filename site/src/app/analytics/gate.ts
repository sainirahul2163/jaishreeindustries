"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHash, timingSafeEqual } from "node:crypto";

const COOKIE = "jsi_analytics";

/** Derived from the password so the cookie never contains it. */
function expectedToken() {
  const pw = process.env.ANALYTICS_PASSWORD;
  if (!pw) return null;
  return createHash("sha256").update(`jsi:${pw}`).digest("hex");
}

export async function isUnlocked() {
  const expected = expectedToken();
  // No password configured — the page shows its own setup notice instead.
  if (!expected) return false;
  const got = (await cookies()).get(COOKIE)?.value;
  if (!got || got.length !== expected.length) return false;
  try {
    return timingSafeEqual(Buffer.from(got), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function unlock(formData: FormData) {
  const supplied = String(formData.get("password") ?? "");
  const pw = process.env.ANALYTICS_PASSWORD;

  if (!pw || supplied !== pw) {
    redirect("/analytics?e=1");
  }

  (await cookies()).set(COOKIE, expectedToken()!, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/analytics",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/analytics");
}

export async function lock() {
  (await cookies()).delete(COOKIE);
  redirect("/analytics");
}
