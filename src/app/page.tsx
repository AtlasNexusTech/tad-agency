import Link from "next/link";
import { Leaf, Trees, Anchor, Users, Sparkles, ArrowRight, Star, Shield } from "lucide-react";

const services = [
  { icon: Trees, title: "Séminaires Durables", desc: "1 à 2 jours d'immersion dans un cadre naturel préservé. Hébergement local, activités nature, zéro plastique." },
  { icon: Users, title: "Team Building Nature", desc: "Canoë sur la Leyre, équicoaching, découverte du gemmage. Renforcez la cohésion de vos équipes." },
  { icon: Sparkles, title: "Ateliers RSE", desc: "Fresque du climat, coaching bien-être. Des formats courts et impactants pour vos collaborateurs." },
  { icon: Star, title: "Offres Premium", desc: "Séminaire sans voiture, retraite slow leadership. Des expériences exclusives sur-mesure." },
];

const stats = [
  { value: "175K€", label: "CA Année 1 prévisionnel" },
  { value: "100%", label: "Écoresponsable" },
  { value: "56%", label: "Des entreprises cherchent des événements durables" },
];

const team = [
  { name: "Elizabeth", role: "Fondatrice & CEO", desc: "20 ans d'expérience en développement commercial B2B. Native du Bassin." },
  { name: "David", role: "Co-créateur", desc: "Sylviculteur et expert forêt. Conférencier sur la transition écologique." },
  { name: "Prescillia", role: "Marketing & Stratégie", desc: "KEDGE BS. Responsable visibilité et positionnement." },
  { name: "Jérémie", role: "Développement Commercial", desc: "KEDGE BS. Pilotage des ventes et prospection B2B." },
  { name: "Alexandre", role: "DAF", desc: "KEDGE BS. Gestion financière, comptable et administrative." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-forest-900 via-forest-700 to-forest-500 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE4YzAtMi4yLTEuOC00LTQtNHMtNCAxLjgtNCA0IDEuOCA0IDQgNCA0LTEuOCA0LTR6bS04IDBjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-sand-300/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm flex items-center gap-2">
                <Shield className="w-4 h-4 text-sand-300" />
                <span className="text-sand-200">Bassin d&apos;Arcachon & Val de Leyre</span>
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
              Changeons le monde<br />
              <span className="text-sand-300">du séminaire</span>
            </h1>
            <p className="text-lg sm:text-xl text-sand-200 mb-8 max-w-2xl leading-relaxed">
              Agence de tourisme d&apos;affaires durable. Nous créons des expériences immersives et responsables qui renforcent la cohésion des équipes tout en valorisant le patrimoine naturel et artisanal local.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/devis" className="btn-primary bg-sand-500 text-forest-900 hover:bg-sand-300 flex items-center gap-2 text-lg px-8 py-4">
                Demander un devis <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/services" className="btn-outline border-white/30 text-white hover:bg-white/10 flex items-center gap-2 text-lg px-8 py-4">
                Découvrir nos offres
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white border-b border-forest-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-display font-bold text-forest-500 mb-1">{s.value}</p>
                <p className="text-forest-700 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOTRE VISION */}
      <section className="section-padding bg-sand-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-forest-500 font-semibold uppercase tracking-wider text-sm">Notre vision</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-forest-900 mt-3 mb-6">
                Devenir la référence du tourisme d&apos;affaires durable en Nouvelle-Aquitaine
              </h2>
              <p className="text-forest-700 leading-relaxed mb-4">
                Nous accompagnons les entreprises dans l&apos;organisation de séminaires, team building et événements sur mesure, 100 % durables, en collaborant exclusivement avec des artisans et prestataires locaux.
              </p>
              <p className="text-forest-700 leading-relaxed">
                Notre mission : créer des expériences uniques, respectueuses de l&apos;environnement et génératrices de valeur pour tous les acteurs du territoire.
              </p>
            </div>
            <div className="bg-forest-100 rounded-2xl p-8 text-center">
              <Anchor className="w-16 h-16 text-forest-500 mx-auto mb-4" />
              <p className="text-forest-700 italic text-lg leading-relaxed">
                &ldquo;Lorsqu&apos;il est bien mené, le tourisme peut protéger les trésors naturels et culturels d&apos;un territoire, plutôt que de les détruire.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-forest-500 font-semibold uppercase tracking-wider text-sm">Nos services</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-forest-900 mt-3">
              Des expériences sur mesure, 100% durables
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.title} className="group bg-sand-50 rounded-2xl p-6 hover:shadow-lg hover:bg-forest-50 transition-all duration-300 border border-transparent hover:border-forest-200">
                <div className="w-12 h-12 bg-forest-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-forest-500 group-hover:text-white transition-colors">
                  <s.icon className="w-6 h-6 text-forest-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-bold text-forest-900 mb-2">{s.title}</h3>
                <p className="text-forest-700 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TERRITOIRE */}
      <section className="relative bg-forest-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6">
            Un territoire à fort potentiel
          </h2>
          <p className="text-sand-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Le Bassin d&apos;Arcachon et le Val de Leyre offrent un environnement exceptionnel : forêts, océan, delta de la Leyre. Proximité de Bordeaux et sa LGV (2h de Paris). Un cadre privilégié pour des séminaires à taille humaine, loin des formats standardisés.
          </p>
        </div>
      </section>

      {/* ÉQUIPE */}
      <section className="section-padding bg-sand-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-forest-500 font-semibold uppercase tracking-wider text-sm">L&apos;équipe</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-forest-900 mt-3">
              Une équipe passionnée et engagée
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {team.map((m) => (
              <div key={m.name} className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow border border-forest-50">
                <div className="w-16 h-16 bg-forest-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-display font-bold text-forest-500">{m.name[0]}</span>
                </div>
                <h3 className="font-display font-bold text-forest-900">{m.name}</h3>
                <p className="text-forest-500 text-xs font-semibold uppercase mb-2">{m.role}</p>
                <p className="text-forest-700 text-xs leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-forest-500 to-forest-700 text-white py-16">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">
            Prêt à organiser votre prochain séminaire durable ?
          </h2>
          <p className="text-sand-200 text-lg mb-8">
            Contactez-nous pour un devis personnalisé. Réponse sous 24h.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/devis" className="btn-primary bg-sand-500 text-forest-900 hover:bg-sand-300 text-lg px-8 py-4">
              Demander un devis
            </Link>
            <Link href="/reservation" className="btn-outline border-white/30 text-white hover:bg-white/10 text-lg px-8 py-4">
              Prendre rendez-vous
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
