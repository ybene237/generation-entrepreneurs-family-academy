# GÉNÉRATION ENTREPRENEURS – Family Academy

**Apprendre aujourd'hui. Entreprendre demain.**

Family Academy est un projet de plateforme éducative familiale conçu pour accompagner les enfants et les adolescents dans le développement de compétences utiles à leur autonomie, leur confiance en eux et leur capacité à créer de la valeur.

Le projet s'adresse aux familles qui souhaitent compléter l'éducation scolaire par des apprentissages pratiques autour de l'argent, de l'entrepreneuriat, du numérique et de l'intelligence artificielle, ainsi que des compétences de vie.

> **Statut du projet :** plateforme en cours de conception et de développement. Les orientations pédagogiques générales sont définies ; le référentiel détaillé, les parcours de formation et les fonctionnalités privées restent à formaliser et à construire.

## 1. Vision du projet

Family Academy ambitionne de proposer un parcours éducatif progressif et continu, de 5 à 16 ans, qui aide chaque enfant à découvrir ses capacités, à développer son esprit d'initiative et à apprendre à agir de manière responsable.

L'approche repose sur quatre académies complémentaires :

1. **Académie de l'Argent Intelligent** – comprendre la valeur de l'argent, apprendre à faire des choix et développer de bonnes habitudes financières.
2. **Académie des Petits Entrepreneurs** – observer les besoins, imaginer des solutions, créer de la valeur et découvrir les bases de l'entrepreneuriat.
3. **Académie du Numérique et de l'IA** – développer une culture numérique, comprendre les usages du digital et découvrir l'intelligence artificielle de façon adaptée à l'âge.
4. **Académie de la Vie Réussie** – renforcer la confiance en soi, la communication, la discipline, la coopération et les compétences nécessaires à la vie quotidienne.

Les détails de la vision et du positionnement sont documentés dans [docs/vision.md](docs/vision.md) et [docs/positionnement.md](docs/positionnement.md).

## 2. Public et organisation des parcours

Le programme est conçu pour trois groupes d'âge :

| Groupe | Âges | Orientation générale |
|---|---:|---|
| Petits Explorateurs | 5 à 7 ans | Découvrir, observer, jouer et exprimer ses idées |
| Jeunes Bâtisseurs | 8 à 11 ans | Comprendre, expérimenter, coopérer et réaliser |
| Jeunes Créateurs | 12 à 16 ans | Concevoir, entreprendre, analyser et gagner en autonomie |

Le parcours est pensé comme une **aventure éducative continue**, organisée en cycles renouvelables de 24 semaines. Un cycle n'est pas une formation unique qui clôt le parcours : chaque nouveau cycle propose des apprentissages et des réalisations plus approfondis.

La progression doit tenir compte de l'âge, de la maturité et des compétences effectivement démontrées. Elle ne repose donc pas uniquement sur l'âge ou sur une compétition entre enfants.

Les objectifs précis, les compétences attendues et les modalités d'évaluation seront définis dans le référentiel pédagogique à venir.

## 3. Principes éducatifs

- **Continuité :** chaque cycle s'appuie sur les acquis précédents.
- **Progressivité :** les défis et les réalisations gagnent en complexité.
- **Personnalisation :** chaque enfant avance à son rythme, selon ses acquis et sa maturité.
- **Apprentissage par l'action :** les notions sont mises en pratique dans des activités et des projets concrets.
- **Reconnaissance :** les efforts, les progrès et les réalisations sont valorisés sans classement systématique des enfants.
- **Responsabilité :** les apprentissages encouragent des choix réfléchis, respectueux et utiles aux autres.

## 4. La plateforme

Le dépôt contient actuellement le socle d'une application web construite avec Next.js. La première interface publique présente le projet, ses quatre académies et une introduction à l'espace parents.

Les espaces privés pour les enfants et les parents, le suivi individualisé des compétences, les activités pédagogiques et les rapports de progression font partie des fonctionnalités envisagées. Ils ne doivent pas être considérés comme déjà opérationnels tant qu'ils n'ont pas été développés et validés.

## 5. Technologies utilisées

Technologies actuellement présentes dans le projet :

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Motion for React](https://motion.dev/) pour les animations d'interface

Les choix relatifs à la base de données, à l'authentification et à l'hébergement seront précisés dans la documentation technique au fur et à mesure de leur mise en œuvre.

## 6. Installation et lancement en local

### Prérequis

- Node.js
- npm
- Git

### Récupérer le projet

```bash
git clone https://github.com/ybene237/generation-entrepreneurs-family-academy.git
cd generation-entrepreneurs-family-academy
```

### Installer les dépendances

```bash
npm install
```

### Lancer le serveur de développement

```bash
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

### Commandes utiles

```bash
npm run dev     # serveur de développement
npm run lint    # vérification ESLint
npm run build   # compilation de production
npm run start   # lancement du serveur de production compilé
```

## 7. Organisation documentaire

La documentation du projet est conservée dans le dossier docs/.

| Document | Rôle |
|---|---|
| [Vision](docs/vision.md) | Raison d'être, ambition, mission et principes fondateurs |
| [Positionnement](docs/positionnement.md) | Public cible, besoins des familles et proposition de valeur |

Les documents relatifs à l'offre pédagogique détaillée, au référentiel de compétences et à l'architecture fonctionnelle seront ajoutés après validation de leurs contenus.

## 8. État d'avancement et méthode de travail

Le développement s'effectue progressivement, avec validation des évolutions avant leur intégration à la branche principale.

- **main** : version de référence stable.
- **feature/espace-parents** : branche de développement des évolutions en cours.

Les modifications sont d'abord réalisées sur une branche de travail, puis récupérées et testées localement. Aucune fusion dans main ne doit être effectuée sans validation explicite.

## 9. Ressources

- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation React](https://react.dev/learn)
- [Documentation TypeScript](https://www.typescriptlang.org/docs/)
- [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- [Documentation Motion](https://motion.dev/docs)

---

**GÉNÉRATION ENTREPRENEURS – Family Academy**  
*Apprendre aujourd'hui. Entreprendre demain.*
