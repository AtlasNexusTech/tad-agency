import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { company, name, email, phone, eventType, guests, date, duration, budget, message } = body;

    // Store quote in database or send email notification
    // For now, log it and return success
    console.log("📋 Nouveau devis:", { company, name, email, eventType, guests, date, budget });

    // TODO: Send email to contact@tad-agency.fr
    // TODO: Store in database

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Quote error:", err);
    return NextResponse.json({ error: "Erreur lors de l'envoi" }, { status: 500 });
  }
}
