---
schemaVersion: "1.0"
name: "Portfolio Yves AKOTO"
description: "Une page blanche et aérée, dans l'esprit de rosasbehoundja.github.io : titres de section fins et espacés, filets gris, logos dans le texte, événements en deux volets et un vert réservé aux liens."
status: "active"
platforms:
  - "web"
modes:
  - "light"

colors:
  background: "#FFFFFF"
  surface: "#F9F9F9"
  text-primary: "#242424"
  text-secondary: "#666666"
  label: "#707070"
  divider: "#EDEDED"
  link: "#12805C"
  link-hover: "#0B5A40"
  focus: "#12805C"
  quote: "#CFE8DC"
  cv: "#1D4ED8"
  cv-hover: "#1E3A8A"
  tag-event: "#2A6CA3"
  tag-event-bg: "#EAF3FB"
  tag-career: "#69429A"
  tag-career-bg: "#F0E8F8"
  tag-learning: "#8A5A00"
  tag-learning-bg: "#FDF3DC"
  illustration-accent: "#F6C453"

typography:
  font-families:
    primary: "'Outfit', system-ui, sans-serif"
    mono: "ui-monospace, 'Cascadia Code', Menlo, Consolas, monospace"
  site-name: { fontFamily: "{typography.font-families.primary}", fontSize: "2rem", fontSizeCompact: "1.75rem", fontWeight: "700", lineHeight: "1.15", letterSpacing: "0.02em" }
  section-label: { fontFamily: "{typography.font-families.primary}", fontSize: "1.125rem", fontSizeCompact: "1.0625rem", fontWeight: "250", lineHeight: "1.6", letterSpacing: "0.4em", letterSpacingCompact: "0.3em" }
  post-title: { fontFamily: "{typography.font-families.primary}", fontSize: "2.75rem", fontSizeCompact: "2rem", fontWeight: "700", lineHeight: "1.2", letterSpacing: "0" }
  year: { fontFamily: "{typography.font-families.primary}", fontSize: "2.5rem", fontSizeCompact: "2rem", fontWeight: "250", lineHeight: "1.2", letterSpacing: "0" }
  heading: { fontFamily: "{typography.font-families.primary}", fontSize: "1.5rem", fontWeight: "700", lineHeight: "1.35", letterSpacing: "0" }
  body: { fontFamily: "{typography.font-families.primary}", fontSize: "1.125rem", fontSizeCompact: "1.0625rem", fontWeight: "400", lineHeight: "1.6", letterSpacing: "0" }
  nav: { fontFamily: "{typography.font-families.primary}", fontSize: "1rem", fontWeight: "400", lineHeight: "1.6", letterSpacing: "0" }
  meta: { fontFamily: "{typography.font-families.primary}", fontSize: "0.875rem", fontWeight: "400", lineHeight: "1.6", letterSpacing: "0" }
  code: { fontFamily: "{typography.font-families.mono}", fontSize: "0.9375rem", fontWeight: "400", lineHeight: "1.6", letterSpacing: "0" }

spacing:
  xs: "4px"
  sm: "8px"
  md: "18px"
  lg: "24px"
  xl: "48px"

radius:
  none: "0"
  sm: "4px"
  event: "10px"
  blob: "62% 38% 34% 66% / 52% 40% 60% 48%"

borders:
  divider: "1px solid {colors.divider}"
  quote: "2px solid {colors.quote}"
  focus: "2px solid {colors.focus}"

elevation:
  none: "none"

motion:
  fast: "120ms"
  easing-standard: "ease-out"
  reduced-motion: "aucune transition"

layout:
  container: { max-width: "912px", gutter: "24px" }
  reading-width: "736px"
  side-column: { default: "108px", compact: "64px" }
  year-column: "132px"
  breakpoints: { compact: "768px", narrow: "480px" }

components:
  link: { textColor: "{colors.link}", textColorHover: "{colors.link-hover}", focus: "{borders.focus}" }
  nav-link: { typography: "{typography.nav}", textColor: "{colors.text-secondary}", textColorHover: "{colors.link}", textColorCurrent: "{colors.text-primary}", minHeight: "44px" }
  portrait: { size: "144px", sizeCompact: "96px", sizeSmallest: "80px", radius: "{radius.blob}", frameColor: "{colors.quote}" }
  event: { padding: "12px", radius: "{radius.event}", backgroundHover: "{colors.surface}", backgroundSelected: "{colors.surface}", focus: "{borders.focus}" }
  cv-button: { typography: "{typography.nav}", textColor: "{colors.cv}", textColorHover: "{colors.cv-hover}", backgroundHover: "{colors.surface}", border: "1px solid currentColor", radius: "{radius.sm}", height: "34px", minHeight: "44px", focus: "{borders.focus}" }
  quote: { border: "{borders.quote}", paddingLeft: "20px" }
  code-block: { backgroundColor: "{colors.surface}", typography: "{typography.code}", radius: "{radius.sm}", padding: "{spacing.md}" }

accessibility:
  contrast-standard: "WCAG-2.2-AA"
  minimum-target-height: "44px"
  reduced-motion: "{motion.reduced-motion}"
---

# Design system du portfolio

Les valeurs exactes sont dans l'en-tête YAML. Elles sont reprises sous forme de variables dans [src/styles/site.css](src/styles/site.css). Le contenu des pages est décrit dans [PAGES.md](PAGES.md).

## Vue d'ensemble

Le site suit de près le style de rosasbehoundja.github.io. Le fond reste blanc et le texte porte la page. Le caractère vient des titres de section très fins, des logos glissés dans les phrases, des petites étiquettes de couleur et des illustrations au trait.

### Par rapport à la référence

| Repris | Propre à ton site |
|---|---|
| Largeur de 912 px, étiquettes fines et espacées | Police Outfit au lieu de Outfit ; liens verts au lieu de bleus |
| Nom en capitales, icônes de contact, portrait | Portrait dans une forme organique, bordée de vert clair |
| Titres de section en capitales fines, espacées | Illustrations dessinées pour tes sujets |
| Événements en deux volets | Sans JavaScript ; sur mobile, le détail s'ouvre sous l'événement |
| Grandes années légères et icônes de date dans le blog | Un résumé d'une phrase par article |
| Image dans la marge des sections de Misc. | Dates et titres de section plus foncés, pour rester lisibles |

## Principes

1. **Le texte porte la page.** Les images l'accompagnent et montrent quelque chose de réel : un certificat, un logo, un schéma, une photo.
2. **Le vert signifie « cliquable ».** Les autres couleurs n'apparaissent que sur les étiquettes d'événements et dans les illustrations.
3. **Beaucoup d'air.** 48 px en haut et en bas de chaque section, un filet pleine largeur entre elles.
4. **Presque pas de JavaScript.** Astro compile le site en HTML et CSS. Seule exception : le clic sur le nom, qui en change la police.

## Fondations

### Couleur

| Jeton | Usage | Contraste |
|---|---|---|
| `text-primary` | Texte, titres, page active | 15,5:1 sur blanc |
| `text-secondary` | Navigation, dates, auteurs, pied de page | 5,7:1 sur blanc |
| `label` | Titres de section, années | 4,9:1 sur blanc |
| `link` | Liens | 4,9:1 sur blanc, 3,1:1 avec le texte voisin |
| `tag-event` | Étiquette « Event » | 5,0:1 sur son fond |
| `tag-career` | Étiquette « Career » | 6,2:1 sur son fond |
| `tag-learning` | Étiquette « Learning » | 5,4:1 sur son fond |

Les liens ne sont pas soulignés au repos. L'écart de 3:1 avec le texte voisin compense : garder ce seuil si tu changes le vert.

### Typographie

**Outfit** partout (licence SIL OFL, fichier variable hébergé dans `public/fonts/`).

Au clic, le nom passe par 14 autres polices Google Fonts, puis revient à Outfit. Les fichiers, réduits aux lettres A à Z, sont dans `public/fonts/name/` et chargés au clic. Les écritures manuscrites et gothiques sont écrites « Yves AKOTO ». Chaque taille est réglée pour que le nom ne dépasse jamais sa largeur en Outfit.

| Style | Où |
|---|---|
| `site-name` | Ton nom, en capitales ; c'est un bouton, de hauteur fixe |
| `section-label` | About, Events, Projects, Certificates, en capitales |
| `post-title` | Titre en haut d'un article |
| `year` | Années du blog |
| `heading` | Titres dans la liste du blog, intertitres d'article |
| `body` | Paragraphes, listes ; graisse 600 pour le titre d'un événement |
| `nav`, `meta`, `code` | Navigation, dates, code |

Les capitales viennent du CSS : dans le HTML, écrire « About » et non « ABOUT ». Réserver l'espacement large aux titres de section.

### Espacement et formes

`md` entre deux paragraphes, `lg` entre une image et son texte, `xl` autour des sections. Pas d'ombre. Seuls l'événement sélectionné et le portrait ont des formes très arrondies.

### Icônes et images

- **Icônes** : Font Awesome Free 5 (CC BY 4.0), regroupées dans `src/components/Icon.astro`. Seulement pour les contacts, le CV, les dates et le temps de lecture.
- **Logos** : à 1,2 fois la taille du texte, devant le nom de l'organisation, à sa première mention. `alt` vide, puisque le nom suit.
- **Logos des certificats** : pastilles rondes de 38 px. Quand il y en a deux, le premier recouvre en partie le second (IBM ou Excel devant Coursera).
- **Illustrations de Misc.** : carré de 108 px, trait noir de 2,5 px, vert et jaune `illustration-accent`.
- **Portrait** : fichier carré, au moins 288 × 288 px, visage centré et un peu d'espace autour, car la forme rogne les coins. Astro le redimensionne. Il s'affiche dans une forme organique (`radius.blob`), devant la même forme en vert clair `quote`, tournée de 24° et agrandie de 5 %. Sans animation. Les initiales prennent le même cadre. Taille : 144 px, 96 px sous 768 px, 80 px sous 360 px.
- **Dessins d'articles** : personnages et objets au trait, même palette que les illustrations. Une vraie photo les remplace dès qu'elle existe.
- **Photos** : Astro les convertit en WebP et les redimensionne. 1500 px de large suffisent.

## Mise en page et responsive

| Largeur | Comportement |
|---|---|
| Plus de 768 px | Conteneur de 912 px ; événements en deux volets ; années et illustrations dans la marge gauche |
| 768 px ou moins | Une colonne ; le détail d'un événement s'ouvre sous lui ; années et illustrations au-dessus du texte |
| 560 px ou moins | Liens et icônes de l'en-tête plus rapprochés |
| 480 px ou moins | Sur les pages intérieures, les icônes de contact et le bouton CV passent sous la navigation |
| 380 px ou moins | Icônes encore plus rapprochées et bouton CV plus étroit, pour tenir sur une ligne à côté du portrait |

Le texte d'un article est limité à 736 px. Aucun défilement horizontal à 320 px, sauf dans les blocs de code.

## Composants

### En-tête

Un filet en haut de page, 48 px sous le bord. Sur l'accueil : nom, icônes, navigation, portrait aux deux tiers de la largeur. Ailleurs : nom, puis navigation et icônes sur une ligne, séparées par un trait. Au survol, un lien prend un fond gris très clair. Sur les pages intérieures, la page active est en gras et en noir.

Le bouton CV termine la rangée d'icônes, sur toutes les pages : icône seule, en bleu (`cv`, #1d4ed8, 6,7:1 sur blanc), sans contour, nom accessible et infobulle « CV (PDF) », fond gris très clair au survol. Le cadre mesure 34 px de haut, la zone cliquable 44 px. Il ouvre le PDF dans un nouvel onglet et n'apparaît que si `public/cv.pdf` existe.

### Événements

À gauche, une liste de 500 px de haut qui défile. Chaque événement a une date, une étiquette (Event, Career ou Learning) et une phrase en graisse 600. À droite, le détail de l'événement sélectionné : une image ou une citation, puis une ou deux phrases avec leurs liens.

Chaque événement est un bouton radio dans un `label`, et `:has(:checked)` affiche le détail. Au clavier, les flèches passent d'un événement à l'autre.

### Entrée de blog

Titre noir qui devient vert au survol, date et temps de lecture avec icônes, résumé, puis une image si l'article en a une. Un filet sépare deux articles.

### Article

Le titre et la date forment une section à part, fermée par un filet. Le corps suit avec un interligne de 1,75.

### Section avec illustration

Illustration à gauche, titre et liste à droite. Les liens favoris forment une grille de deux colonnes.

### Citation et code

Citation : trait vert clair à gauche, auteur dessous précédé d'un tiret. Code : fond `surface`, défilement horizontal interne, accessible au clavier avec `tabindex="0"`.

## Accessibilité

Objectif WCAG 2.2 AA. Chaque page a un lien « Skip to content », un seul `h1` (masqué visuellement sur Blog et Misc.) et un contour vert au focus. Les icônes de contact portent un `aria-label` ; celui du bouton CV est « CV (PDF) ». Les contrastes sont calculés à partir des jetons.

## À faire, à éviter

| À faire | À éviter |
|---|---|
| Illustrer un événement avec sa vraie photo | Une image décorative trouvée en ligne |
| Utiliser l'une des trois étiquettes existantes | Créer une étiquette pour un seul événement |
| Un logo à la première mention | Un logo à chaque mention |

## Points ouverts

- Photo du Next Fintech Forum à fournir ; un dessin la remplace.
- Les logos appartiennent à leurs organisations et viennent de leurs sites officiels.
- Reste à tester sur un vrai téléphone et avec un lecteur d'écran.
