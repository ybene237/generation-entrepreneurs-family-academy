# Matrice des rôles et permissions — Espaces partenaires
## GÉNÉRATION ENTREPRENEURS – Family Academy

- **Version :** 1.1 — 29 novembre 2026
- **Statut :** principes fonctionnels validés par le porteur du projet ; règles détaillées à spécifier
- **Branche :** `feature/espace-parents`
- **Document lié :** `docs/OFFRE-PARTENARIATS.md`

> Cette matrice définit une cible fonctionnelle. Elle ne signifie pas que les rôles, écrans ou contrôles sont déjà développés. Les permissions finales devront être appliquées côté serveur et contrôlées par des tests d'autorisation.

---

## 1. Objectifs et principes

La matrice doit permettre à chaque acteur de réaliser uniquement les opérations nécessaires à sa mission, dans le périmètre de son organisation et des programmes auxquels il est affecté.

Principes obligatoires :
1. **Moindre privilège :** aucun accès n'est accordé par défaut s'il n'est pas nécessaire.
2. **Séparation des espaces :** les espaces partenaires ne donnent pas accès à l'espace familial privé.
3. **Périmètre explicite :** toute permission est limitée à une organisation, un programme, un groupe ou une ressource.
4. **Séparation des fonctions :** gérer un programme, valider un paiement et consulter des données pédagogiques sont des responsabilités distinctes.
5. **Protection des mineurs :** les données nominatives et pédagogiques individuelles ne sont accessibles que si le besoin, l'autorisation et le cadre contractuel le justifient.
6. **Traçabilité :** les actions sensibles sont journalisées.
7. **Refus par défaut :** une permission non explicitement accordée est refusée.

## 2. Rôles de référence

### 2.1 Équipe Family Academy

| Rôle | Responsabilité principale |
|---|---|
| Propriétaire / Super-administrateur | Gouvernance globale, configuration, attribution des rôles privilégiés et supervision de la plateforme. |
| Administrateur partenariats | Création et gestion des organisations partenaires, conventions, programmes, accès et suivi opérationnel. |
| Responsable pédagogique | Gestion des contenus, parcours, activités et référentiels ; accès aux données d'apprentissage uniquement lorsque nécessaire à sa mission. |
| Support technique | Assistance technique et diagnostic ; accès temporaire et limité aux données strictement nécessaires, sans accès pédagogique général. |
| Responsable financier | Facturation, règlements, échéances, budgets contractuels et rapprochements ; pas d'accès aux détails pédagogiques individuels. |
| Auditeur / conformité | Consultation en lecture seule des journaux, autorisations et éléments de conformité relevant de son mandat. |

### 2.2 Acteurs du partenaire

| Rôle | Responsabilité principale |
|---|---|
| Administrateur partenaire | Gère les utilisateurs autorisés de son organisation et consulte les informations contractuelles et opérationnelles permises. |
| Responsable de programme / Point focal | Suit le déploiement, les bénéficiaires et les indicateurs prévus au contrat. |
| Encadreur / Enseignant | Organise les activités et consulte les informations pédagogiques des groupes qui lui sont explicitement attribués, si le contrat et les autorisations le permettent. |
| Référent financier partenaire | Consulte les factures, paiements et éléments budgétaires accessibles à son organisation. |
| Observateur / Auditeur partenaire | Consulte en lecture seule les rapports et documents expressément partagés. |

### 2.3 Famille et bénéficiaire

| Rôle | Responsabilité principale |
|---|---|
| Parent / Responsable légal | Administre l'espace familial, gère les profils de ses enfants, les consentements et les paramètres familiaux. |
| Second parent | Accède à l'espace familial selon les droits attribués par le parent administrateur et les règles de responsabilité retenues. |
| Enfant | Utilise ses parcours, réalise ses activités et consulte sa progression adaptée à son âge. |

Les rôles familiaux sont rappelés ici pour fixer la frontière d'accès : un partenaire ne peut pas se substituer au parent ni accéder à l'espace familial privé par le seul fait de financer ou de parrainer un accès.

## 3. Matrice synthétique des permissions

Légende :
- **G** : gérer dans le périmètre autorisé (créer, modifier ou désactiver).
- **C** : consulter.
- **A** : action limitée ou soumise à autorisation / validation.
- **—** : aucun accès.

| Ressource / action | Super-admin | Admin partenariats | Pédagogique | Support | Finance FA | Admin partenaire | Responsable programme | Encadreur | Finance partenaire | Observateur |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Paramètres globaux de la plateforme | G | — | — | — | — | — | — | — | — | — |
| Comptes internes et rôles privilégiés | G | A | — | — | — | — | — | — | — | — |
| Fiche organisation partenaire | G | G | C limité | C limité | C limité | C | C limité | — | C limité | C partagé |
| Convention et périmètre contractuel | G | G | C utile | — | C utile | C | C | — | C financier | C partagé |
| Création d'un programme partenaire | G | G | A contenu | — | C financier | A demande | C | — | C financier | C partagé |
| Paramétrage des accès bénéficiaires | G | G | — | A support | — | A selon contrat | A selon contrat | — | — | — |
| Utilisateurs de l'organisation partenaire | G | G | — | A support | — | G limité à son organisation | A demande | — | — | — |
| Classes / groupes / cohortes | G | G | A pédagogique | A support | — | G si autorisé | G limité | C / G activité | — | C partagé |
| Affectation d'activités | G | G | G contenu | — | — | A selon contrat | G si autorisé | G dans son groupe | — | — |
| Progression pédagogique individuelle | C justifié | — par défaut | C justifié | — | — | — par défaut | — par défaut | C limitée et autorisée | — | — |
| Indicateurs agrégés du programme | C | C | C utile | C technique limité | C utile | C | C | C groupe autorisé | C contrat | C partagé |
| Factures et paiements | C | C limité | — | — | G | C limité | C limité | — | C / A selon mandat | C partagé |
| Rapports de programme | C | G | C pédagogique | C technique limité | C financier | C | C | C limité | C contrat | C partagé |
| Export de données | A contrôlé | A contrôlé | A limité | — | A financier | A selon contrat | A limité | — par défaut | A financier | — |
| Journaux d'audit | G | C périmètre | C pédagogique | C technique | C financier | — | — | — | — | — |
| Suppression / clôture d'un compte enfant | G encadré | — | — | — | — | — | — | — | — | — |

**Important :** cette matrice est une première répartition fonctionnelle. Les droits « A » ne sont pas des autorisations automatiques : ils nécessitent une règle de validation, un mandat ou un contrôle explicite.

## 4. Permissions adaptées aux catégories de partenaires

### 4.1 Établissement scolaire — Programme École

**Décision validée : suivi collectif et suivi individuel peuvent coexister, selon le contrat de l'établissement et les autorisations applicables.** Le suivi collectif constitue le niveau standard. Les observations individuelles ne sont activées que si elles sont prévues au contrat, nécessaires à la mission pédagogique et autorisées. Elles restent limitées aux élèves et groupes affectés à l'utilisateur habilité.

**Administrateur d'établissement**
- consulte les informations contractuelles de son établissement ;
- crée ou gère les comptes des utilisateurs de son organisation ;
- crée les classes et groupes inclus dans le contrat ;
- attribue les accès selon le processus autorisé ;
- consulte les indicateurs de ses groupes ;
- télécharge les rapports autorisés.

**Responsable de programme**
- suit les inscriptions, activations et activités ;
- consulte les tableaux de bord de l'établissement ;
- prépare les bilans prévus ;
- ne modifie pas les données personnelles ou la progression d'un enfant.

**Enseignant / Encadreur**
- consulte uniquement les groupes qui lui sont attribués ;
- affecte ou anime les activités permises ;
- observe les réalisations des élèves uniquement dans le cadre autorisé ;
- ne consulte ni les données familiales, ni les paiements, ni les informations d'autres classes.

**École relais de diffusion**
- ne reçoit pas automatiquement un espace donnant accès aux familles ;
- peut disposer d'un espace de suivi commercial minimal si une convention le prévoit (documents, liens de diffusion, statistiques agrégées de campagne ou commissions dues) ;
- ne consulte pas les profils ni les progrès des enfants des familles clientes directement.

### 4.2 Association / organisation — Programme Familles

**Décision validée : données agrégées et listes nominatives peuvent coexister selon le programme et les autorisations.** Le tableau de bord standard privilégie les données agrégées. Une liste nominative n'est activée que lorsqu'elle est indispensable à la gestion du programme, avec finalité documentée, accès nominatif limité aux personnes habilitées, durée de validité définie et traçabilité des consultations et exports.

**Administrateur partenaire**
- gère les utilisateurs de son organisation ;
- consulte le périmètre du programme et les documents contractuels ;
- suit les volumes de familles et d'enfants inscrits ou activés, selon les autorisations.

**Responsable de programme**
- suit la cohorte de bénéficiaires ;
- consulte les indicateurs agrégés et l'état de déploiement ;
- coordonne les sessions collectives prévues ;
- ne consulte pas les espaces familiaux privés ni les profils détaillés des enfants.

Les listes nominatives de bénéficiaires, si elles sont indispensables à la gestion du programme, font l'objet d'une permission spécifique, limitée dans le temps et au personnel habilité. Le tableau de bord standard privilégie les données agrégées.

### 4.3 Entreprise / fondation / institution — Programme Impact

**Administrateur partenaire**
- gère les utilisateurs de l'organisation ;
- consulte la convention, les programmes soutenus et les documents partagés.

**Responsable de programme**
- suit le nombre d'accès financés, attribués et activés ;
- consulte les indicateurs agrégés d'activité et d'impact ;
- télécharge les rapports prévus au contrat.

**Référent financier**
- consulte les budgets, factures, échéances et états d'exécution autorisés ;
- ne consulte pas les données pédagogiques individuelles.

**Observateur / auditeur**
- consulte uniquement les rapports et pièces explicitement partagés ;
- ne peut ni modifier les bénéficiaires, ni gérer les accès, ni consulter les données nominatives des enfants.

## 5. Données et niveaux de sensibilité

| Catégorie de données | Exemple | Règle d'accès |
|---|---|---|
| Données organisationnelles | Nom du partenaire, contacts professionnels, statut du contrat | Partagées selon le rôle et l'organisation. |
| Données de programme | Objectifs, calendrier, volumes d'accès, état de déploiement | Visibles aux acteurs autorisés du programme. |
| Données financières | Devis, factures, paiements, budget | Réservées aux rôles financiers et responsables autorisés. |
| Données d'identification des bénéficiaires | Nom, identifiant, groupe d'âge, statut d'accès | Accès minimal si indispensable ; pseudonymisation lorsque possible. |
| Données pédagogiques individuelles | Activités, productions, progression, observations | Espace familial par défaut ; accès externe exceptionnel, justifié, autorisé et limité. |
| Données agrégées | Taux d'activation, participation, activités réalisées | Partageables selon le contrat, avec seuils empêchant la réidentification. |
| Données d'authentification | Identifiants, secrets, jetons | Jamais visibles aux partenaires ; secrets non lisibles par le support. |
| Journaux de sécurité | Connexions, changements de droits, exports | Accès restreint aux fonctions habilitées d'administration et d'audit. |

## 6. Actions sensibles et règles de validation

**Décision validée : la double approbation est réservée aux opérations présentant un risque élevé.** Les autres actions sensibles exigent une confirmation explicite, un contrôle des droits et une journalisation. La double approbation est notamment à prévoir, selon des seuils à définir, pour les exports nominatifs de grande ampleur, les opérations financières significatives, les changements de droits très privilégiés et les suppressions ou réaffectations ayant un impact important.

Les actions suivantes nécessitent un contrôle renforcé :
- création, modification ou révocation d'un administrateur ;
- attribution ou retrait d'un accès bénéficiaire ;
- export d'une liste nominative ;
- ouverture exceptionnelle d'un accès à une donnée pédagogique individuelle ;
- modification des droits d'un partenaire ;
- validation d'une facture, d'un remboursement ou d'un avoir ;
- clôture d'un programme et réaffectation d'accès sponsorisés ;
- suppression ou anonymisation de données.

Règles proposées :
1. demander une confirmation explicite pour les actions à impact important ;
2. vérifier le rôle, l'organisation, le programme et la finalité ;
3. journaliser l'auteur, la date, l'objet, le motif et le résultat ;
4. appliquer une double validation uniquement lorsque le niveau de risque est élevé, selon des seuils et critères documentés ;
5. limiter dans le temps les accès de support exceptionnels ;
6. notifier le responsable autorisé lorsqu'un droit sensible est accordé ou retiré.

## 7. Gestion des consentements et des mineurs

- Le parent ou responsable légal reste le point de référence pour l'espace familial et les autorisations requises.
- Le partenaire ne peut pas créer un droit d'accès à des données privées simplement parce qu'il finance le programme.
- Les données individuelles éventuellement nécessaires à une école cliente doivent être limitées au strict besoin pédagogique et encadrées par les autorisations applicables.
- Les financeurs reçoivent par défaut des indicateurs agrégés ou pseudonymisés.
- Les rapports masquent ou regroupent les petits effectifs lorsque la publication pourrait permettre d'identifier un enfant.
- Les modalités de consentement, d'information, de conservation, d'accès, de rectification et de suppression devront être formalisées dans la politique de confidentialité et les conventions.

## 8. Organisation progressive de l'équipe interne

**Décision validée : démarrer avec une organisation légère, puis faire évoluer les rôles progressivement.** Au lancement, une même personne peut cumuler plusieurs rôles compatibles, à condition que les permissions restent distinctes, attribuées explicitement et journalisées. Les responsabilités incompatibles — notamment initiation et validation d'une opération financière à risque élevé — doivent rester séparées. À mesure que l'équipe et le volume de partenaires grandissent, les rôles dédiés seront activés sans modifier les principes de permission.

## 9. Règles techniques d'autorisation

La sécurité ne doit pas reposer uniquement sur le masquage des menus dans l'interface.

Chaque opération doit être autorisée côté serveur avec vérification :
- de l'identité de l'utilisateur ;
- du rôle actif ;
- de l'organisation à laquelle il appartient ;
- du programme et des ressources concernés ;
- de la permission demandée ;
- du statut du contrat et des accès ;
- des consentements ou conditions applicables.

La base de données devra appliquer des règles de séparation des données (par exemple, politiques RLS avec Supabase/PostgreSQL) afin qu'un utilisateur d'un partenaire ne puisse pas lire les données d'une autre organisation ou d'un espace familial auquel il n'appartient pas.

Les rôles ne doivent pas être codés en dur uniquement dans l'interface. Prévoir des permissions composables et vérifiables, avec tests automatisés couvrant les accès autorisés et les refus.

## 10. Journalisation et contrôle

Événements à journaliser au minimum :
- connexion et échecs répétés ;
- création, invitation, désactivation et changement de rôle ;
- création ou modification d'un programme ;
- attribution, activation, suspension et révocation d'un accès ;
- consultation exceptionnelle de données sensibles ;
- export et téléchargement de données ;
- opérations financières et changements de contrat ;
- clôture ou réaffectation d'un accès sponsorisé.

Les journaux sont protégés contre les modifications par les utilisateurs partenaires. Leur durée de conservation doit être définie dans la politique de sécurité et la réglementation applicable.

## 11. Scénarios de contrôle à tester

1. Un administrateur d'une école ne peut pas consulter les classes d'une autre école.
2. Un enseignant ne peut consulter que les groupes qui lui sont affectés.
3. Un partenaire associatif ne peut pas ouvrir l'espace privé d'une famille.
4. Un financeur ne peut pas consulter les noms, productions ou progrès individuels des enfants par défaut.
5. Un référent financier ne peut pas modifier les contenus pédagogiques.
6. Un utilisateur partenaire désactivé perd immédiatement ses droits.
7. Un export nominatif non autorisé est refusé et journalisé.
8. Un accès de support exceptionnel expire à la date prévue.
9. Un utilisateur ne peut pas augmenter lui-même son rôle ou son périmètre.
10. Une famille ne peut consulter que ses propres profils enfants.
11. Un enseignant ne peut pas modifier les résultats ou la progression enregistrés par l'enfant.
12. Les tentatives d'accès par URL directe ou API à une ressource non autorisée sont refusées.

## 12. Point restant à arbitrer avant conception détaillée

- Quelle durée de conservation retenir pour les journaux d'audit et les données des programmes clôturés, selon leur nature, les obligations contractuelles et les règles applicables ?

Les quatre arbitrages fonctionnels précédents sont considérés comme validés. Les seuils de risque, les durées d'accès nominatif et les paramètres opérationnels devront être précisés dans les spécifications détaillées.

---

**Principe directeur :** chaque partenaire voit ce qui est nécessaire à sa mission, jamais davantage. La protection de l'espace familial et des données des enfants prime sur la commodité du reporting.
