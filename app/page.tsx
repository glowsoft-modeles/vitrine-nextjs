import Link from "next/link";
import { Icone } from "../composants/Icone";
import { accueil, chiffres, demarche, services, temoignages } from "../contenu";

export default function Accueil() {
  return (
    <main>
      <section className="heros">
        <div className="conteneur heros-grille">
          <div>
            <p className="surtitre">{accueil.surtitre}</p>
            <h1>{accueil.titre}</h1>
            <p className="chapeau">{accueil.texte}</p>
            <div className="actions">
              <Link href="/contact" className="bouton">
                {accueil.boutonPrincipal}
              </Link>
              <Link href="/#services" className="bouton bouton-clair">
                {accueil.boutonSecondaire}
              </Link>
            </div>
          </div>
          <div className="heros-visuel" aria-hidden="true">
            <div className="planche planche-1" />
            <div className="planche planche-2" />
            <div className="planche planche-3" />
          </div>
        </div>
        <div className="conteneur">
          <ul className="chiffres">
            {chiffres.map((c) => (
              <li key={c.libelle}>
                <strong>{c.valeur}</strong>
                <span>{c.libelle}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="services" className="section">
        <div className="conteneur">
          <h2>Ce que nous fabriquons</h2>
          <ul className="cartes">
            {services.map((s) => (
              <li key={s.titre} className="carte">
                <span className="carte-icone">
                  <Icone nom={s.icone} />
                </span>
                <h3>{s.titre}</h3>
                <p>{s.texte}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="demarche" className="section section-teinte">
        <div className="conteneur">
          <h2>Comment ça se passe</h2>
          <ol className="etapes">
            {demarche.map((e, i) => (
              <li key={e.titre}>
                <span className="etape-numero">{i + 1}</span>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="conteneur">
          <h2>Ils nous ont fait confiance</h2>
          <div className="temoignages">
            {temoignages.map((t) => (
              <figure key={t.auteur} className="temoignage">
                <blockquote>« {t.citation} »</blockquote>
                <figcaption>
                  {t.auteur} · {t.lieu}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="conteneur bandeau">
          <div>
            <h2>Un projet en tête ?</h2>
            <p>Devis gratuit et sans engagement, réponse sous deux jours ouvrés.</p>
          </div>
          <Link href="/contact" className="bouton bouton-inverse">
            Nous écrire
          </Link>
        </div>
      </section>
    </main>
  );
}
