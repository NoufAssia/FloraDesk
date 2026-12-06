# FloraDesk

## Descrition du projet

FloraDesk est une application web de gestion de stock pour une pépinière. Elle permet de suivre les plantes disponibles, de les ajouter, de les modifier et de les supprimer, et de repérer rapidement celles dont le stock est critique.

L'application affiche aussi un widget météo. l'utilisateur saisit une ville et reçoit la météo actuelle ainsi qu'un conseil d'entretien adapté au temps.

Le projet est réalisé en HTML, CSS, et Javascript. Les données sont conservées dans le navigateur grâce au localStorage.

![page-web](<assets/images/screenshots/Capture d'écran 2026-12-06 183347.png>)

## Démo en ligne

[https://floradesk-two.vercel.app/](https://floradesk-two.vercel.app/)

## Fonctionnalités

### Inventaire des plnates

- Affichage de 120 plantes sous forme de cartes (image, nom, nom scientifique, catégorie, prix, quantité).
- Ajout d'une plante avec un formulaire.
- Modification d'une plante existante avec le même formulaire.
- Suppression d'une plante après confirmation (l'utilisateur doit taper "oui").
- Sauvegarder automatique dans le localStorage. Au premier chargement, les donées viennent du fichier data/plants.json.

![ajoute](<assets/images/screenshots/Capture d'écran 2026-12-06 1747264.png>)
![modifier](<assets/images/screenshots/Capture d'écran 2026-12-06 1750343.png>)
![supprimer-comfirmation](<assets/images/screenshots/Capture d'écran 2026-12-06 175121.png>)
![localStorage](<assets/images/screenshots/Capture d'écran 2026-12-06 194548.png>)


### Recherche, filtre et tri

- Recherche par nom ou par nom scientifique.
- Filtre par catégorie.
- TRi par nom (A-Z, Z-A), par prix(croissant, décroissant) et par stock(croissant, décroissant).
- Message "Aucune plante trouvée" quand le recherche ne donne aucun résultat.

![search-and-filter-bar](<assets/images/screenshots/Capture d'écran 2026-12-06 174726.png>)
![category-filter](<assets/images/screenshots/Capture d'écran 2026-12-06 175216.png>)
![filters](<assets/images/screenshots/Capture d'écran 2026-12-06 175240.png>)
![aucun-plant-trouvée](<assets/images/screenshots/Capture d'écran 2026-12-06 175749.png>)

### Stock critique

- Une plante dont la quantité est inférieure ou égale à 5 reçoit le badge "Stock critique".
- L'icône de la quantité passe en rouge.

![stock-critique](</assets/images/screenshots/Capture d'écran 2026-12-06 175457.png>)

### Statistiques

- Nombre total de références.
- Quantité totale en stock.
- Valeur totale.
- Les trois valeurs sont recalculées après chaque ajout, modification ou suppression.

![satatistique](./assets/images/screenshots/Capture%20d'écran%202026-12-06%20200803.png)

### Validation du formulaire

- Nom et nom scientifique: 3 à 30 lettres.
- Quantité: nombre entier positif.
- Prix: nombre positif avec au maximum deux décimales.
- Image: lien http ou https, facultatif. Une image par défaut est utilisée si le champ est vide.
- les messages d'erreur s'affichent sous chaque champ pendant la saisie.

![validatio](./assets/images/screenshots/Capture%20d'écran%202026-12-06%20201037.png)
### Widget météo

- Recherche d'une ville(par example Safi).
- Affichage de la température, de la vitesse du vent et des précipitations.
- Affichage de l'état du ciel et d'un conseil d'entretien selon le  ```weather_code```.
- Indicateur de chargement pendant la requête.
- Gestion des erreurs:
  - ville introuvable.
  - service indisponible (erreur HTTP, avec le code affiché);
  - erreur réseau (pas de connexion).

![meteo-success](./assets/images/screenshots/Capture%20d'écran%202026-12-06%20175626.png)

![meteo-error](./assets/images/screenshots/Capture%20d'écran%202026-12-06%20175654.png)

## Technologie utilisées

- HTML5
- Javascript (modules ES, fetch, async / await, try /catch)
- Tailwind CSS
- Font Awsesome (iĉones)
- Google fonts (Poppins)
- API Open-Meteo
- localStorage pour la presistance des données
- Git et GitHub pour le versionnement
- Vercel pour l'ébergement

## Instructions de lancement

Avec VS Code et Live Server

1. Cloner le depôt:

```
git clone https://github.com/NoufAssia/FloraDesk.git
cd FloraDesk
```
2. Ouvre le dossier dans VS Code.
3. Installer l'extension Live Server.
4. Faire un clic droit sur ```index.html```, puis choisir "open with live server".

## Auteur

**Assia Hamdan**, Projet réalisé dans le cadre de la formation.