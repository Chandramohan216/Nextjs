import { NextResponse } from "next/server";
import { supabaseServerClient } from "@/lib/supabase";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json(
      { message: "Email and password are required." },
      { status: 400 }
    );
  }

  const { data, error } = await supabaseServerClient.auth.signUp({ email, password });

  if (error) {
    console.error("Supabase signup failed", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Signup successful", data });
}
