/* Avis clients iTrame.
   Les avis envoyés via le formulaire de /avis arrivent par e-mail
   sur contact@itrame.ch, avec un bloc prêt à coller ici.
   Rien ne s'affiche sur le site tant qu'il n'est pas ajouté à cette liste :
   tu gardes la main sur ce qui est publié.
   Les avis les plus récents en premier. */

export type Review = {
  name: string;
  /* Activité ou entreprise, ex. « Restaurant du Tennis, Morges » */
  business?: string;
  /* Lien vers son site, affiché sous le nom (optionnel) */
  url?: string;
  /* Note de 1 à 5 */
  rating: number;
  text: string;
  /* Mois de l'avis, ex. « Décembre 2026 » */
  date?: string;
};

export const reviews: Review[] = [
  {
    name: "Ali Yilmaz",
    business: "Restaurant du Tennis, Morges",
    url: "https://www.restaurantdutennis.ch",
    rating: 5,
    text: "Une excellente expérience ! Un jeune professionnel talentueux, réactif et à l’écoute, qui a su créer notre site internet rapidement, avec un design moderne, soigné et parfaitement adapté à nos attentes. Le suivi après la mise en ligne est également irréprochable. Un travail de qualité, beaucoup de sérieux et de professionnalisme. Nous le recommandons vivement.",
    date: "Décembre 2026",
  },
  {
    name: "Jimmy De Lorenzi",
    business: "Photographe indépendant",
    url: "https://www.jdl-photography.ch",
    rating: 5,
    text: "Une belle collaboration avec des retour de qualité et toujours précis.",
    date: "Décembre 2026",
  },
  {
    name: "Capucine Caulliez",
    business: "Créatrice de contenu",
    url: "https://capucine-caulliez-studio.vercel.app",
    rating: 5,
    text: "iTrame a créé mon site de A à Z, et le résultat est top. Design élégant, site fluide et fidèle à mon univers. Il était toujours disponible et réactif, même le week-end ! Je recommande les yeux fermés.",
    date: "Décembre 2026",
  },
  // {
  //   name: "Prénom Nom",
  //   business: "Activité, Ville",
  //   rating: 5,
  //   text: "Le texte de l'avis.",
  //   date: "Décembre 2026",
  // },
];

export const averageRating = () =>
  reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
