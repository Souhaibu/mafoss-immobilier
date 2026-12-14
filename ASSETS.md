# Provenance des visuels

## Photographie documentaire authentique

`dist/assets/dakar-plateau.jpg` : « Dakar - Panorama urbain », Initsogan, 1 septembre 2007, œuvre personnelle. Source : https://commons.wikimedia.org/wiki/File:Dakar_-_Panorama_urbain.jpg. Fichier original : https://upload.wikimedia.org/wikipedia/commons/e/ee/Dakar_-_Panorama_urbain.jpg. Licence CC BY-SA 3.0 : https://creativecommons.org/licenses/by-sa/3.0/. Original conservé, recadrage de présentation via CSS. Toute adaptation de cette photographie demeure sous CC BY-SA 3.0. Aucun soutien de l’auteur n’est suggéré. Cette image ne documente pas un bien de MAFOSS et ne présente pas l’état actuel de Dakar.

## Illustrations créées pour le projet

`villa-concept.webp` et `apartment-concept.webp` : images générées avec l’outil intégré Imagegen le 17 octobre 2026 ; pas de photographie tierce utilisée en référence. Personnes fictives, aucun lien avec des clients ou salariés de MAFOSS. Présentation publique « Illustration conceptuelle ». Aucun bien réel, emplacement exact ou réalisation n’est attesté. Images utilisées comme ambiances sur plusieurs fiches fictives. Masters PNG dans `source-assets/`.

Prompt villa : illustration architecturale réaliste d’une villa urbaine fictive inspirée de Ngor / Almadies à Dakar, deux niveaux, toits plats, pierre claire, enduit minéral, brise-soleil en bois, grandes terrasses, jardin tropical, piscine, lumière dakaroise de fin d’après-midi ; une conseillère et un couple sénégalais fictifs, tenue contemporaine. Sans texte, logo, clichés touristiques, villa américaine ou gratte-ciel de Dubaï.

Prompt appartement : illustration architecturale réaliste d’un appartement fictif inspiré de Mermoz à Dakar, séjour ouvert sur terrasse plantée ombragée, tissu urbain bas en arrière-plan, travertin, noyer, lin clair, lumière solaire sénégalaise. Sans texte, logo ni monument étranger.

## Accueil cinématique (séquences d’images)

`dist/assets/cinema/<chapitre>/d/001-096.webp` (bureau, 1280 px) et `m/` (mobile, 540×960) : séquences lues au défilement par `dist/cinema.js`, produites par `scripts/cinema-frames.sh <video.mp4> <chapitre> [images] [cadrage mobile]`.

Version actuelle (provisoire) : mouvements de caméra lents calculés avec ffmpeg sur des visuels existants — `aerial` sur `dakar-plateau.jpg` (adaptation sous CC BY-SA 3.0, même attribution que ci-dessus), `blueprint` sur `villa-concept`, `interior` sur `apartment-concept`. À remplacer par des vidéos conceptuelles générées avec Higgsfield (images Nano Banana Pro + vidéo Seedance) en relançant le script ; mettre alors à jour la légende `.cinema-caption` de `src/home.html` et cette section (date, modèles, prompts).

## Logo

`logo-mafos.webp` (fonds clairs), `logo-mafos-light.webp` (fonds sombres, texte éclairci) et `favicon.svg` (pictogramme du logo) : dérivés du logo MAFOS Holding fourni le 17 octobre 2026, dont l’original est conservé dans `source-assets/logo-mafos-holding.webp`. Couleurs de référence : bleu nuit `#001a3c`, bleu du pictogramme `#003668` → `#000f29`, or `#e3c259` (dégradé `#f8d487` → `#a27a25`).

## Créations du prototype

`residence-concept.svg`, `terrain-concept.svg` et géométrie 3D : créations vectorielles / programmatiques originales pour cette maquette. Les schémas sont étiquetés conceptuels, ne sont ni plans cadastraux ni plans techniques.

Aucune photographie immobilière authentifiée et autorisée par MAFOSS n’a été fournie. Remplacer les illustrations au fur et à mesure de la réception des photos et autorisations. Ne pas employer d’images d’annonces tierces sans droits.
