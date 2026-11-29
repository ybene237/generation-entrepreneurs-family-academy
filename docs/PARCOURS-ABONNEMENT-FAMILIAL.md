# Parcours fonctionnel — Abonnement familial
## GÉNÉRATION ENTREPRENEURS – Family Academy

- **Version :** 1.0 — 29 novembre 2026
- **Statut :** proposition fonctionnelle à valider
- **Branche :** `feature/espace-parents`
- **Documents liés :** `docs/CAHIER-DES-CHARGES-FONCTIONNEL-TECHNIQUE.md`, `docs/CYCLE-VIE-BENEFICIAIRES-ACCES.md`

> Ce document décrit le parcours cible d'inscription et de souscription familiale. Il ne signifie pas que les écrans, les paiements ou les renouvellements sont déjà développés. Les tarifs et le prestataire de paiement restent à sélectionner.

---

## 1. Objectif et décisions déjà acquises

Permettre à un parent de créer un espace familial, d'y ajouter un ou plusieurs enfants, de choisir une formule et de payer un abonnement, sans rendre l'ajout d'un second parent obligatoire.

Décisions déjà retenues :
- Le marché prioritaire est celui des familles.
- L'abonnement de base couvre un enfant ; chaque enfant supplémentaire entraîne un supplément tarifaire.
- Les quatre académies sont incluses dans toutes les formules familiales.
- Les formules prévues sont **Essentiel** et **Famille Plus**.
- La famille choisit une périodicité mensuelle ou annuelle.
- Les moyens prioritaires au lancement au Cameroun sont MTN Mobile Money et Orange Money ; la carte bancaire est un complément.
- Le renouvellement peut être manuel ou automatique uniquement si le prestataire et le moyen de paiement le permettent effectivement.
- Le second parent est facultatif. Il peut être invité pendant l'inscription ou ultérieurement.
- Les droits premium ne sont activés qu'après confirmation fiable du paiement.
- Les données pédagogiques ne sont pas supprimées automatiquement à l'expiration de l'abonnement.

## 2. Vue d'ensemble du parcours

1. Découverte de Family Academy.
2. Création du compte parent.
3. Vérification du moyen de contact et sécurisation du compte.
4. Création de l'espace familial.
5. Invitation facultative du second parent (étape ignorée possible).
6. Création du profil du premier enfant.
7. Ajout facultatif d'autres enfants.
8. Choix de la formule et de la périodicité.
9. Vérification du récapitulatif et du prix total.
10. Choix du moyen de paiement.
11. Exécution du paiement chez le prestataire.
12. Confirmation serveur de la transaction.
13. Activation des droits correspondant à la formule et aux enfants couverts.
14. Accès au tableau de bord familial.

Le parent peut interrompre le parcours et le reprendre sans perdre les informations déjà validées, dans les limites de sécurité et de conservation définies.

## 3. Description des écrans

### Écran 1 — Découvrir Family Academy

**Objectif :** permettre au visiteur de comprendre l'offre avant de créer un compte.

Éléments :
- présentation de la mission et de la pédagogie ;
- présentation des quatre académies ;
- présentation des trois groupes d'âge ;
- aperçu des formules et de leurs grandes différences ;
- accès aux contenus de découverte ;
- bouton principal « Créer mon espace familial » ;
- accès à la connexion pour les utilisateurs existants.

Critère : aucune souscription ne doit être nécessaire pour consulter les informations publiques et l'espace découverte gratuit.

### Écran 2 — Créer le compte parent

Champs envisagés :
- prénom et nom du parent/responsable légal ;
- adresse électronique et/ou numéro de téléphone selon le mécanisme d'authentification retenu ;
- mot de passe ou méthode d'authentification sécurisée ;
- pays de résidence, avec Cameroun proposé par défaut lorsque pertinent et modifiable ;
- acceptation des conditions d'utilisation et prise de connaissance de la politique de confidentialité.

Règles :
- ne demander que les informations nécessaires ;
- vérifier l'adresse ou le numéro par le mécanisme choisi ;
- ne pas afficher le mot de passe en clair ;
- ne pas créer de profil enfant à partir de cette seule étape.

### Écran 3 — Créer l'espace familial

Éléments :
- nom d'affichage de la famille ou du foyer (facultatif) ;
- pays et devise de référence ;
- préférences linguistiques ;
- confirmation que le parent est autorisé à créer et gérer cet espace.

Le compte parent initial devient l'administrateur de l'espace familial.

### Écran 4 — Inviter un second parent (facultatif)

Deux choix visibles :
- « Inviter un autre parent »
- « Continuer sans inviter »

Si le parent choisit l'invitation :
- saisir le moyen de contact du second parent ;
- préciser le lien ou rôle familial si cela est nécessaire ;
- envoyer une invitation sécurisée ;
- afficher le statut de l'invitation.

Règles :
- l'écran doit indiquer clairement que cette étape est facultative ;
- l'absence de second parent ne bloque jamais la création des enfants, le choix d'une formule, le paiement ou l'accès ;
- l'invitation peut aussi être effectuée ultérieurement depuis les paramètres familiaux ;
- le second parent doit accepter l'invitation et créer/vérifier son propre compte avant d'accéder à l'espace ;
- les droits du second parent sont appliqués selon la matrice des rôles familiaux.

### Écran 5 — Ajouter le premier enfant

Informations minimales envisagées :
- prénom ou nom d'affichage ;
- date de naissance ou âge, selon la règle de minimisation retenue ;
- groupe d'âge calculé ou proposé : Petits Explorateurs (5–7), Jeunes Bâtisseurs (8–11), Jeunes Créateurs (12–16) ;
- avatar standard facultatif.

Règles :
- le parent peut corriger les informations ;
- la photo réelle n'est pas obligatoire ;
- la génération d'avatar à partir d'une photo reste une fonction facultative, soumise à un consentement distinct ;
- les profils enfants sont privés et rattachés à l'espace familial.

### Écran 6 — Ajouter d'autres enfants (facultatif)

Le parent peut :
- ajouter un autre enfant ;
- continuer avec le seul premier enfant.

Le système présente clairement le supplément tarifaire éventuel pour chaque enfant supplémentaire avant la validation de la souscription. Aucun enfant ne doit être ajouté à une offre payante sans que le prix total correspondant soit affiché et accepté.

### Écran 7 — Choisir la formule

Présenter les deux formules côte à côte ou l'une après l'autre :
- **Essentiel** ;
- **Famille Plus**.

Pour chacune, afficher les prestations incluses, les limites éventuelles et les différences utiles. Les quatre académies sont présentes dans les deux formules.

Le parent sélectionne une formule. Le choix doit rester modifiable avant le paiement.

### Écran 8 — Choisir la périodicité

Options :
- mensuelle ;
- annuelle.

Afficher le prix correspondant et, lorsque les tarifs seront définis, le coût total de la période. Si un avantage annuel est proposé, préciser le prix de référence, le montant ou pourcentage de réduction et les conditions.

Ne pas présélectionner un renouvellement automatique sans information explicite et consentement approprié.

### Écran 9 — Récapitulatif de la commande

Afficher avant paiement :
- formule choisie ;
- périodicité ;
- nombre d'enfants couverts ;
- prix de base ;
- supplément pour enfants additionnels ;
- éventuelle réduction ;
- taxes ou frais applicables, s'ils existent ;
- montant total à payer ;
- date de début et date d'échéance prévue ;
- modalités de renouvellement et de résiliation ;
- conditions essentielles en cas d'échec, d'expiration ou de remboursement.

Le parent confirme le récapitulatif avant de passer au paiement.

### Écran 10 — Choisir le moyen de paiement

Moyens à proposer selon leur disponibilité effective :
- MTN Mobile Money ;
- Orange Money ;
- carte bancaire en complément.

Le système ne doit afficher que les moyens réellement activés et disponibles pour le pays, la devise et la transaction concernés.

Pour Mobile Money, le parcours peut demander le numéro à utiliser ou lancer une demande de paiement via le prestataire. Le détail dépendra de l'API et du fournisseur retenus.

### Écran 11 — Paiement en cours

Afficher :
- le montant exact ;
- le moyen sélectionné ;
- les instructions fournies par le prestataire ;
- un état clair « Paiement en attente de confirmation ».

Règles impératives :
- ne pas activer les droits sur la seule base du retour navigateur ;
- attendre la confirmation serveur fiable du prestataire (webhook signé ou mécanisme de vérification équivalent) ;
- éviter les doubles paiements et doubles activations grâce à une référence de transaction et à l'idempotence ;
- permettre au parent de revenir consulter l'état de la transaction.

### Écran 12 — Résultat du paiement

**Paiement confirmé :**
- afficher la confirmation ;
- fournir une référence et un reçu ou justificatif lorsque disponible ;
- activer les droits correspondant à la formule, à la période et aux enfants couverts ;
- envoyer une notification au parent ;
- diriger vers le tableau de bord familial.

**Paiement en attente :**
- conserver l'état « en attente » ;
- expliquer que la confirmation peut prendre un délai ;
- proposer de consulter à nouveau le statut sans lancer un second paiement identique.

**Paiement refusé, annulé ou expiré :**
- expliquer que l'abonnement n'est pas encore activé ;
- permettre une nouvelle tentative ou le choix d'un autre moyen ;
- conserver le récapitulatif afin d'éviter de recommencer toute l'inscription ;
- ne pas créer de débit ou d'activation en double.

## 4. États fonctionnels de l'abonnement

États proposés :
- **À configurer :** compte et espace familial créés, souscription non finalisée.
- **Paiement en attente :** demande transmise au prestataire, résultat non confirmé.
- **Actif :** paiement confirmé et période de droits commencée.
- **Renouvellement à venir :** abonnement actif, échéance prochaine.
- **Échec de renouvellement :** tentative de renouvellement non confirmée.
- **En période de grâce :** uniquement si la politique de la formule ou du contrat le prévoit et si cette période est communiquée.
- **Expiré :** période terminée sans renouvellement confirmé.
- **Résilié :** renouvellement futur arrêté selon les conditions applicables ; l'accès reste actif jusqu'à la date de fin déjà payée, sauf disposition différente clairement annoncée.
- **Remboursé :** remboursement confirmé, avec traitement des droits selon la politique de remboursement.
- **Suspendu :** accès temporairement bloqué pour un motif défini et communiqué lorsque possible.

Le statut de l'abonnement et celui de chaque paiement sont deux informations distinctes. Un abonnement peut être actif alors qu'une prochaine échéance est à venir ; une transaction peut être en attente sans donner de droits premium.

## 5. Règles métier essentielles

1. Un compte parent peut exister sans abonnement payant.
2. Un espace familial peut être créé sans second parent.
3. Un espace familial peut contenir plusieurs profils enfants.
4. L'abonnement de base couvre un enfant ; les enfants supplémentaires sont facturés selon la grille qui sera validée.
5. Le tarif total est recalculé et affiché avant chaque confirmation de paiement.
6. Les droits sont attribués aux enfants expressément couverts par l'abonnement.
7. Une modification du nombre d'enfants couverts doit préciser sa date d'effet et son impact financier.
8. Un changement de formule doit afficher les conditions et le montant éventuel avant validation.
9. Les droits premium ne sont activés qu'après confirmation serveur du paiement.
10. Une transaction ne peut activer les droits qu'une seule fois.
11. Le renouvellement automatique n'est proposé que si le prestataire et le moyen de paiement le prennent effectivement en charge, avec consentement explicite.
12. Le renouvellement manuel reste possible selon la formule.
13. Un échec de paiement ne doit pas effacer le compte, l'espace familial ou les profils enfants.
14. L'expiration d'un abonnement ne supprime pas automatiquement les données pédagogiques.
15. Les notifications de paiement sont adressées au parent, jamais à l'enfant.

## 6. Cas d'erreur et scénarios à tester

- Le parent ferme l'application avant de terminer l'inscription.
- Le parent vérifie son compte mais ne crée pas immédiatement l'espace familial.
- Le parent ignore l'invitation du second parent.
- Le parent ajoute plusieurs enfants puis modifie la sélection avant paiement.
- Le paiement Mobile Money est initié mais le téléphone ne reçoit pas la demande.
- Le parent valide le paiement mais le webhook arrive en retard.
- Le prestataire envoie deux fois la même notification.
- Le parent actualise la page pendant le paiement.
- Le paiement est refusé ou annulé.
- Le montant débité ne correspond pas au montant attendu : transaction mise en anomalie et vérification avant activation.
- Le parent tente de payer deux fois la même commande.
- Le paiement est confirmé après expiration de la session navigateur.
- Le parent résilie le renouvellement automatique.
- Le renouvellement échoue.
- Le parent demande un remboursement.
- Un enfant est ajouté ou retiré en cours de période.

Chaque scénario doit être testé côté serveur, en base et sur l'interface, notamment pour prévenir les doubles débits, les activations indues et les pertes de données.

## 7. Notifications prévues

Au parent :
- vérification du compte ;
- invitation facultative du second parent ;
- confirmation de création de l'espace familial ;
- paiement en attente ;
- paiement confirmé ou refusé ;
- reçu ou justificatif ;
- rappel d'échéance ;
- renouvellement réussi ou échoué ;
- changement de formule ou du nombre d'enfants couverts ;
- expiration ou résiliation.

Le contenu des notifications doit rester discret et ne pas inclure de données pédagogiques sensibles.

## 8. Points à arbitrer avant développement du paiement

1. Grille tarifaire Essentiel et Famille Plus, mensuelle et annuelle.
2. Supplément par enfant additionnel et règle de facturation en cours de période.
3. Prestataire technique pour MTN Mobile Money et Orange Money.
4. Possibilité réelle de renouvellement automatique pour chaque moyen de paiement.
5. Règles de période de grâce après échec de renouvellement.
6. Politique de remboursement et traitement des remboursements partiels.
7. Règles de changement de formule en cours de période.
8. Règles de retrait ou d'ajout d'un enfant pendant une période déjà payée.
9. Notifications et canaux disponibles (courriel, SMS, notification dans l'application).

Aucun tarif, frais, délai fournisseur ou mécanisme de paiement récurrent n'est inventé dans ce document. Ces points devront être validés avant de choisir et d'intégrer le prestataire.

---

**Principe directeur :** le parent comprend exactement ce qu'il achète, pour quels enfants, à quel prix et pour quelle période ; aucun droit premium n'est activé avant confirmation fiable du paiement.
