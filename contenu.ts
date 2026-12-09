/**
 * TOUT LE TEXTE DU SITE EST ICI.
 *
 * Remplacez le nom, les phrases, les services et les coordonnées par les vôtres : les pages lisent ce
 * fichier et n'ont pas à être touchées. « Atelier Rivage » est une entreprise imaginaire, là pour
 * montrer à quoi ressemble un site rempli.
 */

export const site = {
  nom: "Atelier Rivage",
  accroche: "Menuiserie et agencement sur mesure",
  ville: "Nantes",
  description:
    "Atelier de menuiserie à Nantes : cuisines, bibliothèques et rangements dessinés et fabriqués sur mesure.",
};

export const accueil = {
  surtitre: "Menuiserie à Nantes depuis 2013",
  titre: "Des meubles pensés pour votre maison, fabriqués à deux pas de chez vous.",
  texte:
    "Cuisines, bibliothèques, dressings : nous dessinons chaque pièce avec vous, la fabriquons dans notre atelier et venons la poser.",
  boutonPrincipal: "Demander un devis",
  boutonSecondaire: "Découvrir nos services",
};

export const chiffres = [
  { valeur: "12 ans", libelle: "d'atelier" },
  { valeur: "340", libelle: "projets livrés" },
  { valeur: "4,9 / 5", libelle: "note moyenne de nos clients" },
];

export const services = [
  {
    icone: "cuisine",
    titre: "Cuisines",
    texte: "Façades en bois massif, plans de travail, îlots : une cuisine à vos mesures et à votre usage.",
  },
  {
    icone: "bibliotheque",
    titre: "Bibliothèques",
    texte: "Sous un escalier, autour d'une porte ou du sol au plafond, chaque centimètre devient utile.",
  },
  {
    icone: "dressing",
    titre: "Dressings et rangements",
    texte: "Des rangements discrets qui suivent la forme de la pièce, même mansardée.",
  },
] as const;

export const demarche = [
  { titre: "On se rencontre", texte: "Chez vous ou à l'atelier, nous écoutons votre projet et prenons les mesures." },
  { titre: "On dessine", texte: "Vous recevez des plans et un devis détaillé sous dix jours, sans engagement." },
  { titre: "On fabrique et on pose", texte: "Votre meuble est fabriqué à l'atelier, puis posé en une journée le plus souvent." },
];

export const temoignages = [
  {
    citation: "Une cuisine magnifique, livrée à la date prévue. L'équipe a été d'une grande écoute du début à la fin.",
    auteur: "Claire et Thomas",
    lieu: "Rezé",
  },
  {
    citation: "Ils ont transformé un recoin perdu sous l'escalier en bibliothèque. On ne s'en lasse pas.",
    auteur: "Mehdi",
    lieu: "Nantes, quartier Chantenay",
  },
];

export const contact = {
  titre: "Parlons de votre projet",
  texte: "Un appel ou un e-mail suffit : nous vous répondons sous deux jours ouvrés.",
  adresse: ["12 rue des Charpentiers", "44000 Nantes"],
  telephone: "02 40 00 00 00",
  courriel: "bonjour@atelier-rivage.fr",
  horaires: [
    { jours: "Du lundi au vendredi", heures: "8 h 30 – 18 h" },
    { jours: "Le samedi", heures: "Sur rendez-vous" },
  ],
};
