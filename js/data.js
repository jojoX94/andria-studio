/* ============================================================
   ANDRIA STUDIO — CONTENU DU SITE
   C'est le seul fichier à modifier pour mettre à jour le site :
   réglages, galerie, modèles et prix.
   ============================================================ */

const CONFIG = {
  // Devise affichée après les prix
  devise: "€",

  // Logo (repris de la page Facebook). logoMark = monogramme seul, pour l'en-tête et l'icône d'onglet.
  logo: "assets/logo.jpg",
  logoMark: "assets/logo-mark.png",

  // Image de la section « L'artiste » (4:5). Idéalement : un vrai portrait d'Andria.
  portrait: "assets/ambiance/atelier.jpg",
  // Autres visuels d'ambiance ("" = masqué ou visuel provisoire)
  imageTexture: "assets/ambiance/texture.jpg",     // section Art texturé
  imageGalerie: "assets/ambiance/mur.jpg",         // bandeau en tête de galerie (16:9)
  imageCommande: "assets/ambiance/emballage.jpg",  // section Commande (4:5)

  // Page Facebook
  facebook: "https://www.facebook.com/profile.php?id=61595971247507",

  // RÉCEPTION DES DEMANDES — renseignez au moins l'un des deux :
  // 1) adresse e-mail de contact de l'atelier : affichée sur le site (section Contact et pied
  //    de page). Sans formEndpoint, le formulaire ouvre aussi un e-mail pré-rempli vers elle.
  email: "andria.studio.ca@gmail.com",
  // 2) adresse d'un service de formulaire (ex. Formspree : "https://formspree.io/f/xxxxxxx") :
  //    la demande est envoyée directement, sans quitter le site
  formEndpoint: "https://formspree.io/f/xdezllyn",
};

/* ------------------------------------------------------------
   ACCUEIL — CARROUSEL PLEIN ÉCRAN
   Chaque diapositive = une image d'intérieur où la toile est déjà dans la scène.
   photo       : image 16:9 (ordinateur), ~2000 px de large
   photoMobile : recadrage portrait 4:5 (mobile)
   modele      : id d'un modèle de la liste MODELES, affiché en légende
   La première diapositive est celle qui s'affiche à l'ouverture.

   ORIGINE DES IMAGES — les visuels d'ambiance (assets/ambiance/) sont des images
   générées avec Nano Banana (Higgsfield), fournies par Andria Studio. Ce ne sont pas
   des photos des toiles réelles : à remplacer par de vraies photos dès que possible.
   ------------------------------------------------------------ */
const ACCUEIL = [
  { photo: "assets/ambiance/mer.jpg", photoMobile: "assets/ambiance/mer-mobile.jpg",
    alt: "Salon clair avec une grande toile de mer de nuit sous la pleine lune", modele: "clair-de-lune" },
  { photo: "assets/ambiance/aurore.jpg", photoMobile: "assets/ambiance/aurore-mobile.jpg",
    alt: "Salon lumineux avec une toile d'aurores boréales au-dessus du canapé", modele: "aurore-boreale" },
  { photo: "assets/ambiance/tournesols.jpg", photoMobile: "assets/ambiance/tournesols-mobile.jpg",
    alt: "Salle à manger avec une toile de champ de tournesols", modele: "tournesols" },
  { photo: "assets/ambiance/chalet.jpg", photoMobile: "assets/ambiance/chalet-mobile.jpg",
    alt: "Salon de chalet avec une toile de nuit étoilée au-dessus de la cheminée", modele: "voie-lactee" },
  { photo: "assets/ambiance/foret.jpg", photoMobile: "assets/ambiance/foret-mobile.jpg",
    alt: "Chambre claire avec une toile de forêt enneigée au-dessus du lit", modele: "sapins-enneiges" },
];

/* Thèmes (servent aux filtres et aux visuels provisoires) */
const THEMES = {
  mer: "Mers de nuit",
  voie: "Voie lactée",
  aurore: "Aurores boréales",
  foret: "Forêts",
  tournesol: "Tournesols",
  sapins: "Sapins enneigés",
};

/* ------------------------------------------------------------
   GALERIE
   type : "photo" ou "video"
   src  : chemin du fichier, ex. "assets/galerie/lune-01.jpg" ou "assets/galerie/atelier.mp4"
          (laisser "" tant que le fichier n'est pas prêt : un visuel provisoire s'affiche)
   poster (vidéos) : image affichée avant lecture, facultatif
   ------------------------------------------------------------ */
const GALERIE = [
  { titre: "Pleine lune sur la mer", theme: "mer", type: "photo", src: "" },
  { titre: "Voie lactée au-dessus des sapins", theme: "voie", type: "photo", src: "" },
  { titre: "En cours de création — aurore", theme: "aurore", type: "video", src: "", poster: "" },
  { titre: "Forêt dans la brume", theme: "foret", type: "photo", src: "" },
  { titre: "Tournesols au couchant", theme: "tournesol", type: "photo", src: "" },
  { titre: "Sapins sous la neige", theme: "sapins", type: "photo", src: "" },
  { titre: "Reflets d'argent", theme: "mer", type: "photo", src: "" },
  { titre: "Du premier trait à la signature", theme: "voie", type: "video", src: "", poster: "" },
  { titre: "Aurore verte et violette", theme: "aurore", type: "photo", src: "" },
  { titre: "Lisière au crépuscule", theme: "foret", type: "photo", src: "" },
  { titre: "Détail — la lune au couteau", theme: "mer", type: "video", src: "", poster: "" },
  { titre: "Nuit d'hiver", theme: "sapins", type: "photo", src: "" },
];

/* ------------------------------------------------------------
   MODÈLES PRÊTS À COMMANDER
   prixImpression : impression d'art (le moins cher)
   prixToile      : toile peinte à la main sur commande (le plus cher)
   image          : ex. "assets/modeles/clair-de-lune.jpg" ("" = visuel provisoire)
   ⚠ Les prix et formats ci-dessous sont des EXEMPLES à valider.
   ------------------------------------------------------------ */
const MODELES = [
  { id: "clair-de-lune", titre: "Clair de lune", theme: "mer", format: "40 × 50 cm",
    description: "La pleine lune et son reflet sur une mer calme.",
    prixImpression: 35, prixToile: 180, image: "" },
  { id: "maree-d-argent", titre: "Marée d'argent", theme: "mer", format: "50 × 70 cm",
    description: "Grande marine nocturne, vagues ourlées de lumière.",
    prixImpression: 45, prixToile: 260, image: "" },
  { id: "voie-lactee", titre: "Voie lactée", theme: "voie", format: "40 × 50 cm",
    description: "Un ciel d'été constellé au-dessus des collines.",
    prixImpression: 35, prixToile: 190, image: "" },
  { id: "poussiere-d-etoiles", titre: "Poussière d'étoiles", theme: "voie", format: "30 × 40 cm",
    description: "La galaxie en bleu profond et en violet.",
    prixImpression: 25, prixToile: 140, image: "" },
  { id: "aurore-boreale", titre: "Aurore boréale", theme: "aurore", format: "40 × 50 cm",
    description: "Voiles verts dansant sur un lac gelé.",
    prixImpression: 35, prixToile: 190, image: "" },
  { id: "danse-du-nord", titre: "Danse du Nord", theme: "aurore", format: "50 × 70 cm",
    description: "Aurore verte et violette au-dessus des sapins.",
    prixImpression: 45, prixToile: 270, image: "" },
  { id: "foret-profonde", titre: "Forêt profonde", theme: "foret", format: "40 × 50 cm",
    description: "Des sapins qui se perdent dans la brume du matin.",
    prixImpression: 35, prixToile: 170, image: "" },
  { id: "tournesols", titre: "Tournesols", theme: "tournesol", format: "30 × 40 cm",
    description: "Un champ doré tourné vers le soleil couchant.",
    prixImpression: 25, prixToile: 130, image: "" },
  { id: "soleil-d-ete", titre: "Soleil d'été", theme: "tournesol", format: "40 × 50 cm",
    description: "Tournesols en gros plan, lumineux et généreux.",
    prixImpression: 35, prixToile: 170, image: "" },
  { id: "sapins-enneiges", titre: "Sapins enneigés", theme: "sapins", format: "30 × 40 cm",
    description: "Le silence d'une nuit d'hiver sous la neige.",
    prixImpression: 25, prixToile: 140, image: "" },
];
