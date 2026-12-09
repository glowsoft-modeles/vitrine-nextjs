import type { Metadata } from "next";
import { contact, site } from "../../contenu";

export const metadata: Metadata = {
  title: `Contact — ${site.nom}`,
  description: contact.texte,
};

export default function Contact() {
  const tel = contact.telephone.replace(/\s/g, "");
  return (
    <main className="section">
      <div className="conteneur contact-grille">
        <div>
          <p className="surtitre">Contact</p>
          <h1>{contact.titre}</h1>
          <p className="chapeau">{contact.texte}</p>
          <div className="actions">
            <a href={`mailto:${contact.courriel}`} className="bouton">
              Écrire un e-mail
            </a>
            <a href={`tel:${tel}`} className="bouton bouton-clair">
              Appeler le {contact.telephone}
            </a>
          </div>
        </div>
        <div className="carte contact-carte">
          <h2>L'atelier</h2>
          <p>
            {contact.adresse.map((ligne) => (
              <span key={ligne} className="ligne">
                {ligne}
              </span>
            ))}
          </p>
          <h2>Horaires</h2>
          <dl className="horaires">
            {contact.horaires.map((h) => (
              <div key={h.jours}>
                <dt>{h.jours}</dt>
                <dd>{h.heures}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </main>
  );
}
