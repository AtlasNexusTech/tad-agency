import { Trees, Users, Sparkles, Star, Leaf, Anchor, Compass, Heart } from "lucide-react";
import Link from "next/link";

const offers = [
  {
    icon: Trees,
    title: "Séminaires Durables",
    subtitle: "1 à 2 jours — Clé en main",
    price: "À partir de 150€ HT / personne",
    features: [
      "Hébergement chez nos partenaires locaux (écolodges, hôtels écoresponsables)",
      "Salle de réunion en pleine nature",
      "Restauration locale, bio et de saison",
      "Activités nature encadrées par des guides locaux",
      "Bilan carbone de votre événement inclus",
    ],
  },
  {
    icon: Users,
    title: "Team Building Nature",
    subtitle: "½ journée à 1 journée",
    price: "À partir de 80€ HT / personne",
    features: [
      "Canoë sur la Leyre — descente commentée",
      "Équicoaching avec des professionnels certifiés",
      "Découverte du gemmage (résine de pin des Landes)",
      "Randonnée contée en forêt de la Teste",
      "Atelier de construction de nichoirs",
    ],
  },
  {
    icon: Heart,
    title: "Ateliers RSE & Bien-être",
    subtitle: "½ journée — Formats courts et impactants",
    price: "À partir de 60€ HT / personne",
    features: [
      "Fresque du Climat — atelier collaboratif",
      "Fresque de la Biodiversité",
      "Coaching bien-être et gestion du stress",
      "Yoga en forêt ou sur la plage",
      "Atelier cuisine anti-gaspi avec un chef local",
    ],
  },
  {
    icon: Star,
    title: "Offres Premium",
    subtitle: "Sur mesure — Expériences exclusives",
    price: "Devis personnalisé",
    features: [
      "Séminaire sans voiture (train + vélo + bateau)",
      "Retraite slow leadership (3 jours d'immersion)",
      "Expérience immersion forêt + bassin",
      "Dîner étoilé chez un chef partenaire",
      "Création d'un événement 100% sur mesure",
    ],
  },
];

const extras = [
  { icon: Anchor, title: "Hébergement local", desc: "Écolodges, hôtels de charme, chambres d'hôtes sélectionnés pour leur engagement durable." },
  { icon: Compass, title: "Activités nature", desc: "Balades en pinasse, survol du bassin en ULM, ostréiculture, marche nordique." },
  { icon: Leaf, title: "Transports doux", desc: "Location de vélos électriques, navettes électriques, arrivée en train privilégiée." },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-forest-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-sand-300 uppercase tracking-wider text-sm font-semibold">Nos services</span>
          <h1 className="text-3xl sm:text-5xl font-display font-bold mt-3 mb-4">
            Des expériences professionnelles<br />qui ont du sens
          </h1>
          <p className="text-sand-200 text-lg max-w-2xl">
            Séminaires, team building et événements 100% durables, conçus pour renforcer vos équipes tout en respectant notre territoire.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {offers.map((offer) => (
              <div key={offer.title} className="bg-sand-50 rounded-2xl p-8 border border-forest-50 hover:border-forest-200 hover:shadow-lg transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-forest-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <offer.icon className="w-6 h-6 text-forest-500" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-forest-900">{offer.title}</h3>
                    <p className="text-forest-500 text-sm">{offer.subtitle}</p>
                  </div>
                </div>
                <p className="text-forest-500 font-semibold mb-4">{offer.price}</p>
                <ul className="space-y-2">
                  {offer.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-forest-700 text-sm">
                      <span className="text-forest-500 mt-1">•</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-sand-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-center text-forest-900 mb-10">Services complémentaires</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {extras.map((e) => (
              <div key={e.title} className="text-center p-6">
                <div className="w-14 h-14 bg-forest-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <e.icon className="w-7 h-7 text-forest-500" />
                </div>
                <h3 className="font-display font-bold text-forest-900 mb-2">{e.title}</h3>
                <p className="text-forest-700 text-sm leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-forest-500 text-white py-16 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-display font-bold mb-4">Un projet sur mesure ?</h2>
          <p className="text-sand-200 mb-8">Chaque entreprise est unique. Nous concevons votre événement sur mesure, en fonction de vos objectifs, votre budget et vos valeurs.</p>
          <Link href="/devis" className="btn-primary bg-sand-500 text-forest-900 hover:bg-sand-300 text-lg px-8 py-4 inline-flex">
            Demander un devis personnalisé
          </Link>
        </div>
      </section>
    </>
  );
}
