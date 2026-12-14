import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Keeps the Supabase project from being auto-paused for inactivity by sending
// one lightweight query per request. The response never includes data or error
// details. A query that RLS rejects still counts, because the request reaches Supabase.
export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return NextResponse.json({ ok: false });
  }

  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false },
    });
    const { error } = await supabase
      .from("reservations")
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("[health] supabase query error", error.code);
      return NextResponse.json({ ok: false });
    }

    return NextResponse.json({ ok: true });
  } catch {
    console.error("[health] supabase query threw");
    return NextResponse.json({ ok: false });
  }
}
