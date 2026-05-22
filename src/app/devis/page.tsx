"use client";
import { useState } from "react";
import { Calendar, Users, MapPin, Clock, Send, CheckCircle, Sparkles } from "lucide-react";
import Link from "next/link";

type FormData = {
  company: string;
  name: string;
  email: string;
  phone: string;
  eventType: string;
  guests: string;
  date: string;
  duration: string;
  budget: string;
  message: string;
};

const eventTypes = [
  "Séminaire d'entreprise",
  "Team building",
  "Atelier RSE / Bien-être",
  "Offre Premium / Sur mesure",
  "Incentive / Récompense",
  "Autre",
];

const durations = ["½ journée", "1 journée", "2 jours", "3 jours", "À définir"];
const budgets = ["< 3 000€", "3 000€ - 6 000€", "6 000€ - 12 000€", "12 000€ - 25 000€", "> 25 000€"];

export default function DevisPage() {
  const [form, setForm] = useState<FormData>({
    company: "", name: "", email: "", phone: "",
    eventType: "", guests: "", date: "", duration: "", budget: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const update = (field: keyof FormData, value: string) => setForm(f => ({ ...f, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section className="min-h-[80vh] flex items-center justify-center bg-sand-50">
        <div className="max-w-lg mx-auto text-center px-4 py-20">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-3xl font-display font-bold text-forest-900 mb-3">Devis reçu !</h2>
          <p className="text-forest-700 mb-6">
            Merci {form.name}. Notre équipe analyse votre demande et vous répond sous <strong>24h</strong> avec un devis personnalisé.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/reservation" className="btn-primary flex items-center gap-2 justify-center">
              <Calendar className="w-4 h-4" /> Prendre un rendez-vous
            </Link>
            <Link href="/" className="btn-outline">Retour à l&apos;accueil</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-forest-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-sand-300 uppercase tracking-wider text-sm font-semibold">Devis</span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold mt-3">
            Demander un devis personnalisé
          </h1>
          <p className="text-sand-200 mt-2">Remplissez le formulaire ci-dessous. Réponse garantie sous 24h.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Company & Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-forest-700 font-semibold mb-1 text-sm">Entreprise *</label>
                <input type="text" required value={form.company} onChange={e => update("company", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none transition-all"
                  placeholder="Nom de votre entreprise" />
              </div>
              <div>
                <label className="block text-forest-700 font-semibold mb-1 text-sm">Votre nom *</label>
                <input type="text" required value={form.name} onChange={e => update("name", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none transition-all"
                  placeholder="Prénom et nom" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-forest-700 font-semibold mb-1 text-sm">Email *</label>
                <input type="email" required value={form.email} onChange={e => update("email", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none transition-all"
                  placeholder="vous@entreprise.fr" />
              </div>
              <div>
                <label className="block text-forest-700 font-semibold mb-1 text-sm">Téléphone</label>
                <input type="tel" value={form.phone} onChange={e => update("phone", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none transition-all"
                  placeholder="06 00 00 00 00" />
              </div>
            </div>

            {/* Event details */}
            <div className="bg-sand-50 rounded-2xl p-6 space-y-4">
              <h3 className="font-display font-bold text-forest-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-forest-500" /> Détails de l&apos;événement
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-forest-700 font-semibold mb-1 text-sm">Type d&apos;événement *</label>
                  <select required value={form.eventType} onChange={e => update("eventType", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none bg-white transition-all">
                    <option value="">Sélectionnez...</option>
                    {eventTypes.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-forest-700 font-semibold mb-1 text-sm flex items-center gap-1">
                    <Users className="w-4 h-4" /> Nombre de participants *
                  </label>
                  <input type="number" required value={form.guests} onChange={e => update("guests", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none bg-white transition-all"
                    placeholder="Ex: 25" min="5" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-forest-700 font-semibold mb-1 text-sm flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> Date souhaitée
                  </label>
                  <input type="date" value={form.date} onChange={e => update("date", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none bg-white transition-all" />
                </div>
                <div>
                  <label className="block text-forest-700 font-semibold mb-1 text-sm flex items-center gap-1">
                    <Clock className="w-4 h-4" /> Durée
                  </label>
                  <select value={form.duration} onChange={e => update("duration", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none bg-white transition-all">
                    <option value="">Sélectionnez...</option>
                    {durations.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-forest-700 font-semibold mb-1 text-sm">Budget estimé</label>
                <select value={form.budget} onChange={e => update("budget", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none bg-white transition-all">
                  <option value="">Sélectionnez...</option>
                  {budgets.map(b => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-forest-700 font-semibold mb-1 text-sm">Message / Besoins spécifiques</label>
                <textarea value={form.message} onChange={e => update("message", e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none bg-white transition-all"
                  placeholder="Décrivez votre projet, vos attentes, vos contraintes éventuelles..." />
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? (
                <>Envoi en cours...</>
              ) : (
                <><Send className="w-5 h-5" /> Envoyer la demande de devis</>
              )}
            </button>
            <p className="text-center text-forest-500 text-xs">
              Vos données sont confidentielles et ne seront jamais partagées.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
