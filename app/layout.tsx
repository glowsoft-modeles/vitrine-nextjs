import type { Metadata } from "next";
import Link from "next/link";
import { contact, site } from "../contenu";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.nom} — ${site.accroche}`,
  description: site.description,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <header className="entete">
          <div className="conteneur entete-ligne">
            <Link href="/" className="marque">
              <span className="marque-signe" aria-hidden="true" />
              {site.nom}
            </Link>
            <nav aria-label="Navigation principale" className="menu">
              <Link href="/#services">Services</Link>
              <Link href="/#demarche">Démarche</Link>
              <Link href="/contact" className="bouton bouton-petit">
                Contact
              </Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="pied">
          <div className="conteneur pied-grille">
            <div>
              <p className="marque">{site.nom}</p>
              <p className="pied-texte">{site.description}</p>
            </div>
            <div>
              <p className="pied-titre">Nous trouver</p>
              <p className="pied-texte">
                {contact.adresse.map((ligne) => (
                  <span key={ligne} className="ligne">
                    {ligne}
                  </span>
                ))}
              </p>
            </div>
            <div>
              <p className="pied-titre">Nous joindre</p>
              <p className="pied-texte">
                <a href={`tel:${contact.telephone.replace(/\s/g, "")}`}>{contact.telephone}</a>
                <br />
                <a href={`mailto:${contact.courriel}`}>{contact.courriel}</a>
              </p>
            </div>
          </div>
          <div className="conteneur pied-bas">
            © {new Date().getFullYear()} {site.nom} · Site hébergé sur Bastide
          </div>
        </footer>
      </body>
    </html>
  );
}
