# Ikanexis — Cinabre

**ΜΗΔΕΝ ΑΓΑΝ — rien de trop.**

Ikanexis est le nom commercial de la micro-entreprise d'ingénierie logicielle de Romain Goussu. Ce système décrit l'identité « Cinabre » : le compas-rasoir, la palette encre / marbre / cinabre et la typographie lapidaire.

## L'idée

Le nom est un néologisme grec : **ἱκανός** (*hikanós*, « suffisant, capable ») + **ἕξις** (*héxis*, la disposition acquise par la pratique, chez Aristote). Faire juste assez, et le faire bien.

Il s'inscrit dans une filiation : le laconisme spartiate (dire le maximum avec le minimum), le rasoir d'Ockham (ne pas multiplier les entités sans nécessité) et la maxime de Delphes *mèdèn agan*. Le credo : construire du logiciel avec une efficacité impitoyable, ancré dans l'état de l'art.

La marque met en scène **l'ingénieur grec, rasoir en main** : un compas dont une branche est une lame de rasoir. Il forme un Λ (le lambda de la Laconie), remplace le A du nom (IK▲NEXIS) et trace un arc rouge, ce qui est juste assez.

## Ton

- **Laconique.** Phrases courtes, un verbe par idée. On coupe ce qui n'apporte rien.
- **Précis.** Des chiffres, des noms, des engagements vérifiables ; jamais de superlatifs.
- **Sobre, pas froid.** Pas d'emoji ni de jargon marketing dans les documents.
- Exemple : « Prestations de développement informatique au temps passé (jours de 7 h), selon l'accord mensuel préalable. » plutôt que « Nous mettons notre expertise au service de vos ambitions ».

## Logo

Les fichiers sont dans **Assets** (groupes *Logos*, *Sceaux*, *Icônes*). Tous sont vectorisés : aucune police à installer.

| Variante | Fichier | Usage |
|---|---|---|
| Logotype | `ikanexis-logotype-*` | Logo principal : site, devis, slides |
| Horizontal | `ikanexis-horizontal-*` | En-têtes de facture, signature de mail, bandeaux |
| Symbole | `ikanexis-symbole-*` | Avatar, tampon, petits espaces |
| Sceau FR / EN | `ikanexis-sceau-*` | Cachet sur livrables, réseaux, signature |
| Icône | `ikanexis-app-cinabre`, `favicon`, `ikanexis-avatar-encre` | Navigateur, mobile, GitHub |

Suffixes : `encre` sur fond clair, `blanc` sur fond sombre, `mono` en une seule couleur (impression, gravure).

**Tailles minimales** : logotype 120 px / 30 mm · horizontal 140 px / 35 mm · symbole détaillé 48 px (en dessous, `favicon`) · sceau 96 px / 25 mm.

**Zone de protection** : autour de chaque logo, au moins deux fois le diamètre du pivot du compas.

**À ne pas faire** : étirer ou déformer · changer la couleur du tranchant · ajouter ombre, dégradé ou contour · poser la version `encre` sur un fond foncé · recomposer IKANEXIS dans une autre police que Cinzel Black.

## Couleurs

Une couleur d'accent, une seule, et toujours au même endroit : **le tranchant et l'arc**. Le reste est encre et marbre.

- `encre` #141414 et `marbre` #EFEDE8 : les deux couleurs de la marque, en grands aplats.
- `cinabre` #D7261E : le rouge des copistes antiques. Graphismes, filets, tranchant ; **jamais de texte courant sur marbre** (4,3:1).
- `cinabre-texte` #C4221B : liens, petits labels, couleur de marque dans Pennylane (5,0:1 sur marbre).
- `cinabre-clair` #FF5A4E : l'accent sur fond encre (6,0:1).
- `pierre` #5E5A52 : texte secondaire (5,9:1).

Dans les interfaces, utiliser les jetons sémantiques (`surface`, `text`, `text-muted`, `accent`, `accent-text`, `border`, `border-strong`) : ils basculent avec le thème sombre. Tous les couples texte / fond passent 4,5:1 dans les deux thèmes.

## Typographie

- **Cinzel Black** (`display`) : logotype, titres. Capitales lapidaires romaines. Jamais sous 20 px.
- **Inter** (`sans`) : tout le texte courant, les mentions, les étiquettes.
- **JetBrains Mono** (`mono`) : code, références, numéros de facture, valeurs.
- **Noto Serif Bold** (`greek`) : uniquement la maxime ΜΗΔΕΝ ΑΓΑΝ (Cinzel n'a pas de glyphes grecs).

Toutes sous licence SIL OFL 1.1, usage commercial libre. Sur le web, héberger les fichiers soi-même (RGPD) plutôt que via l'API Google Fonts.

## Forme et mise en page

- Angles vifs par défaut (`radius-none`) : la marque est taillée net. `radius-sm` pour les contrôles, `radius-full` pour le sceau.
- Des filets, pas d'ombres. Un filet cinabre de 4 px peut souligner un titre ou border le haut d'un document.
- Beaucoup de marbre, peu d'éléments : le vide fait partie de la marque.

## Composants

Des **web components natifs** (custom elements, DOM léger, aucun framework), mis en page avec les primitives de **planks** (`@rgoussu.dev/planks` : `<stack-pk>`, `<cluster-pk>`, `<switcher-pk>`, `<grid-pk>`…). Charger dans l'ordre : `tokens.css`, `components/bundle.css`, `components/lib/planks.umd.js`, puis `components/bundle.js`. Les éléments ne lisent que des jetons : ils basculent seuls en thème sombre, et fonctionnent dans n'importe quelle page HTML, React, Vue ou Svelte.

- **Marque** : `<ikx-logo>` (logotype, horizontal, symbole, dessiné en direct), `<ikx-maxim>` (ΜΗΔΕΝ ΑΓΑΝ · traduction FR ou EN).
- **Actions** : `<ikx-button>` (rend un `<button>` ou un `<a>` natif ; primary en aplat encre, secondary, quiet souligné de cinabre), `<ikx-link>`.
- **Formulaires** : `<ikx-field>` (libellé, contrôle natif, aide, erreur ; participe aux formulaires sans code).
- **Contenu** : `<ikx-badge>`, `<ikx-card>`, `<ikx-rule>`, `<ikx-section-title>`.
- **Documents** : `<ikx-document-header>` avec ses `<ikx-party>`, et `<ikx-line-items>` avec ses `<ikx-line>` pour devis et factures (totaux recalculés à chaque modification, franchise de TVA par défaut).

`bundle.css` relie l'échelle de planks aux jetons Ikanexis : `--s-3` à `--s5` valent `space-1` à `space-24`, `--measure` 66ch, `--font-family` la police `sans`. `<stack-pk space="var(--s1)">` tombe donc sur la grille de 4 px de la marque. Ne pas charger `planks/tokens.css` ni `planks/styles.css` par-dessus.

Règle commune : le cinabre n'est jamais un fond de bouton ni un fond de surface. Il reste au tranchant : filets, soulignements, focus, un badge « à traiter ». Comme pour planks, ne liez pas l'attribut `style` d'un framework sur un élément `ikx-` : configurez-les par attributs.

## Iconographie

Pas de jeu d'icônes propre. Le compas-rasoir est le seul pictogramme de marque. Pour une interface, utiliser un jeu au trait simple et régulier (épaisseur 1,5–2 px), en `text` ou `text-muted`, jamais en couleur d'accent.
