import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const { full_name, institution, district, state, phone, email, category } = await request.json();
    if (![full_name, institution, district, state, phone, email].every((v) => typeof v === "string" && v.trim())) {
      return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
    }
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) return NextResponse.json({ error: "Registration is not connected yet. Please contact the organisers." }, { status: 503 });

    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const registrationId = `UYA26-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const { error } = await supabase.from("registrations").insert({
      registration_id: registrationId, full_name: full_name.trim(),
      institution: institution.trim(), district: district.trim(), state: state.trim(),
      phone: phone.trim(), email: email.trim().toLowerCase(),
      category: typeof category === "string" ? category.trim() : ""
    });
    if (error) {
      console.error("UYANIS registration error:", error.message);
      return NextResponse.json({ error: "Could not save your registration. Please try again." }, { status: 500 });
    }
    return NextResponse.json({ ok: true, registrationId });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 });
  }
}