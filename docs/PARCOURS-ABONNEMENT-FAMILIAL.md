# Parcours fonctionnel — Abonnement familial
## GÉNÉRATION ENTREPRENEURS – Family Academy

- **Version :** 1.3 — 29 novembre 2026
- **Statut :** parcours révisé selon la décision du fondateur
- **Branche :** `feature/espace-parents`
- **Documents liés :** `docs/CAHIER-DES-CHARGES-FONCTIONNEL-TECHNIQUE.md`, `docs/CYCLE-VIE-BENEFICIAIRES-ACCES.md`

> Ce document décrit le parcours cible d'inscription et de souscription familiale. Il ne signifie pas que les écrans, les paiements ou les renouvellements sont déjà développés. Les tarifs et le prestataire de paiement restent à sélectionner.

---

## 1. Objectif et décisions déjà acquises

Permettre à un visiteur de choisir une formule et de préparer sa commande avant de créer son compte parent, lequel est créé et vérifié juste avant le paiement. L'espace familial et les profils enfants sont configurés après confirmation du paiement. L'ajout d'un second parent reste facultatif.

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

1. Découverte de Family Academy et consultation des formules.
2. Choix indicatif de la formule : Essentiel ou Famille Plus.
3. Choix de la périodicité : mensuelle ou annuelle.
4. Indication du nombre d'enfants à couvrir, sans saisir leurs données personnelles.
5. Récapitulatif et calcul du montant total.
6. Création et vérification du compte parent, juste avant le paiement.
7. Choix du moyen de paiement disponible.
8. Exécution du paiement chez le prestataire.
9. Confirmation serveur de la transaction.
10. Après confirmation, création de l'espace familial et renseignement des profils enfants.
11. Invitation facultative du second parent, immédiatement ou ultérieurement.
12. Activation/confirmation des droits et accès au tableau de bord familial.

Avant la création du compte, la commande préparatoire ne contient que les choix commerciaux nécessaires : formule, périodicité, nombre d'enfants et montant calculé. Aucun espace familial, profil enfant ou donnée personnelle d'enfant n'est créé à ce stade. Cette préparation est conservée pendant **7 jours** à compter de sa création. À l'expiration, la commande préparatoire sans compte est automatiquement supprimée et ne peut plus être reprise.

Le compte parent est créé et son moyen de contact vérifié avant l'initialisation du paiement. Si le paiement échoue ou reste en attente, le compte parent peut exister sans abonnement actif ; aucune donnée enfant n'est exigée pour retenter le paiement. Après confirmation du paiement, le parent termine la configuration familiale.

## 3. Description des écrans

### Écran 1 — Découvrir Family Academy

**Objectif :** permettre au visiteur de comprendre l'offre sans créer de compte.

Éléments :
- présentation de la mission et de la pédagogie ;
- présentation des quatre académies et des trois groupes d'âge ;
- aperçu des formules et de leurs différences ;
- accès aux contenus de découverte gratuits ;
- accès à la connexion pour les utilisateurs existants ;
- bouton principal « Découvrir les formules ».

Aucune création de compte, d'espace familial ou de profil enfant n'est déclenchée par la simple consultation du site.

### Écran 2 — Choisir une formule

Présenter :
- **Essentiel** ;
- **Famille Plus**.

Afficher les prestations incluses, les limites éventuelles et les différences utiles. Les quatre académies sont incluses dans les deux formules. Le choix est indicatif et reste modifiable jusqu'à la validation finale de la commande.

### Écran 3 — Choisir la périodicité

Options :
- mensuelle ;
- annuelle.

Afficher les prix applicables lorsque la grille tarifaire sera validée. Si un avantage annuel est proposé, préciser le prix de référence, le montant ou pourcentage de réduction et les conditions. Ne pas présélectionner un renouvellement automatique sans information explicite et consentement approprié.

### Écran 4 — Indiquer le nombre d'enfants à couvrir

Le visiteur indique uniquement le nombre d'enfants souhaité. Cette donnée sert au calcul du prix :
- l'abonnement de base couvre un enfant ;
- chaque enfant supplémentaire entraîne le supplément tarifaire validé.

À ce stade, ne demander ni prénom, ni date de naissance, ni photo, ni autre donnée personnelle concernant les enfants. Aucun profil enfant n'est créé en base.

### Écran 5 — Récapitulatif de la commande

Afficher avant toute création de paiement :
- formule choisie ;
- périodicité ;
- nombre d'enfants à couvrir ;
- prix de base ;
- supplément pour enfants additionnels ;
- éventuelle réduction ;
- taxes ou frais applicables, s'ils existent ;
- montant total à payer ;
- modalités de renouvellement et de résiliation ;
- conditions essentielles en cas d'échec, d'expiration ou de remboursement.

Le visiteur peut modifier ses choix. La commande préparatoire est temporaire, identifiée par une référence non devinable et expire après **7 jours**. Elle ne crée ni compte parent, ni espace familial, ni profil enfant.

### Écran 6 — Créer et vérifier le compte parent

Cet écran intervient juste avant le paiement.

Champs envisagés :
- prénom et nom du parent/responsable légal ;
- adresse électronique et/ou numéro de téléphone selon le mécanisme d'authentification retenu ;
- mot de passe ou méthode d'authentification sécurisée ;
- pays de résidence, avec Cameroun proposé par défaut lorsque pertinent et modifiable ;
- acceptation des conditions d'utilisation et prise de connaissance de la politique de confidentialité.

Règles :
- ne demander que les informations nécessaires ;
- vérifier le moyen de contact avant de permettre l'initialisation du paiement ;
- ne jamais afficher le mot de passe en clair ;
- ne créer à cette étape ni espace familial ni profil enfant ;
- si le parent possède déjà un compte, lui proposer de se connecter et de reprendre la commande préparatoire.

Un compte parent peut exister sans abonnement actif, notamment si le paiement échoue ou si le parent abandonne après cette étape. Les droits premium restent fermés.

### Écran 7 — Choisir le moyen de paiement

Moyens à proposer selon leur disponibilité effective :
- MTN Mobile Money ;
- Orange Money ;
- carte bancaire en complément.

Le système ne doit afficher que les moyens réellement activés et disponibles pour le pays, la devise et la transaction concernés. Le détail de la saisie du numéro ou du lancement de la demande dépendra de l'API et du fournisseur retenus.

### Écran 8 — Paiement en cours

Afficher :
- le montant exact ;
- le moyen sélectionné ;
- les instructions fournies par le prestataire ;
- un état clair « Paiement en attente de confirmation ».

Règles impératives :
- ne pas activer les droits sur la seule base du retour navigateur ;
- attendre la confirmation serveur fiable du prestataire (webhook signé ou mécanisme de vérification équivalent) ;
- éviter les doubles paiements et doubles activations grâce à une référence de transaction et à l'idempotence ;
- permettre au parent de revenir consulter l'état de la transaction ;
- ne pas créer de profil enfant tant que le paiement n'est pas confirmé.

### Écran 9 — Résultat du paiement

**Paiement confirmé :**
- afficher la confirmation et la référence de transaction ;
- fournir un reçu ou justificatif lorsque disponible ;
- ouvrir l'étape de configuration de l'espace familial ;
- ne donner accès aux fonctions payantes qu'après confirmation serveur.

**Paiement en attente :**
- conserver l'état « en attente » ;
- expliquer que la confirmation peut prendre un délai ;
- proposer de consulter à nouveau le statut sans lancer un second paiement identique ;
- ne pas créer de profils enfants ni activer les droits.

**Paiement refusé, annulé ou expiré :**
- expliquer que l'abonnement n'est pas activé ;
- permettre une nouvelle tentative ou le choix d'un autre moyen ;
- conserver la commande liée à l'échec de paiement pendant **30 jours** afin de permettre une reprise ; le compte parent, qui est un compte réel, suit séparément la politique d'inactivité décrite à la section 6 ;
- ne pas créer de débit ou d'activation en double.

### Écran 10 — Créer l'espace familial

Après confirmation du paiement :
- nom d'affichage de la famille ou du foyer (facultatif) ;
- pays et devise de référence ;
- préférences linguistiques ;
- confirmation que le parent est autorisé à créer et gérer cet espace.

Le compte parent ayant effectué la souscription devient l'administrateur de l'espace familial. La création de cet espace est liée à la commande payée et doit être idempotente afin d'éviter les doublons en cas d'actualisation ou de reprise.

### Écran 11 — Créer les profils enfants

Pour chaque enfant couvert :
- prénom ou nom d'affichage ;
- date de naissance ou âge, selon la règle de minimisation retenue ;
- groupe d'âge calculé ou proposé : Petits Explorateurs (5–7), Jeunes Bâtisseurs (8–11), Jeunes Créateurs (12–16) ;
- avatar standard facultatif.

Règles :
- ne collecter que les informations nécessaires ;
- le parent peut corriger les informations ;
- la photo réelle n'est pas obligatoire ;
- la génération d'avatar à partir d'une photo reste facultative et soumise à un consentement distinct ;
- les profils enfants sont privés et rattachés à l'espace familial ;
- le nombre de profils créés ne peut pas dépasser le nombre d'enfants couverts par la commande, sauf souscription complémentaire.

### Écran 12 — Inviter un second parent (facultatif)

Deux choix visibles :
- « Inviter un autre parent » ;
- « Terminer sans inviter ».

Si le parent choisit l'invitation :
- saisir le moyen de contact du second parent ;
- envoyer une invitation sécurisée ;
- afficher le statut de l'invitation.

Règles :
- cette étape est facultative et peut être ignorée ;
- l'invitation peut aussi être effectuée ultérieurement depuis les paramètres familiaux ;
- le second parent doit accepter l'invitation et créer/vérifier son propre compte avant d'accéder à l'espace ;
- les droits du second parent suivent la matrice des rôles familiaux.

## 4. États fonctionnels de l'abonnement

États proposés :
- **Commande préparatoire :** choix commerciaux temporaires enregistrés sans compte, espace familial ni profil enfant.
- **Compte créé / paiement non finalisé :** compte parent vérifié, mais aucun droit premium actif ; la commande liée à l'échec de paiement peut être reprise pendant **30 jours**.
- **Configuration familiale :** paiement confirmé ; espace familial et profils enfants en cours de création.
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

1. Un compte parent peut exister sans abonnement payant, notamment après un échec ou un abandon du paiement.
2. Avant la création du compte, seule une commande préparatoire temporaire est conservée : formule, périodicité, nombre d'enfants et montant calculé.
3. Aucun espace familial ni profil enfant n'est créé avant confirmation serveur du paiement.
4. Un espace familial peut être créé sans second parent, après confirmation du paiement.
5. Les profils enfants sont créés après paiement et dans la limite du nombre d'enfants couverts.
6. L'abonnement de base couvre un enfant ; les enfants supplémentaires sont facturés selon la grille qui sera validée.
7. Le tarif total est recalculé et affiché avant chaque confirmation de paiement.
8. Les droits sont attribués aux enfants expressément couverts par l'abonnement.
9. Une modification du nombre d'enfants couverts doit préciser sa date d'effet et son impact financier.
10. Un changement de formule doit afficher les conditions et le montant éventuel avant validation.
11. Les droits premium ne sont activés qu'après confirmation serveur du paiement.
12. Une transaction ne peut activer les droits qu'une seule fois.
13. Le renouvellement automatique n'est proposé que si le prestataire et le moyen de paiement le prennent effectivement en charge, avec consentement explicite.
14. Le renouvellement manuel reste possible selon la formule.
15. Un échec de paiement ne doit pas effacer le compte parent ni provoquer la création d'un espace familial ou de profils enfants.
16. L'expiration d'un abonnement ne supprime pas automatiquement les données pédagogiques.
17. Les notifications de paiement sont adressées au parent, jamais à l'enfant.

## 6. Conservation, expiration et désactivation des comptes parents

La politique validée pour le parcours de souscription est la suivante :

| Donnée / situation | Durée ou règle | Traitement à l'échéance |
|---|---|---|
| Commande préparatoire sans compte parent | **7 jours** à compter de sa création | Suppression automatique de la commande temporaire et des données de préparation associées, sous réserve des traces soumises à une obligation distincte. |
| Commande après échec, refus, annulation ou expiration du paiement | **30 jours** | Suppression des éléments temporaires permettant la reprise. Le compte parent n'est pas supprimé par ce traitement. |
| Compte parent sans abonnement actif | **12 mois d'inactivité** | Information préalable du parent, puis désactivation si aucune reconnexion ou action de maintien n'intervient selon le préavis communiqué. |
| Paiement en attente ou au statut incertain | Jusqu'à résolution et réconciliation | Exclusion du nettoyage automatique tant que le statut n'est pas résolu. |
| Abonnement payé, espace familial et données pédagogiques | Règles propres aux données et obligations applicables | Exclus du nettoyage des commandes temporaires ; aucune suppression automatique des données pédagogiques à la seule expiration de l'abonnement. |

**Précisions de mise en œuvre :**
- Le délai de 30 jours concerne les éléments temporaires de reprise ; il ne justifie pas la suppression de factures, justificatifs ou traces financières qui doivent être conservés séparément.
- Le compte parent créé avant paiement est un compte utilisateur réel. Il est distinct de la commande préparatoire anonyme.
- La désactivation intervient après **12 mois d'inactivité** pour un compte parent sans abonnement actif.
- Une première information est envoyée **30 jours avant** la désactivation, puis un rappel **7 jours avant** l'échéance. Les canaux utilisés sont ceux disponibles pour le compte, notamment le courriel et/ou le SMS.
- Constituent une activité : une connexion réussie, une modification du profil ou des paramètres de sécurité, une action volontaire dans l'espace familial, ou une action de gestion des enfants ou des invitations.
- Les traitements automatiques exécutés en arrière-plan ne réinitialisent pas le compteur d'inactivité.
- Si aucune activité n'est enregistrée à l'échéance, le compte est désactivé. La désactivation bloque l'accès mais ne supprime pas automatiquement les données.
- Pour réactiver son compte, le parent se connecte avec ses identifiants et vérifie son identité si nécessaire. Le compte est alors réactivé et les données conservées redeviennent accessibles selon les droits applicables.
- La réactivation du compte ne réactive pas automatiquement un abonnement payant expiré.
- La désactivation n'équivaut pas à une suppression des données. Les règles de suppression, d'export et de conservation des données familiales et pédagogiques restent distinctes.
- Les traitements automatiques doivent être exécutés côté serveur, journalisés et idempotents. Ils ne doivent jamais supprimer un abonnement payé, une famille active, un profil enfant, ni une transaction dont le statut n'est pas résolu.
- Ces durées sont des décisions produit validées pour ce parcours ; elles ne constituent pas une affirmation sur les durées légalement obligatoires, qui devront être vérifiées avant mise en production.

## 7. Cas d'erreur et scénarios à tester

- Le visiteur ferme l'application pendant la préparation de commande avant création de compte.
- La commande préparatoire expire après 7 jours avant que le parent ne crée son compte.
- Une commande après échec de paiement atteint 30 jours sans reprise et ses éléments temporaires sont nettoyés.
- Un compte parent sans abonnement atteint 12 mois d'inactivité : notifications à J-30 et J-7, puis désactivation à l'échéance en l'absence d'activité.
- Une connexion réussie pendant le préavis interrompt le processus de désactivation et actualise la date de dernière activité.
- Un parent se connecte à un compte désactivé, vérifie son identité si nécessaire et retrouve l'accès aux données conservées, sans réactivation automatique d'un abonnement expiré.
- Le parent possède déjà un compte et se connecte pour reprendre sa commande.
- Le parent crée son compte mais n'initie pas le paiement.
- Le paiement échoue : aucun espace familial ni profil enfant ne doit être créé.
- Le paiement est confirmé mais le parent quitte avant de configurer son espace familial ; il doit pouvoir reprendre cette configuration.
- Le parent ignore l'invitation facultative du second parent.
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

## 8. Notifications prévues

Au parent :
- vérification du compte ;
- invitation facultative du second parent ;
- confirmation de création de l'espace familial ;
- paiement en attente ;
- paiement confirmé ou refusé ;
- reçu ou justificatif ;
- rappel d'échéance ;
- information de désactivation à 30 jours puis rappel à 7 jours avant la désactivation d'un compte parent inactif ;
- confirmation de désactivation et, le cas échéant, de réactivation du compte ;
- renouvellement réussi ou échoué ;
- changement de formule ou du nombre d'enfants couverts ;
- expiration ou résiliation.

Le contenu des notifications doit rester discret et ne pas inclure de données pédagogiques sensibles.

## 9. Points à arbitrer avant développement du paiement

1. Grille tarifaire Essentiel et Famille Plus, mensuelle et annuelle.
2. Supplément par enfant additionnel et règle de facturation en cours de période.
3. Prestataire technique pour MTN Mobile Money et Orange Money.
4. Possibilité réelle de renouvellement automatique pour chaque moyen de paiement.
5. Règles de période de grâce après échec de renouvellement.
6. Politique de remboursement et traitement des remboursements partiels.
7. Règles de changement de formule en cours de période.
8. Règles de retrait ou d'ajout d'un enfant pendant une période déjà payée.
9. Notifications et canaux disponibles (courriel, SMS, notification dans l'application), notamment l'information préalable à la désactivation d'un compte parent inactif.

Aucun tarif, frais, délai fournisseur ou mécanisme de paiement récurrent n'est inventé dans ce document. Ces points devront être validés avant de choisir et d'intégrer le prestataire.

---

**Principe directeur :** le parent comprend exactement ce qu'il achète, pour quels enfants, à quel prix et pour quelle période ; aucun droit premium n'est activé avant confirmation fiable du paiement.
