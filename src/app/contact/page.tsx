"use client";
import { useState } from "react";
import { Send, Mail, Phone, MapPin, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <section className="min-h-[80vh] flex items-center justify-center bg-sand-50">
        <div className="max-w-lg mx-auto text-center px-4 py-20">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-3xl font-display font-bold text-forest-900 mb-3">Message envoyé !</h2>
          <p className="text-forest-700">Nous vous répondons dans les plus brefs délais.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-forest-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-display font-bold">Contact</h1>
          <p className="text-sand-200 mt-2">Une question ? Un projet ? Parlons-en.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <form onSubmit={submit} className="space-y-4">
            <input type="text" required placeholder="Votre nom" value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none" />
            <input type="email" required placeholder="Votre email" value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none" />
            <input type="text" required placeholder="Sujet" value={form.subject}
              onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none" />
            <textarea required rows={5} placeholder="Votre message" value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-forest-200 focus:border-forest-500 focus:ring-2 focus:ring-forest-100 outline-none" />
            <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 py-3">
              <Send className="w-4 h-4" /> Envoyer
            </button>
          </form>

          <div className="space-y-6">
            <div className="flex gap-3">
              <MapPin className="w-5 h-5 text-forest-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-forest-900">Adresse</h3>
                <p className="text-forest-700 text-sm">Bassin d&apos;Arcachon — Val de Leyre<br />Nouvelle-Aquitaine, France</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail className="w-5 h-5 text-forest-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-forest-900">Email</h3>
                <p className="text-forest-700 text-sm">contact@tad-agency.fr</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone className="w-5 h-5 text-forest-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-forest-900">Téléphone</h3>
                <p className="text-forest-700 text-sm">05 00 00 00 00</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
