import Link from "next/link";
import { Leaf, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-sand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-6 h-6 text-sand-300" />
              <span className="font-display text-lg font-bold">TAD Agency</span>
            </div>
            <p className="text-sand-300 text-sm leading-relaxed">
              Agence de tourisme d&apos;affaires durable. Séminaires écoresponsables, team building nature et événements sur mesure au cœur du Bassin d&apos;Arcachon.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4 text-white">Liens rapides</h4>
            <div className="flex flex-col gap-2 text-sm text-sand-300">
              <Link href="/services" className="hover:text-white transition-colors">Nos services</Link>
              <Link href="/devis" className="hover:text-white transition-colors">Demander un devis</Link>
              <Link href="/reservation" className="hover:text-white transition-colors">Réserver un créneau</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4 text-white">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-sand-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>Bassin d&apos;Arcachon — Val de Leyre, Nouvelle-Aquitaine</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:contact@tad-agency.fr" className="hover:text-white transition-colors">contact@tad-agency.fr</a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+33500000000" className="hover:text-white transition-colors">05 00 00 00 00</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-forest-700 mt-10 pt-6 text-center text-sm text-sand-300">
          © {new Date().getFullYear()} TAD Agency — Tourisme d&apos;Affaires Durable. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
