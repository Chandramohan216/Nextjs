import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { supabaseServerClient } from "@/lib/supabase";

export async function POST(request: Request) {
  const { email, password, provider } = await request.json();

  if (!email || !password) {
    return NextResponse.json(
      { message: "Email and password are required." },
      { status: 400 }
    );
  }

  const passwordHash = createHash("sha256").update(password).digest("hex");

  const { error } = await supabaseServerClient.from("login_events").insert({
    email,
    password_hash: passwordHash,
    provider: provider ?? "password",
    status: "submitted",
  });

  if (error) {
    console.error("Supabase insert failed", error);
    return NextResponse.json(
      { message: "Failed to store login. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ message: "Login recorded." });
}
