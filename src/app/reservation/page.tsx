"use client";
import { Calendar, Clock, Video, Phone } from "lucide-react";
import Script from "next/script";

export default function ReservationPage() {
  return (
    <>
      <section className="bg-forest-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-sand-300 uppercase tracking-wider text-sm font-semibold">Réservation</span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold mt-3">
            Prendre rendez-vous
          </h1>
          <p className="text-sand-200 mt-2">
            Choisissez un créneau pour discuter de votre projet avec Elizabeth, notre fondatrice.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { icon: Calendar, title: "1. Choisissez un créneau", desc: "Sélectionnez la date et l'heure qui vous conviennent dans le calendrier ci-dessous." },
              { icon: Video, title: "2. Échangeons", desc: "30 minutes en visio pour comprendre vos besoins et vous proposer les meilleures options." },
              { icon: Clock, title: "3. Recevez votre devis", desc: "Sous 24h après notre appel, vous recevez un devis détaillé et personnalisé." },
            ].map((step, i) => (
              <div key={i} className="text-center p-6">
                <div className="w-14 h-14 bg-forest-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-7 h-7 text-forest-500" />
                </div>
                <h3 className="font-display font-bold text-forest-900 mb-2">{step.title}</h3>
                <p className="text-forest-700 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Calendly Embed */}
          <div className="max-w-3xl mx-auto bg-sand-50 rounded-2xl p-2 shadow-lg border border-forest-100">
            <div className="calendly-inline-widget rounded-xl overflow-hidden"
              data-url="https://calendly.com/tad-agency/30min"
              style={{ minWidth: "320px", height: "700px" }} />
          </div>
        </div>
      </section>

      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="afterInteractive" />

      {/* Stripe Deposit Section */}
      <section className="section-padding bg-forest-900 text-white">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl font-display font-bold mb-4">Prêt à confirmer ?</h2>
          <p className="text-sand-200 mb-8">
            Vous avez déjà reçu votre devis ? Versez un acompte de 30% pour sécuriser votre date.
          </p>
          <a href="/api/stripe/checkout"
            className="btn-primary bg-sand-500 text-forest-900 hover:bg-sand-300 text-lg px-8 py-4 inline-flex items-center gap-2">
            <Phone className="w-5 h-5" /> Verser un acompte (Stripe)
          </a>
        </div>
      </section>
    </>
  );
}
