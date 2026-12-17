# Chrisli d’Or — 04 Rose & Ivoire
Démo indépendante, construite en HTML, CSS et JavaScript sans service tiers ni compilation. Les portions photographiques du concept approuvé sont utilisées comme illustrations ; interface et commandes sont de vrais éléments HTML. Aucune commande, adresse, envoi WhatsApp ou paiement réel. Les articles et prix sont fictifs, pas le catalogue officiel de la pâtisserie.

## Déploiement
Publier le dossier complet à la racine d'un dépôt distinct, puis choisir Deploy from a branch, branche main et dossier /(root) dans Settings → Pages. Tous les chemins sont relatifs et fonctionnent dans un sous-répertoire, par exemple /chrisli-rose/. Aucun secret requis.

Exécuter localement : `python3 -m http.server 8014`.

## Vérification
Ouvrir à 320, 390 et 430 px, puis en bureau. Gato / Pen / Patisri filtrent les vrais articles ; choisir Gato vaniy, sélectionner 12 pòsyon et ajouter 2 au panier (7 000 HTG), puis ajouter un Gato chokola à 2 400 HTG (total 9 400 HTG). Vérifier la persistance après rechargement. Ouvrir l’aperçu, copier le texte et le fermer (bouton ou Échap) : retour et focus au panier. Aucun envoi. Tester le retrait pour revenir au panier vide.


## Ajouts de livraison (démo GitHub Pages)
- Brouillon WhatsApp préfixé par « Sa se yon tès ki soti nan yon demo. Pri ak pwodwi yo se egzanp. » avec action explicite « Louvri nan WhatsApp » vers +509 37 61 94 00 (lien calculé depuis `#draft`, aucun envoi automatique).
- Galerie filtrable Tout / Gato / Pen / Patisri sous le catalogue, 18 WebP illustratifs locaux (`assets/gallery/`, `gallery.json`), mention « Foto ilistrasyon · Demo », agrandissement accessible au clavier.

- Chaque photo de la galerie est commandable en un clic : bouton « Ajoute panye » (ajout immédiat au panier local, quantité modifiable, prix à confirmer sans prix inventé) et lien « Komande dirèk » vers `https://wa.me/50937619400?text=…` avec message de démo prérempli (aucun envoi automatique).
