import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "testimonial_admin_access";
const SESSION_DURATION_SECONDS = 8 * 60 * 60;

function createSignature(password: string, expiresAt: string) {
  return createHmac("sha256", password).update(expiresAt).digest("base64url");
}

function hasValidSession(request: NextRequest, password: string) {
  const value = request.cookies.get(COOKIE_NAME)?.value;
  if (!value) return false;

  const [expiresAt, signature] = value.split(".");
  if (!expiresAt || !signature || !/^\d+$/.test(expiresAt)) return false;
  if (Number(expiresAt) <= Math.floor(Date.now() / 1000)) return false;

  const expected = Buffer.from(createSignature(password, expiresAt));
  const actual = Buffer.from(signature);
  return (
    expected.length === actual.length && timingSafeEqual(expected, actual)
  );
}

function unavailable() {
  return NextResponse.json(
    { error: "Testimonial management is not configured." },
    { status: 503 }
  );
}

export async function GET(request: NextRequest) {
  const password = process.env.TESTIMONIALS_ADMIN_PASSWORD;
  if (!password) return unavailable();
  return NextResponse.json({
    authenticated: hasValidSession(request, password),
  });
}

export async function POST(request: NextRequest) {
  const password = process.env.TESTIMONIALS_ADMIN_PASSWORD;
  if (!password) return unavailable();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const submitted =
    body && typeof body === "object" && "password" in body
      ? body.password
      : undefined;
  if (typeof submitted !== "string" || submitted.length > 256) {
    return NextResponse.json(
      { error: "Please enter the management password." },
      { status: 400 }
    );
  }

  const expected = createHmac("sha256", "testimonial-password-check")
    .update(password)
    .digest();
  const actual = createHmac("sha256", "testimonial-password-check")
    .update(submitted)
    .digest();
  if (!timingSafeEqual(expected, actual)) {
    return NextResponse.json(
      { error: "That password is incorrect." },
      { status: 401 }
    );
  }

  const expiresAt = String(
    Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS
  );
  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(
    COOKIE_NAME,
    `${expiresAt}.${createSignature(password, expiresAt)}`,
    {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_DURATION_SECONDS,
    }
  );
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
