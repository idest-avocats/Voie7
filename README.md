# La course de la voie 7

*English version below.*

Un jeu de course à plusieurs, dans le navigateur, créé pour la fête de Noël d'id est avocats. Les joueurs partent du 5e étage de la rue Pichard 22, à Lausanne, traversent le Grand-Pont, descendent le Petit-Chêne et doivent monter dans l'IC 1 de 18 h 30 pour Genève. Manju, le stagiaire IA, court beaucoup plus vite que tout le monde, mais il quitte régulièrement le parcours pour traiter des tâches que personne ne lui a demandées.

Le jeu fonctionne sans installation et sans compte. Il est disponible en français et en anglais.

## Jouer

La page s'ouvre dans un navigateur récent, de préférence sur un ordinateur. Chaque visiteur reçoit une salle qui lui est propre. Pour courir à plusieurs, il suffit d'envoyer aux autres joueurs le lien d'invitation affiché dans l'open space avant le départ.

Trois paramètres peuvent être ajoutés à l'adresse :

| Paramètre | Effet |
|---|---|
| `?lang=fr` ou `?lang=en` | Fixe la langue. Sans ce paramètre, le jeu reprend le dernier choix fait sur l'appareil, puis la langue du navigateur. |
| `?salle=nom` | Rejoint la salle indiquée (lettres, chiffres et tirets, 24 caractères au plus). |
| `?nointro` | Passe l'introduction. |

## Publier sur GitHub Pages

1. Créer un dépôt public dans l'organisation GitHub de l'étude, par exemple `voie7`.
2. Y déposer tout le contenu de ce dossier, en conservant les sous-dossiers `fonts/`, `vendor/` et `src/`, ainsi que le fichier vide `.nojekyll`.
3. Dans le dépôt, ouvrir *Settings*, puis *Pages*, choisir *Deploy from a branch*, la branche `main` et le dossier `/ (root)`, puis enregistrer.
4. Après une à deux minutes, le jeu est en ligne à l'adresse `https://<organisation>.github.io/voie7/`.

## Intégrer le jeu au site de l'étude

La solution la plus simple est un lien vers l'adresse ci-dessus. Le jeu peut aussi être affiché dans une page du site :

```html
<iframe src="https://<organisation>.github.io/voie7/?lang=fr"
        title="La course de la voie 7"
        style="width:100%;aspect-ratio:16/9;border:0"
        allow="autoplay; fullscreen; clipboard-write"></iframe>
```

Dans ce cas, le lien d'invitation affiché dans le jeu renvoie vers la page GitHub Pages et non vers la page du site.

## Données et services tiers

Le jeu ne dépose aucun cookie et ne contient aucun outil de mesure d'audience.

- **Stockage dans le navigateur.** Un identifiant aléatoire de joueur et le personnage choisi sont conservés dans le `sessionStorage` (clés `v7id` et `v7pick`). La langue choisie est conservée dans le `localStorage` (clé `v7lang`).
- **Relais entre les joueurs.** Les joueurs d'une même salle échangent leurs données par un canal Supabase Realtime de type *broadcast*. Sont transmis : l'identifiant aléatoire, le prénom saisi, le personnage choisi, la position et l'état de course, et, si le joueur en a ajouté une, sa photo recadrée (JPEG de 120 × 150 pixels). Le jeu n'écrit dans aucune base de données. Les paramètres du projet Supabase (région, journaux) sont à vérifier par l'étude.
- **Bibliothèque Supabase.** Le fichier `supabase-js` est chargé depuis le CDN jsDelivr au moment de la connexion.
- **Hébergement.** GitHub Pages sert les fichiers et traite à ce titre les adresses IP des visiteurs.

Les polices et la bibliothèque three.js sont servies depuis ce dépôt. Le jeu n'appelle ni Google Fonts ni un autre service de polices.

## Utiliser un autre projet Supabase

L'adresse et la clé publique du projet figurent au début de `src/game.js`, dans la constante `CFG`. Un projet Supabase gratuit suffit. Aucune table n'est nécessaire, seul le service Realtime est utilisé. Après modification, il faut relancer `python3 build.py`.

Sans relais joignable, le jeu reste utilisable seul, contre Manju.

## Modifier le jeu

Le fichier `index.html` est assemblé à partir de trois fichiers du dossier `src/` :

- `head.html` contient les styles et la page. Le texte y est en français, et le texte anglais figure dans les attributs `data-en`.
- `pre.js` choisit la langue et charge three.js et le modèle des personnages.
- `game.js` contient le jeu. Chaque texte y apparaît sous la forme `L('français','English')`.

La commande `python3 build.py` reconstruit `index.html`. Pour tester à deux sans réseau, ouvrir deux onglets avec `?local=1&salle=test` : les onglets communiquent alors directement entre eux.

## Composants tiers

| Composant | Origine | Licence |
|---|---|---|
| three.js r160 (`vendor/three/`) | github.com/mrdoob/three.js | MIT, texte dans `vendor/three/LICENSE` |
| Modèle de personnage `Xbot.glb` | Exemples du dépôt three.js ; le personnage provient de Mixamo (Adobe) | Conditions à vérifier, voir ci-dessous |
| Polices Inter et Barlow Condensed (`fonts/`) | Paquets npm `@fontsource` | SIL Open Font License 1.1, textes dans `fonts/` |
| supabase-js 2.120.0 | Chargé depuis jsDelivr | MIT |
| Mélodie « Jingle Bells » | James Pierpont, 1857 | Domaine public |

Les deux photographies intégrées au jeu (portes de l'ascenseur, vitrine en face de l'immeuble) proviennent des vidéos tournées par l'étude.

## Points à décider avant la mise en ligne

1. **Licence du code.** Le dépôt ne contient pas encore de fichier `LICENSE` pour le code de l'étude. Sans licence, le code est visible mais personne n'a le droit de le réutiliser.
2. **Modèle `Xbot.glb`.** Si l'étude préfère ne pas redistribuer ce fichier, il suffit de le supprimer du dépôt : le jeu le charge alors depuis le dépôt three.js (requête vers `raw.githubusercontent.com`). Si aucun modèle ne peut être chargé, le jeu affiche des personnages simplifiés.
3. **Projet Supabase.** Le projet configuré est celui qui a servi à la fête. Sa clé publique est visible dans le code, ce qui est prévu par Supabase pour ce type de clé. Un projet dédié au site permettrait de suivre les quotas séparément.
4. **Enseignes et institutions réelles dans le décor.** Le décor reprend des enseignes et des noms réels (boutique en face de l'étude, opérateur de téléphonie, assurance, café, CFF, tl) et met en scène la FINMA et le Préposé fédéral sur le mode de la parodie. L'étude décide si ces éléments restent tels quels dans une version publique.
5. **Titre de l'introduction.** L'écran « id est VICE » est un pastiche visuel des années 1980.
6. **Photos des joueurs.** L'ajout d'une photo reste possible. Les salles étant privées par défaut, une photo n'est transmise qu'aux personnes qui ont reçu le lien d'invitation.

---

# The race to platform 7

A multiplayer browser racing game, made for the Christmas party of id est avocats. Players start on the 5th floor of Rue Pichard 22 in Lausanne, cross the Grand-Pont, run down the Petit-Chêne and must board the 6.30 pm IC 1 to Geneva. Manju, the AI trainee, runs much faster than everyone else, but he keeps leaving the route to handle tasks nobody asked him for.

The game needs no installation and no account. It is available in French and in English.

## Playing

The page opens in a recent browser, preferably on a computer. Every visitor gets a room of their own. To race with others, send them the invitation link shown in the open-plan office before the start.

Three parameters can be added to the address:

| Parameter | Effect |
|---|---|
| `?lang=fr` or `?lang=en` | Sets the language. Without it, the game uses the last choice made on the device, then the language of the browser. |
| `?salle=name` | Joins the given room (letters, digits and hyphens, 24 characters at most). |
| `?nointro` | Skips the introduction. |

## Publishing on GitHub Pages

1. Create a public repository in the firm's GitHub organisation, for example `voie7`.
2. Upload the whole content of this folder, keeping the `fonts/`, `vendor/` and `src/` subfolders and the empty `.nojekyll` file.
3. In the repository, open *Settings*, then *Pages*, choose *Deploy from a branch*, the `main` branch and the `/ (root)` folder, then save.
4. After a minute or two, the game is online at `https://<organisation>.github.io/voie7/`.

## Embedding the game in the firm's website

The simplest option is a link to the address above. The game can also be displayed inside a page:

```html
<iframe src="https://<organisation>.github.io/voie7/?lang=en"
        title="The race to platform 7"
        style="width:100%;aspect-ratio:16/9;border:0"
        allow="autoplay; fullscreen; clipboard-write"></iframe>
```

In that case, the invitation link shown in the game points to the GitHub Pages address, not to the page of the website.

## Data and third-party services

The game sets no cookies and contains no analytics.

- **Browser storage.** A random player identifier and the chosen character are kept in `sessionStorage` (keys `v7id` and `v7pick`). The chosen language is kept in `localStorage` (key `v7lang`).
- **Relay between players.** Players in the same room exchange their data through a Supabase Realtime *broadcast* channel. What is sent: the random identifier, the first name typed in, the chosen character, the position and race state and, if the player added one, their cropped photo (a 120 × 150 pixel JPEG). The game writes to no database. The settings of the Supabase project (region, logs) are for the firm to check.
- **Supabase library.** The `supabase-js` file is loaded from the jsDelivr CDN when the game connects.
- **Hosting.** GitHub Pages serves the files and processes the visitors' IP addresses for that purpose.

The fonts and the three.js library are served from this repository. The game calls neither Google Fonts nor any other font service.

## Using another Supabase project

The address and the public key of the project are at the top of `src/game.js`, in the `CFG` constant. A free Supabase project is enough. No table is needed, only the Realtime service is used. After a change, run `python3 build.py` again.

Without a reachable relay, the game can still be played alone, against Manju.

## Changing the game

`index.html` is assembled from three files in `src/`:

- `head.html` holds the styles and the page. Its text is in French, and the English text is in the `data-en` attributes.
- `pre.js` picks the language and loads three.js and the character model.
- `game.js` holds the game. Every text appears as `L('français','English')`.

`python3 build.py` rebuilds `index.html`. To test with two players without a network, open two tabs with `?local=1&salle=test`: the tabs then talk to each other directly.

## Third-party components

| Component | Origin | Licence |
|---|---|---|
| three.js r160 (`vendor/three/`) | github.com/mrdoob/three.js | MIT, text in `vendor/three/LICENSE` |
| Character model `Xbot.glb` | Examples of the three.js repository; the character comes from Mixamo (Adobe) | Terms to be checked, see below |
| Inter and Barlow Condensed fonts (`fonts/`) | `@fontsource` npm packages | SIL Open Font License 1.1, texts in `fonts/` |
| supabase-js 2.120.0 | Loaded from jsDelivr | MIT |
| "Jingle Bells" melody | James Pierpont, 1857 | Public domain |

The two photographs embedded in the game (the lift doors, the shop window across the street) come from videos shot by the firm.

## Points to decide before going live

1. **Licence of the code.** The repository does not yet contain a `LICENSE` file for the firm's own code. Without a licence, the code is visible but nobody is allowed to reuse it.
2. **`Xbot.glb` model.** If the firm prefers not to redistribute this file, deleting it from the repository is enough: the game then loads it from the three.js repository (a request to `raw.githubusercontent.com`). If no model can be loaded, the game shows simplified characters.
3. **Supabase project.** The configured project is the one used for the party. Its public key is visible in the code, which is what Supabase intends for this kind of key. A project dedicated to the website would allow quotas to be followed separately.
4. **Real shop signs and institutions in the scenery.** The scenery uses real signs and names (the shop across the street, a telecom operator, an insurer, a café, SBB, tl) and features FINMA and the Federal Data Protection Commissioner as parody. The firm decides whether these stay as they are in a public version.
5. **Title of the introduction.** The "id est VICE" screen is a visual pastiche of the 1980s.
6. **Players' photos.** Adding a photo remains possible. As rooms are private by default, a photo is only sent to people who received the invitation link.
