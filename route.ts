import { NextRequest, NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are all required." }, { status: 400 });
  }

  const supabase = supabaseServer();
  const { error } = await supabase.from("contact_messages").insert({
    name: String(name).trim(),
    email: String(email).trim().toLowerCase(),
    message: String(message).trim(),
  });

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  // Optional next step: trigger a Supabase Edge Function or a service
  // like Resend here to email you when a new message comes in.

  return NextResponse.json({ success: true });
}
