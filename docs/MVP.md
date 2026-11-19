# MVP – Première version fonctionnelle

**Projet :** GÉNÉRATION ENTREPRENEURS – Family Academy  
**Statut :** Périmètre proposé pour validation  
**Cible initiale :** pilote familial, extensible ensuite à plusieurs familles.

## 1. Objectif du MVP
Permettre à un parent de créer un espace familial sécurisé, d'ajouter les profils de ses enfants, de leur donner accès à des contenus pédagogiques adaptés à leur âge et de suivre leur progression depuis un tableau de bord parent.

## 2. Utilisateurs et rôles du MVP
- **Propriétaire / super-administrateur :** contrôle technique et administration globale.
- **Parent :** crée et gère son espace familial, les profils enfants et le suivi.
- **Enfant :** accède à son espace pédagogique et à ses activités.
- **Second parent :** sera invité avec son propre compte; l'invitation et les permissions seront intégrées dans une étape dédiée.

Les comptes des parents sont individuels. Les enfants ne partagent pas un profil.

## 3. Fonctionnalités incluses dans le MVP

### A. Site et expérience
- Page d'accueil de présentation.
- Interface responsive, priorité smartphone.
- Langue française au lancement; structure prévue pour l'anglais.
- Navigation claire entre espace parent et espace enfant.

### B. Authentification et famille
- Inscription et connexion du parent.
- Création d'un espace familial.
- Déconnexion et récupération de compte selon les possibilités du fournisseur d'authentification.
- Isolation stricte des données entre familles.
- Préparation du mécanisme d'invitation du second parent, livré dans une étape suivante.

### C. Profils enfants
- Création, modification et désactivation d'un profil enfant.
- Prénom ou pseudonyme d'affichage, tranche d'âge et avatar illustré prédéfini.
- Pas de collecte de date de naissance complète si la tranche d'âge suffit.
- Pas de portrait IA dans le premier MVP.

### D. Pédagogie
- Catalogue initial des quatre académies.
- Programme pilote de 24 semaines.
- Déploiement d'un petit nombre de leçons pilotes, une ou deux par tranche d'âge avant généralisation.
- Une leçon présente une introduction, une explication, un exemple, une activité et un quiz simple.
- Contenus français d'abord, architecture bilingue prévue.
- Modes accompagné et autonome selon la leçon et l'âge.

### E. Progression
- Enregistrement de la leçon commencée et terminée.
- Résultats de quiz simples.
- Tableau de bord parent avec progression par enfant.
- Progression synchronisée via le compte, entre appareils.

## 4. Fonctionnalités reportées après le MVP
- Génération de portraits personnalisés par IA.
- Bibliothèque complète de médias audio/vidéo.
- Assistant IA conversationnel pour enfants.
- Notifications avancées.
- Application mobile native (la première version sera web responsive/PWA).
- Paiement, abonnement et commercialisation.
- Récompenses complexes et boutique virtuelle.
- Administration pédagogique collaborative complète.
- Traduction intégrale anglaise.
- Fonctionnalités sociales ou communautaires entre enfants.

Ces éléments ne sont pas abandonnés; ils seront planifiés après validation du MVP et des exigences de sécurité.

## 5. Sécurité et protection des enfants
- RLS et contrôles côté serveur avant d'exposer des données familiales.
- Tests démontrant qu'une famille ne peut pas consulter les données d'une autre.
- Profils enfants privés.
- Collecte minimale de données.
- Aucun contact ouvert entre enfants et inconnus.
- Aucun paiement, trading, pari ou transaction autonome.
- Consentement parental et analyse de confidentialité avant toute fonction IA impliquant des données d'enfants.
- Secrets, clés privées et fichiers .env exclus de Git.

## 6. Critères d'acceptation du MVP
Le MVP sera considéré comme prêt pour le pilote lorsque :
1. Un parent peut créer un compte et ouvrir un espace familial.
2. Le parent peut créer plusieurs profils enfants avec des tranches d'âge différentes.
3. Chaque enfant ne peut accéder qu'à son propre espace.
4. Les leçons affichées correspondent à la tranche d'âge.
5. Un enfant peut réaliser une activité et un quiz.
6. Les résultats sont enregistrés et visibles par le parent autorisé.
7. La progression reste disponible après déconnexion et reconnexion sur un autre appareil.
8. Les tests d'isolation entre familles passent.
9. L'interface est utilisable sur smartphone et ordinateur.
10. Les sauvegardes et la restauration sont documentées avant toute ouverture à d'autres familles.

## 7. Ordre de réalisation
1. Préparer l'environnement local et les outils.
2. Initialiser le projet Next.js avec TypeScript.
3. Mettre en place la structure UI et la navigation.
4. Créer le projet Supabase et configurer les environnements.
5. Concevoir les tables et les règles RLS.
6. Développer l'inscription, la connexion et l'espace familial.
7. Développer les profils enfants.
8. Développer le catalogue, les leçons et les quiz.
9. Développer le suivi de progression.
10. Tester, corriger et faire un pilote familial.

## 8. Principe de validation
Chaque étape est présentée avec ses objectifs, les manipulations exactes, les résultats attendus et un test de vérification. Aucune étape technique ne sera considérée comme terminée avant validation.
