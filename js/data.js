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

  // Portrait de l'artiste (laisser "" pour garder l'emplacement provisoire)
  portrait: "",

  // Page Facebook
  facebook: "https://www.facebook.com/profile.php?id=61595971247507",

  // RÉCEPTION DES DEMANDES — renseignez au moins l'un des deux :
  // 1) adresse e-mail de l'atelier : le formulaire ouvre un e-mail pré-rempli
  email: "",
  // 2) adresse d'un service de formulaire (ex. Formspree : "https://formspree.io/f/xxxxxxx") :
  //    la demande est envoyée directement, sans quitter le site
  formEndpoint: "",
};

/* ------------------------------------------------------------
   ACCUEIL — CARROUSEL « MISES EN SITUATION »
   Chaque diapositive = une photo de salon + une toile accrochée au mur.
   modele : id d'un modèle de la liste MODELES (sa photo est utilisée dès qu'elle existe)
   cadre  : position de la toile sur la photo 16:9, en % (x = bord gauche, y = bord haut,
            l = largeur) ; ratio = largeur / hauteur de la toile
   mobileX: bord gauche du recadrage portrait, en fraction de la largeur de la photo 16:9
   Pour utiliser une vraie photo de la toile accrochée chez un client, renseigner
   photo / photoMobile et retirer « cadre ».

   CRÉDITS — photos de salons : Unsplash (licence Unsplash, usage commercial autorisé,
   attribution non obligatoire). Fichiers recadrés et compressés dans assets/salons/.
   Les noms des photographes sont à ajouter ici (recherche inversée sur unsplash.com) :
     cuir.jpg     → https://images.unsplash.com/photo-1540574163026-643ea20ade25
     velours.jpg  → https://images.unsplash.com/photo-1555041469-a586c61ea9bc
     clair.jpg    → https://images.unsplash.com/photo-1513694203232-719a280e022f
     fauteuil.jpg → https://images.unsplash.com/photo-1586023492125-27b2c045efd7
   ------------------------------------------------------------ */
const ACCUEIL = [
  { photo: "assets/salons/cuir.jpg", photoMobile: "assets/salons/cuir-mobile.jpg", mobileX: 0.275,
    alt: "Salon clair avec un canapé en cuir fauve",
    modele: "clair-de-lune", cadre: { x: 42.5, y: 9, l: 15, ratio: 0.8 } },
  { photo: "assets/salons/clair.jpg", photoMobile: "assets/salons/clair-mobile.jpg", mobileX: 0.225,
    alt: "Pièce lumineuse avec une plante, un bouquet de pampa et une commode blanche",
    modele: "aurore-boreale", cadre: { x: 37, y: 6, l: 16, ratio: 0.8 } },
  { photo: "assets/salons/velours.jpg", photoMobile: "assets/salons/velours-mobile.jpg", mobileX: 0.275,
    alt: "Salon épuré avec un canapé en velours vert",
    modele: "tournesols", cadre: { x: 43, y: 7, l: 14, ratio: 0.8 } },
  { photo: "assets/salons/fauteuil.jpg", photoMobile: "assets/salons/fauteuil-mobile.jpg", mobileX: 0.325,
    alt: "Coin lecture avec un fauteuil jaune et un lampadaire doré",
    modele: "voie-lactee", cadre: { x: 45.2, y: 8, l: 19.6, ratio: 0.735 } },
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
