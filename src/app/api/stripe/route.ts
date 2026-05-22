import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

export async function GET() {
  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [{
        price_data: {
          currency: "eur",
          product_data: {
            name: "Acompte TAD Agency — Séminaire / Événement",
            description: "Acompte 30% pour réservation de date.",
          },
          unit_amount: 50000,
        },
        quantity: 1,
      }],
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/contact?payment=success`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/reservation?payment=cancel`,
    });

    return NextResponse.redirect(session.url || "/reservation");
  } catch (err: any) {
    console.error("Stripe error:", err.message);
    return NextResponse.json(
      { error: "Paiement non disponible — configurer Stripe" },
      { status: 503 }
    );
  }
}
