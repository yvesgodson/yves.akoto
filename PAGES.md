# Description des pages

Le style est défini dans [DESIGN.md](DESIGN.md). Ce document décrit la structure et le contenu. Les textes du site sont en anglais, comme sur ton ancien portfolio ; ceux proposés ici viennent de `profile.ts`, des pages et des articles de l'ancien site. **[À fournir]** signale une information que je n'ai pas trouvée.

## Plan du site

| Page | Adresse | Fichier |
|---|---|---|
| Accueil (About, Events) | `/` | `src/pages/index.astro` |
| Blog | `/blog/` | `src/pages/blog/index.astro` |
| Article | `/blog/nom-de-l-article/` | `src/content/posts/nom-de-l-article.md` |
| Misc. | `/misc/` | `src/pages/misc.astro`, contenu dans `src/data/misc.ts` |
| Page introuvable | – | `src/pages/404.astro` |
| Flux RSS | `/rss.xml` | `src/pages/rss.xml.js` |

Le site utilise Astro, un framework qui transforme ces fichiers en HTML statique.

```
portfolio/
  src/
    content/posts/     un fichier Markdown par article
    content/events/    un fichier Markdown par événement
    data/              contacts, projets, liens, certificats, citations
    pages/             les pages
    components/        en-tête, événements, icônes...
    styles/site.css    le style
    assets/            images, logos, certificats
  public/              police, favicon, cv.pdf
```

### Où va l'ancien contenu

| Ancienne page | Nouvelle place |
|---|---|
| Home, About | Accueil, section About |
| Experiences | About pour le récit, Events pour les dates |
| Projects | Misc., section Projects |
| Skills | Supprimée ; les outils sont cités dans les projets |
| Certificates | Misc., section Certificates |
| Blog | Blog |

## 1. Accueil

**But** : en trente secondes, un recruteur ou un chercheur sait qui tu es, ce que tu as fait, ce que tu cherches et comment t'écrire.

```
──────────────────────────────────────────────────────
   YVES AKOTO                             ┌─────────┐
   [email] [github] [linkedin] [CV]       │  photo  │
                                          │         │
   About  Blog  Misc.                     └─────────┘
──────────────────────────────────────────────────────
   A B O U T

   I'm a final-year computer science student at the
   [logo] University of Abomey-Calavi...
──────────────────────────────────────────────────────
   E V E N T S

   ┌──────────────────────┐    [ dessin ou photo ]
   │ November 2026        │
   │ Event                │
   │ I attended the Next  │
   │ Fintech Forum 2026.  │    I went on November 26
   └──────────────────────┘    thanks to...
     September 2026
     Learning
     I completed the Aspire
     Leaders Program.
──────────────────────────────────────────────────────
   © 2026 Yves AKOTO
```

### En-tête

| Élément | Destination |
|---|---|
| Ton nom | Change de police à chaque clic ; le choix est gardé d'une page à l'autre |
| Email | `https://mail.google.com/mail/?view=cm&fs=1&to=akotchaye07@gmail.com` (nouveau message Gmail, dans un nouvel onglet) |
| GitHub | `https://github.com/yvesgodson` |
| LinkedIn | `https://www.linkedin.com/in/yves-akoto` |
| RSS | `/rss.xml` |
| Bouton CV | `/cv.pdf`, dans un nouvel onglet |
| About | `/` |
| Blog | `/blog/` |
| Misc. | `/misc/` |

Le site n'affiche pas ton numéro de téléphone, mais le CV actuel (`public/cv.pdf`) le contient.

Si `public/cv.pdf` est retiré, le bouton disparaît.

### Section About

Quatre blocs, dans cet ordre : qui tu es, ce que tu as fait, ce que tu fais maintenant, ce que tu cherches. Environ 170 mots. Texte proposé :

> I'm a final-year computer science student at the University of Abomey-Calavi in Benin, specializing in AI and machine learning.
>
> From May to August 2026, I was an AI developer intern at WAOUH MONDE in Cotonou. I built customer-service agents with n8n and WhatsApp, [an agent that finds and ranks public requests for proposals](/blog/osint-agent-n8n/), and a Next.js app for rating telephone advisors. The summer before, I interned at HOMINTEC Engineering Services, where I made a text summarizer and a system that turns audio into generated images.
>
> What I'm up to now:
>
> - teaching myself quantum computing, software engineering and finance;
> - exploring research on autonomous, self-learning AI;
> - learning how fintech and financial inclusion are developing in Africa.
>
> I want to become a forward deployed engineer and build AI that is useful in Africa. I'm looking for an internship in AI engineering or research. If you have one in mind, [write to me](https://mail.google.com/mail/?view=cm&fs=1&to=akotchaye07@gmail.com).

L'université, WAOUH MONDE et HOMINTEC portent leur logo et un lien vers leur site.

### Section Events

J'ai compris « events » au sens de la section « Latest » de la référence : les événements auxquels tu participes et les étapes de ton parcours, du plus récent au plus ancien.

| Date | Étiquette | Événement | Détail à droite |
|---|---|---|---|
| November 2026 | Event | I attended the Next Fintech Forum 2026. | Dessin, lien vers l'article |
| September 2026 | Learning | I completed the Aspire Leaders Program. | Certificat |
| August 2026 | Career | I finished my internship at WAOUH MONDE. | Logo, lien vers l'article sur l'agent |
| May 2026 | Career | I joined WAOUH MONDE as an AI developer intern. | Logo, missions |
| June 2025 | Career | I started an internship at HOMINTEC Engineering Services. | Logo, missions |
| September 2023 | Learning | I started studying computer science at the University of Abomey-Calavi. | Logo, spécialité |

Règles :

- une ou deux phrases à la première personne, commençant par l'action ;
- un événement qui mérite plus renvoie vers un article, où va le reste des photos ;
- une seule étiquette par événement : Event, Career ou Learning ;
- le premier événement est sélectionné à l'ouverture de la page.

## 2. Blog

**But** : parcourir les articles et en choisir un.

```
──────────────────────────────────────────────────────
   Yves AKOTO
   About  Blog  Misc.
──────────────────────────────────────────────────────
   Blog

   2026        I am teaching myself web development
               Dec 8, 2026 · 1 min read
               I'm on course 5 of 12 of IBM's full-stack
               JavaScript certificate.

               I will be part of the YEL Winter Cohort
               Dec 8, 2026 · 1 min read
               Sixteen days of economics and finance
               online, starting December 19.

               Looking back at the Next Fintech Forum
               Nov 29, 2026 · 2 min read
               What a fintech founder told me about trust.

               Building an OSINT agent with n8n and LLMs
               Oct 1, 2026 · 1 min read
               How I automated the search for public
               requests for proposals.
──────────────────────────────────────────────────────
```

- Pas de titre visible ni d'introduction : la navigation indique déjà la page.
- Articles groupés par année, du plus récent au plus ancien. L'année est un `h2` dans la colonne de gauche et passe au-dessus du groupe sur mobile.
- Chaque entrée : titre, date, temps de lecture (mots ÷ 200, arrondi au supérieur), résumé d'une phrase.
- Une image par article si elle existe, comme le schéma de l'agent OSINT.
- Pas d'étiquettes, de recherche ni de pagination.

## 3. Article

**But** : lire confortablement.

```
──────────────────────────────────────────────────────
   Yves AKOTO
   About  Blog  Misc.
──────────────────────────────────────────────────────
   Looking back at the Next Fintech Forum
   Nov 29, 2026 · 2 min read

   Texte de l'article...

   │ Citation
   │ Auteur

   [ photo ]
   Légende

   ← Blog
──────────────────────────────────────────────────────
```

- « Blog » reste en surbrillance dans la navigation, avec `aria-current="true"`.
- Éléments permis : intertitres, paragraphes, listes, liens, citations, code, images avec légende.
- Plusieurs photos se suivent dans la colonne, sans galerie.
- L'image de l'article s'affiche sous le titre.
- À la fin, un seul lien : « ← Blog ». Pas de commentaires ni de boutons de partage.

### Corrections avant de publier les deux articles existants

**Next Fintech Forum**

- Trois liens vides : le forum, M. Koffi Helmu Bonin, PayGate Global.
- La photo `fintech_image_1` est absente du dossier.
- Vérifier l'orthographe du nom de M. Bonin et lui demander son accord pour la citation et la photo.
- Relire l'anglais. Par exemple, « I participated to » devient « I attended » et « In resume » devient « In short ».

**OSINT agent**

- Le lien vers Waouhmonde n'a pas de `https://`, donc il ne fonctionne pas.
- Relire l'anglais. Par exemple, « How does it works » devient « How it works ».
- Vérifier avec WAOUH MONDE que tu peux décrire ce projet publiquement.

## 4. Misc.

**But** : montrer ce que tu construis et ce qui t'intéresse.

```
──────────────────────────────────────────────────────
   Yves AKOTO
   About  Blog  Misc.
──────────────────────────────────────────────────────
   [dessin]   P R O J E C T S
              • VRP Optimization System (2026). Plans...
──────────────────────────────────────────────────────
   [dessin]   F A V O R I T E   L I N K S
              Nom du site           Nom du site
──────────────────────────────────────────────────────
   [dessin]   C E R T I F I C A T E S
              • Aspire Leaders Program — Aspire Institute
──────────────────────────────────────────────────────
```

### Projects

Les projets les plus parlants d'abord. Textes proposés :

- **VRP Optimization System** (2026). Plans vehicle routes under operational constraints, using metaheuristics and search algorithms. Python and PostgreSQL. [Code] **[À fournir]**
- **MINI-ML-LIB** (2026). A small machine learning library I wrote from scratch in Python to understand the maths behind the algorithms. [Code] **[À fournir]**
- **RFP agent** (2026). Collects public requests for proposals, scores them with an LLM and emails the relevant ones to the team. Built with n8n at WAOUH MONDE. [[Post](/blog/osint-agent-n8n/)]
- **Audio to image** (2025). Turns an audio recording into a generated image. Built during my internship at HOMINTEC.

Un résultat chiffré vaut mieux qu'un adjectif. Si tu en as un, par exemple la distance économisée par le VRP, ajoute-le.

### Favorite links

Cinq à dix liens, chacun avec une phrase qui dit pourquoi tu y retournes. C'est la partie la plus personnelle de la page, donc la sélection doit venir de toi. **[À fournir]**

Pour t'aider à choisir, un ou deux liens par sujet : IA, finance et fintech, informatique quantique, génie logiciel, et une personne dont tu lis tout.

### « What else » : ce que je recommande

**Certificates**, pour remplacer le carrousel. Chaque titre ouvre l'image du certificat. Le logo de l'organisme le précède.

| Date | Certificat | Organisme | Image |
|---|---|---|---|
| Sep 2026 | Aspire Leaders Program | Aspire Institute | `cert2.jpg` |
| Jun 2026 | Intro to Project Management | IBM, Coursera | `cert4.jpg` |
| Jun 2026 | Excel Fundamentals for Data Analysis | Macquarie, Coursera | `cert6.jpg` |

**Quotes**, trois à cinq phrases qui t'ont marqué. Tu en as déjà une, celle de M. Bonin sur la confiance, une fois son accord obtenu.

À ajouter plus tard, quand tu auras au moins trois éléments :

- **Talks**, pour tes présentations, placée en haut de la page ;
- **Reading**, pour les livres et articles lus, avec une phrase d'avis chacun.

Une section vide ou avec un seul élément n'est pas publiée.

## 5. Page introuvable

En-tête habituel, puis « Page not found » en `h1` et une phrase : « This page doesn't exist or has moved. Go back to the [home page](/) or the [blog](/blog/). »

## Titres et descriptions pour Google et les partages

| Page | `<title>` | Description |
|---|---|---|
| Accueil | Yves AKOTO | Computer science student in Benin, working on AI agents, automation and machine learning. |
| Blog | Blog – Yves AKOTO | Posts by Yves AKOTO on AI, software and fintech. |
| Article | Titre de l'article – Yves AKOTO | Le résumé affiché dans la liste |
| Misc. | Misc. – Yves AKOTO | Projects, favorite links and certificates. |
| 404 | Page not found – Yves AKOTO | Aucune |

Chaque page, sauf la 404, porte aussi `og:title`, `og:description` et `og:image`. L'image est le portrait, ou la première photo de l'article s'il en a une.

## Mettre le site à jour

- **Voir le site sur ton ordinateur** : `npm install` la première fois, puis `npm run dev`.
- **Nouvel article** : copier un fichier de `src/content/posts/` et le modifier. La liste, l'année, le temps de lecture et le flux RSS se mettent à jour seuls.
- **Nouvel événement** : copier un fichier de `src/content/events/` et le modifier. Le plus récent s'affiche en premier.
- **Projet, lien favori, citation, certificat** : ajouter une ligne dans `src/data/misc.ts`. Les sections Favorite links et Quotes apparaissent dès qu'elles ont un élément.
- **Portrait** : déposer `portrait.jpg` (ou `.png`, `.webp`) dans `src/assets/` : une photo carrée, visage centré, au moins 288 × 288 px. Elle remplace les initiales dans le cadre organique.
- **Polices du nom** : la liste et les tailles sont dans `src/components/SiteName.astro`, les fichiers dans `public/fonts/name/`. Les fichiers ne contiennent que les lettres sans accent.
- **CV** : déposer `cv.pdf` dans `public/`. Le bouton « CV » apparaît seul, sur toutes les pages.

Après l'ajout du portrait ou du CV, relancer `npm run dev`.

Le site est déployé sur GitHub Pages par `.github/workflows/astro.yml`, à chaque push sur `main`, à l'adresse https://yvesgodson.github.io/yves.akoto/. Ce sous-dossier est fixé par `base` dans `astro.config.mjs`. Tout lien interne passe donc par `url()` (`src/data/site.ts`) ; dans un fichier Markdown d'événement, écrire `blog/...` sans `/` au début. En local, le site s'ouvre à http://localhost:4321/yves.akoto/.

## Ce qu'il me faut de toi

1. Une version du CV sans numéro de téléphone, si tu ne veux pas le rendre public.
2. Cinq à dix liens favoris, avec une phrase chacun.
3. Les adresses des dépôts VRP et MINI-ML-LIB.
4. Les liens et la photo manquants de l'article sur le forum.
5. La confirmation que tu cherches toujours un stage.
