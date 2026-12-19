# Andria Studio — site web

Site vitrine d'Andria Studio (peintures acryliques et impressions d'art).
Site statique : HTML, CSS et JavaScript, sans installation ni dépendance.

## Voir le site

Ouvrir `index.html` dans un navigateur, ou lancer un petit serveur local :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Mettre le site en ligne (gratuit, GitHub Pages)

Dans le dépôt GitHub : **Settings → Pages → Source : « Deploy from a branch » → Branch : `main` / `(root)` → Save**.
Le site est publié après une minute environ à l'adresse indiquée sur cette page.
(Avec un compte GitHub gratuit, le dépôt doit être public pour utiliser Pages.)

## Tout se modifie dans `js/data.js`

| À faire | Où |
| --- | --- |
| **Logo** | `assets/logo.jpg` (logo complet) et `assets/logo-mark.png` (monogramme seul, en-tête et onglet). Pour le changer, remplacer ces fichiers. |
| **Photos de la galerie** | Déposer les fichiers dans `assets/galerie/`, puis renseigner `src` dans la liste `GALERIE`, ex. `src: "assets/galerie/lune-01.jpg"`. |
| **Vidéos** | Idem avec un fichier `.mp4` (`type: "video"`). `poster` = image affichée avant lecture (facultatif). |
| **Photos des modèles** | Déposer dans `assets/modeles/`, puis renseigner `image` dans la liste `MODELES`. |
| **Prix, formats, titres** | Liste `MODELES` : `prixImpression`, `prixToile`, `format`, `titre`, `description`. |
| **Devise** | `CONFIG.devise`. |
| **Portrait de l'artiste** | `CONFIG.portrait`, ex. `"assets/portrait.jpg"`. |
| **Adresse de contact** | `CONFIG.email` : affichée dans la section Contact et le pied de page. |
| **Réception des demandes** | `CONFIG.formEndpoint` (voir ci-dessous). |

Tant qu'un fichier n'est pas renseigné, un visuel provisoire dessiné (étiquette « Photo à venir ») s'affiche à sa place.

### Carrousel d'accueil et visuels d'ambiance

Liste `ACCUEIL` dans `js/data.js` : chaque diapositive est une image d'intérieur où la toile est déjà
dans la scène (`photo` en 16:9, `photoMobile` en portrait 4:5) et un modèle affiché en légende.
Les autres visuels d'ambiance se règlent dans `CONFIG` : `portrait`, `imageTexture`, `imageGalerie`,
`imageCommande`.

Les images du dossier `assets/ambiance/` ont été générées avec Nano Banana (Higgsfield). Ce ne sont pas
des photos des toiles réelles : elles sont à remplacer par de vraies photos dès que possible.

### Configurateur (« Personnaliser »)

Le client choisit un modèle, une ambiance de couleurs, le fond du texte, ses textes, la police, la couleur
du texte et la version ; l'aperçu se met à jour en direct. Le bouton « Commander cette composition »
joint ces choix au formulaire de commande. Les listes d'options (`AMBIANCES`, `FONDS`, `COULEURS`,
`POLICES`) sont dans `js/main.js`, section « Configurateur ». L'aperçu utilise la photo du modèle dès
qu'elle est renseignée dans `MODELES`.

### Conseils pour les photos

- Photographier la toile de face, à la lumière du jour, sans flash.
- Largeur d'environ 1600 px, format JPG, moins de 500 Ko par image si possible.
- Vidéos : format MP4, courtes (moins de 30 s), moins de 20 Mo.

### Formulaire de commande

Le site n'a pas de serveur : le formulaire a besoin d'une destination.

1. **`CONFIG.formEndpoint`** (recommandé) — créer un formulaire gratuit sur un service comme
   [Formspree](https://formspree.io) et coller son adresse. Les demandes arrivent par e-mail, sans quitter le site.
2. **`CONFIG.email`** — le formulaire ouvre la messagerie du visiteur avec un e-mail pré-rempli.
Le site utilise actuellement Formspree (`CONFIG.formEndpoint`) : les demandes arrivent dans la boîte du compte
Formspree, sans afficher d'adresse e-mail sur le site.

3. **Si rien n'est renseigné** — le site prépare le message et propose de le copier pour l'envoyer via la page Facebook.

## Structure

```
index.html        page unique
css/style.css     mise en forme
js/data.js        contenu : réglages, galerie, modèles, prix
js/art.js         visuels provisoires (dessinés en SVG)
js/main.js        galerie, visionneuse, configurateur, formulaire
assets/           logo, photos, vidéos (ambiance/ = visuels d'ambiance générés)
```
