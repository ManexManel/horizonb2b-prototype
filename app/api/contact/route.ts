import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Nom et email requis." }, { status: 400 });
    }

    const formspreeId = process.env.FORMSPREE_ID;
    if (!formspreeId) {
      // Fallback: log server-side so no lead is lost even without config
      console.log("[LEAD]", { name, email, phone, ts: new Date().toISOString() });
      return NextResponse.json({ ok: true });
    }

    const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, phone, _subject: `Nouveau lead Horizon B2B — ${name}` }),
    });

    if (!res.ok) {
      const text = await res.text();
      console.error("[FORMSPREE ERROR]", text);
      return NextResponse.json({ error: "Envoi échoué." }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[CONTACT API]", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
