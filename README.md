# La course de la voie 7

*English version below.*

Un jeu de course à plusieurs, dans le navigateur, créé pour les Christmas Games, qui ont lieu chaque année en décembre entre les membres de l'équipe d'id est avocats. Les joueurs partent du 5e étage de la rue Pichard 22, à Lausanne, traversent le Grand-Pont, descendent le Petit-Chêne et doivent monter dans l'IC 1 de 18 h 30 pour Genève.

Le jeu fonctionne sans installation et sans compte. Il est disponible en français et en anglais.

## Jouer

La page s'ouvre dans un navigateur récent, de préférence sur un ordinateur. Chaque visiteur reçoit une salle qui lui est propre. Pour courir à plusieurs, il suffit d'envoyer aux autres joueurs le lien d'invitation affiché dans l'open space avant le départ.

Trois paramètres peuvent être ajoutés à l'adresse :

| Paramètre | Effet |
|---|---|
| `?lang=fr` ou `?lang=en` | Fixe la langue. Sans ce paramètre, le jeu reprend le dernier choix fait sur l'appareil, puis la langue du navigateur. |
| `?salle=nom` | Rejoint la salle indiquée (lettres, chiffres et tirets, 24 caractères au plus). |
| `?nointro` | Passe l'introduction. |

## Données et services tiers

Le jeu ne dépose aucun cookie et ne contient aucun outil de mesure d'audience.

- **Stockage dans le navigateur.** Un identifiant aléatoire de joueur et le personnage choisi sont conservés dans le `sessionStorage` (clés `v7id` et `v7pick`). La langue choisie est conservée dans le `localStorage` (clé `v7lang`).
- **Relais entre les joueurs.** Les joueurs d'une même salle échangent leurs données par un canal Supabase Realtime de type *broadcast*. Sont transmis : l'identifiant aléatoire, le prénom saisi, le personnage choisi, la position et l'état de course, et, si le joueur en a ajouté une, sa photo recadrée (JPEG de 120 × 150 pixels). Le jeu n'écrit dans aucune base de données. La clé Supabase qui figure dans le code est une clé publique (*publishable key*), prévue pour être intégrée à une application web. Sans connexion au relais, le jeu reste utilisable seul.
- **Bibliothèque Supabase.** Le fichier `supabase-js` est chargé depuis le CDN jsDelivr au moment de la connexion.
- **Hébergement.** GitHub Pages sert les fichiers et traite à ce titre les adresses IP des visiteurs.

Les polices et la bibliothèque three.js sont servies depuis ce dépôt. Le jeu n'appelle ni Google Fonts ni un autre service de polices.

## Licence

Copyright © 2026 id est avocats Sàrl.

Le code du jeu est distribué sous la licence publique générale GNU Affero, version 3 (AGPL-3.0). Le texte complet figure dans le fichier [`LICENSE`](LICENSE). Le programme est fourni sans aucune garantie.

Cette licence ne s'applique pas aux composants tiers énumérés ci-dessous, qui restent soumis à leurs propres conditions.

## Composants tiers

| Composant | Origine | Conditions |
|---|---|---|
| three.js r160 (`three.module.min.js` et quatre modules complémentaires) | github.com/mrdoob/three.js | Licence MIT, texte dans `LICENSE-three.txt` |
| Polices Inter et Barlow Condensed (fichiers `.woff2`) | Paquets npm `@fontsource` | SIL Open Font License 1.1, textes dans `LICENSE-Inter.txt` et `LICENSE-BarlowCondensed.txt` |
| supabase-js 2.120.0 | Chargé depuis jsDelivr | Licence MIT |
| Modèle de personnage `Xbot.glb` | Exemples du projet three.js ; personnage et animations issus de Mixamo (Adobe) | Conditions d'Adobe pour Mixamo, voir ci-dessous |
| Mélodie « Jingle Bells » | James Pierpont, 1857 | Domaine public |

### Modèle `Xbot.glb`

Le fichier `Xbot.glb` est une ressource tierce. Il est repris sans modification des exemples du projet three.js, qui indique mixamo.com comme origine du modèle. Il n'est pas couvert par la licence AGPL de ce dépôt.

Selon les informations publiées par Adobe ([questions fréquentes sur Mixamo](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html) et [FAQ sur les licences](https://community.adobe.com/questions-696/mixamo-faq-licensing-royalties-ownership-eula-and-tos-589400)), les conditions applicables sont les suivantes :

- Les personnages et les animations Mixamo peuvent être utilisés sans redevance dans des projets personnels, commerciaux ou sans but lucratif, y compris des jeux vidéo.
- La mention d'Adobe ou de Mixamo est facultative.
- Adobe conserve ses droits sur ce contenu.
- La distribution des fichiers bruts de personnages ou d'animations à des tiers, à titre gratuit ou payant, n'est pas autorisée.

Les conditions générales d'utilisation d'Adobe font foi.

---

# The race to platform 7

A multiplayer browser racing game, made for the Christmas Games, which take place every year in December among the members of the id est avocats team. Players start on the 5th floor of Rue Pichard 22 in Lausanne, cross the Grand-Pont, run down the Petit-Chêne and must board the 6.30 pm IC 1 to Geneva.

The game needs no installation and no account. It is available in French and in English.

## Playing

The page opens in a recent browser, preferably on a computer. Every visitor gets a room of their own. To race with others, send them the invitation link shown in the open-plan office before the start.

Three parameters can be added to the address:

| Parameter | Effect |
|---|---|
| `?lang=fr` or `?lang=en` | Sets the language. Without it, the game uses the last choice made on the device, then the language of the browser. |
| `?salle=name` | Joins the given room (letters, digits and hyphens, 24 characters at most). |
| `?nointro` | Skips the introduction. |

## Data and third-party services

The game sets no cookies and contains no analytics.

- **Browser storage.** A random player identifier and the chosen character are kept in `sessionStorage` (keys `v7id` and `v7pick`). The chosen language is kept in `localStorage` (key `v7lang`).
- **Relay between players.** Players in the same room exchange their data through a Supabase Realtime *broadcast* channel. What is sent: the random identifier, the first name typed in, the chosen character, the position and race state and, if the player added one, their cropped photo (a 120 × 150 pixel JPEG). The game writes to no database. The Supabase key in the code is a public key (a *publishable key*), meant to be embedded in a web application. Without a connection to the relay, the game can still be played alone.
- **Supabase library.** The `supabase-js` file is loaded from the jsDelivr CDN when the game connects.
- **Hosting.** GitHub Pages serves the files and processes the visitors' IP addresses for that purpose.

The fonts and the three.js library are served from this repository. The game calls neither Google Fonts nor any other font service.

## Licence

Copyright © 2026 id est avocats Sàrl.

The code of the game is distributed under the GNU Affero General Public License, version 3 (AGPL-3.0). The full text is in the [`LICENSE`](LICENSE) file. The program comes with no warranty.

This licence does not apply to the third-party components listed below, which remain subject to their own terms.

## Third-party components

| Component | Origin | Terms |
|---|---|---|
| three.js r160 (`three.module.min.js` and four add-on modules) | github.com/mrdoob/three.js | MIT licence, text in `LICENSE-three.txt` |
| Inter and Barlow Condensed fonts (`.woff2` files) | `@fontsource` npm packages | SIL Open Font License 1.1, texts in `LICENSE-Inter.txt` and `LICENSE-BarlowCondensed.txt` |
| supabase-js 2.120.0 | Loaded from jsDelivr | MIT licence |
| Character model `Xbot.glb` | Examples of the three.js project; character and animations from Mixamo (Adobe) | Adobe's terms for Mixamo, see below |
| "Jingle Bells" melody | James Pierpont, 1857 | Public domain |

### `Xbot.glb` model

The `Xbot.glb` file is a third-party resource. It is taken unchanged from the examples of the three.js project, which names mixamo.com as the origin of the model. It is not covered by the AGPL licence of this repository.

According to the information published by Adobe ([Mixamo common questions](https://helpx.adobe.com/creative-cloud/faq/mixamo-faq.html) and [licensing FAQ](https://community.adobe.com/questions-696/mixamo-faq-licensing-royalties-ownership-eula-and-tos-589400)), the applicable terms are as follows:

- Mixamo characters and animations may be used royalty-free in personal, commercial and non-profit projects, including video games.
- Crediting Adobe or Mixamo is optional.
- Adobe retains its rights in this content.
- Distributing raw character or animation files to third parties, whether free of charge or for payment, is not permitted.

The Adobe General Terms of Use prevail.
