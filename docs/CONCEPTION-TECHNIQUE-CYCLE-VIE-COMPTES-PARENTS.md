# Conception technique — Cycle de vie des comptes parents
## GÉNÉRATION ENTREPRENEURS – Family Academy

- **Version :** 1.0 — 29 novembre 2026
- **Statut :** conception technique de référence — à implémenter et tester
- **Branche :** `feature/espace-parents`
- **Documents liés :** `docs/CAHIER-DES-CHARGES-FONCTIONNEL-TECHNIQUE.md`, `docs/PARCOURS-ABONNEMENT-FAMILIAL.md`

> Ce document définit l'architecture cible. Le mécanisme n'est pas encore développé. Les noms de tables et colonnes sont indicatifs et doivent être rapprochés du schéma réel avant toute migration.

## 1. Décisions fonctionnelles à mettre en œuvre

| Situation | Règle |
|---|---|
| Commande sans compte parent | 7 jours, puis suppression des seules données temporaires |
| Commande après échec de paiement | 30 jours pour reprendre la commande |
| Compte parent sans abonnement actif | Désactivation après 12 mois d'inactivité |
| Préavis | Notification à J-30, puis rappel à J-7 |
| Réactivation | Connexion, vérification d'identité si nécessaire, puis réactivation du compte |
| Abonnement expiré | La réactivation du compte ne réactive pas l'abonnement |

La désactivation ne constitue ni une suppression du compte ni une suppression automatique des données familiales ou pédagogiques.

## 2. Architecture recommandée

Le mécanisme repose sur quatre éléments :
1. **Profil parent PostgreSQL :** état du compte et date de dernière activité reconnue.
2. **Services serveur Next.js :** enregistrement de l'activité, contrôles d'accès et opérations de cycle de vie.
3. **Traitement planifié côté serveur :** vérification quotidienne des échéances, notifications et désactivation.
4. **Journal d'audit :** notifications, désactivations, interruptions de préavis et réactivations.

Le navigateur ne doit jamais pouvoir modifier directement les dates de dernière activité, les statuts de désactivation ou les événements d'audit.

## 3. Modèle de données proposé

Les noms ci-dessous sont indicatifs. Vérifier les tables existantes avant de créer une migration.

### 3.1 Profil parent

Ajouter au profil parent existant, ou à une table équivalente :

| Champ proposé | Type indicatif | Rôle |
|---|---|---|
| `account_status` | enum ou text contrôlé | `active`, `deactivated` |
| `last_activity_at` | timestamptz | Dernière activité reconnue |
| `deactivation_notice_30d_sent_at` | timestamptz nullable | Envoi de la notification J-30 |
| `deactivation_notice_7d_sent_at` | timestamptz nullable | Envoi du rappel J-7 |
| `deactivated_at` | timestamptz nullable | Date de désactivation |
| `reactivated_at` | timestamptz nullable | Date de dernière réactivation |

La création du compte initialise `last_activity_at`. Une activité reconnue pendant le préavis annule le processus et remet à zéro les indicateurs de notification.

### 3.2 Journal du cycle de vie

Créer une table dédiée, par exemple `account_lifecycle_events`, comprenant :
- identifiant d'événement et identifiant du compte parent ;
- type : activité reconnue, notification J-30, notification J-7, préavis annulé, désactivation, réactivation ;
- date UTC, canal éventuel, résultat technique ;
- métadonnées minimales nécessaires à l'audit.

Le journal est alimenté exclusivement côté serveur. Ne pas y stocker de mot de passe, jeton de session ou contenu pédagogique.

### 3.3 Séparation des statuts

Le statut du compte parent doit être distinct du statut de l'abonnement, de l'espace familial, des profils enfants et des transactions. Un parent peut avoir un compte désactivé alors que des données familiales doivent rester conservées, ou un compte actif sans abonnement.

## 4. Définition et enregistrement de l'activité

Activités reconnues :
- connexion réussie ;
- modification du profil ou des paramètres de sécurité ;
- action volontaire dans l'espace familial ;
- gestion des profils enfants ;
- création, acceptation ou révocation d'une invitation.

Les tâches automatiques, synchronisations silencieuses et traitements planifiés ne constituent pas une activité.

Règles :
1. Enregistrer l'activité côté serveur après validation de l'action.
2. Mettre à jour `last_activity_at` avec l'heure UTC du serveur.
3. Ne jamais accepter une date fournie par le navigateur.
4. Une activité reconnue pendant le préavis interrompt la désactivation et réinitialise les indicateurs J-30/J-7.

## 5. Éligibilité et calendrier

Un compte est éligible si :
- le compte parent est actif ;
- aucun abonnement payant n'est actuellement actif selon les règles métier ;
- aucune activité reconnue n'a interrompu le processus ;
- aucune procédure de sécurité ou de support ne justifie une suspension distincte.

| Échéance depuis `last_activity_at` | Action |
|---|---|
| 11 mois (J-30) | Première notification |
| 11 mois + 23 jours (J-7) | Rappel |
| 12 mois | Désactivation si aucune activité reconnue n'est intervenue |

Calculer les échéances à partir de l'heure UTC de la base, avec une règle cohérente pour les fins de mois et années bissextiles.

## 6. Traitement planifié quotidien

Le traitement serveur :
1. sélectionne les comptes actifs sans abonnement actif arrivés à une échéance ;
2. vérifie à nouveau l'éligibilité avant chaque action ;
3. envoie la notification J-30 ou J-7 si elle est due et non déjà confirmée ;
4. journalise le résultat ;
5. à 12 mois, vérifie une dernière fois le statut et la dernière activité ;
6. désactive le compte si les conditions restent réunies ;
7. invalide les sessions selon le mécanisme officiellement supporté par la version Supabase Auth utilisée.

Le traitement doit être idempotent, authentifié, journalisé, observable et reprenable après interruption. Des contraintes d'unicité ou un mécanisme transactionnel doivent empêcher les notifications et désactivations en double. Une notification n'est marquée comme envoyée qu'après confirmation du service d'envoi ; les échecs doivent pouvoir être rejoués sans doublon.

## 7. Désactivation et contrôle d'accès

La désactivation bloque l'accès sans supprimer les données :
- passer le profil parent à `deactivated` côté serveur ;
- invalider ou révoquer les sessions avec les fonctions supportées par la version Supabase Auth retenue ;
- refuser toute nouvelle opération privée ;
- vérifier le statut dans les contrôles serveur Next.js ;
- appliquer des politiques RLS empêchant l'accès aux données privées depuis un compte désactivé ;
- conserver les relations et données nécessaires à la continuité, à l'audit et aux obligations applicables.

Une simple redirection d'interface n'est pas suffisante. Les contrôles doivent être appliqués côté serveur et dans PostgreSQL/RLS. Les comptes disposant d'un abonnement actif sont exclus de ce processus.

## 8. Réactivation

Parcours cible :
1. Le parent tente de se connecter.
2. Le système identifie le statut désactivé.
3. Le parent vérifie son identité selon le niveau de risque, par exemple au moyen d'un lien ou code à usage unique sur un contact vérifié.
4. Le serveur réactive le compte, actualise `reactivated_at` et `last_activity_at`, puis remet à zéro les indicateurs de préavis.
5. L'événement est journalisé et les données conservées redeviennent accessibles selon les droits applicables.

La réactivation ne réactive jamais automatiquement un abonnement expiré, un paiement échoué ou un accès partenaire arrivé à échéance. Une suspension de sécurité distincte ne peut pas être contournée.

## 9. Notifications

Prévoir quatre modèles :
- avertissement de désactivation dans 30 jours ;
- rappel de désactivation dans 7 jours ;
- confirmation de désactivation ;
- confirmation de réactivation.

Les messages indiquent la raison, la date prévue, les actions permettant de conserver le compte, le moyen de contacter le support et le fait que la désactivation ne signifie pas la suppression immédiate des données. Canaux : courriel et/ou SMS selon les coordonnées vérifiées et les services configurés. Jamais de notification de ce type à l'enfant.

## 10. Sécurité et exploitation

- Secrets et opérations privilégiées exclusivement côté serveur.
- Aucune clé Supabase de service dans le navigateur.
- Protection des fonctions de mise à jour du statut et de l'activité.
- Revue et tests RLS pour comptes actifs et désactivés.
- Journaux limités aux informations nécessaires.
- Authentification dédiée des tâches planifiées et rotation des secrets.
- Indicateurs : comptes éligibles, notifications envoyées/échouées, désactivations, réactivations et erreurs.
- Procédure d'intervention manuelle du support, documentée et journalisée.

## 11. Tests d'acceptation

### Activité
- Une connexion et une action volontaire reconnue mettent à jour la dernière activité.
- Une tâche automatique ne la met pas à jour.
- Une activité pendant le préavis annule les notifications restantes et la désactivation.

### Notifications
- J-30 et J-7 sont envoyées chacune une seule fois.
- Un échec d'envoi peut être rejoué sans doublon.
- Une activité entre J-30 et J-7 empêche le rappel et la désactivation.

### Désactivation et réactivation
- Un compte sans abonnement actif et inactif depuis 12 mois est désactivé.
- Un compte avec abonnement actif est exclu.
- Un compte désactivé n'accède plus aux données privées via interface, API ou RLS.
- Les données familiales et pédagogiques ne sont pas supprimées.
- Un parent désactivé peut vérifier son identité et réactiver son compte.
- Un abonnement expiré reste expiré après réactivation.

### Robustesse
- Deux exécutions concurrentes ne provoquent pas de doublons.
- Une interruption du traitement peut être reprise.
- Les fuseaux horaires et fins de mois ne déplacent pas les échéances.
- Les erreurs sont journalisées sans exposer de secrets.

## 12. Étapes d'implémentation

1. Inspecter le schéma Supabase réel et identifier la table de profil parent.
2. Confirmer les noms de tables, relations et politiques RLS.
3. Préparer une migration SQL additive et réversible.
4. Implémenter le service serveur d'enregistrement de l'activité.
5. Implémenter le traitement planifié et le service de notification.
6. Implémenter la désactivation et l'invalidation des sessions.
7. Implémenter le parcours de réactivation.
8. Ajouter les tests unitaires, d'intégration et RLS.
9. Tester avec des comptes fictifs et des dates simulées.
10. Faire valider le résultat avant toute fusion ou mise en production.

---

**Principe de sécurité :** désactiver l'accès sans détruire les données ; toute décision de cycle de vie est prise côté serveur, vérifiée dans la base et traçable.
