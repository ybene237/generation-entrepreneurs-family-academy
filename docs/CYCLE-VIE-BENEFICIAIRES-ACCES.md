# Cycle de vie des bénéficiaires et de leurs accès
## GÉNÉRATION ENTREPRENEURS – Family Academy

- **Version :** 1.1 — 29 novembre 2026
- **Statut :** arbitrages fonctionnels validés par le porteur du projet ; paramètres opérationnels à préciser
- **Branche :** `feature/espace-parents`
- **Documents liés :** `docs/OFFRE-PARTENARIATS.md`, `docs/MATRICE-ROLES-PERMISSIONS-PARTENAIRES.md`

> Ce document décrit le fonctionnement cible des bénéficiaires et des accès financés ou attribués dans les programmes Familles, École et Impact. Il ne signifie pas que ces mécanismes sont déjà développés.

---

## 1. Objectifs

Définir un parcours fiable, traçable et compréhensible depuis l'identification d'un bénéficiaire jusqu'à la clôture de son accès, sans confondre :
- le **profil familial** de l'enfant et son espace privé ;
- le **droit d'accès** à la plateforme, qui peut être payé par la famille ou financé par un partenaire ;
- l'**appartenance à un programme**, qui définit le périmètre et la période d'un partenariat ;
- le **compte utilisateur** du parent, de l'encadreur ou de l'enfant, selon le modèle d'authentification retenu.

Un financement partenaire ne donne pas automatiquement au partenaire accès à l'espace familial privé.

## 2. Principes de gestion

1. **Un enfant, un profil de référence :** éviter de créer plusieurs profils pédagogiques pour un même enfant lorsque celui-ci participe à plusieurs dispositifs. Les règles de rapprochement doivent toutefois éviter les fusions automatiques risquées.
2. **Le parent reste central :** pour un parcours familial, le parent ou responsable légal crée et administre l'espace familial.
3. **L'accès est distinct du profil :** suspendre ou terminer un financement ne doit pas supprimer automatiquement le profil ni l'historique pédagogique de l'enfant.
4. **Un accès est borné :** chaque droit possède une source de financement, une période de validité, un périmètre de contenus/services et un statut.
5. **Aucune activation silencieuse :** les informations utiles, les conditions et les autorisations requises sont présentées avant l'activation.
6. **Réversibilité maîtrisée :** suspension, transfert et clôture suivent des règles explicites et journalisées.
7. **Minimisation des données :** collecter uniquement les données nécessaires au programme ; privilégier des identifiants de bénéficiaires lorsque l'identité complète n'est pas indispensable.
8. **Pas de perte de données par défaut :** une fin de programme clôt le droit financé, pas automatiquement le compte familial ni les productions de l'enfant.
9. **Contrôle du périmètre :** un partenaire ne gère que les bénéficiaires de son organisation et des programmes auxquels il est affecté.
10. **Protection des mineurs :** information du parent/responsable légal et gestion des autorisations nécessaires avant tout accès ou partage de données individuelles.

## 3. Objets fonctionnels à distinguer

| Objet | Description | Exemple |
|---|---|---|
| Organisation partenaire | Structure contractante | École, association, fondation |
| Programme | Cadre contractuel de déploiement | Programme École 2027 |
| Cohorte / groupe | Ensemble de bénéficiaires suivi dans le programme | Classe CM2, cohorte de 80 familles |
| Bénéficiaire | Personne éligible ou inscrite au programme | Enfant identifié par un code |
| Profil enfant | Profil pédagogique rattaché à un espace familial | Profil de l'enfant dans la famille |
| Responsable légal | Parent ou adulte habilité selon le cadre retenu | Parent administrateur |
| Droit d'accès | Autorisation d'utiliser la plateforme pendant une période | Accès sponsorisé 12 mois |
| Invitation | Message ou procédure permettant à un responsable de rejoindre ou compléter l'inscription | Invitation parent |
| Attribution financière | Affectation d'un accès payé ou sponsorisé à un bénéficiaire | Accès financé par une fondation |

Ces objets doivent être reliés par des identifiants internes stables. Le nom ou l'adresse électronique ne doivent pas servir seuls d'identifiant technique.

## 4. Cycle de vie du bénéficiaire

États proposés :

1. **Pré-identifié** — personne inscrite sur une liste de travail ou signalée comme bénéficiaire potentiel ; aucun accès actif.
2. **Éligible** — critères du programme vérifiés ; bénéficiaire autorisé à recevoir une invitation ou une proposition d'inscription.
3. **Invité** — invitation envoyée au parent/responsable légal ou à l'adulte désigné selon le programme.
4. **Inscription en attente** — informations et autorisations requises non encore complétées.
5. **Inscrit** — inscription finalisée et profil ou rattachement familial confirmé.
6. **Actif** — au moins un droit d'accès valide et activé.
7. **Suspendu** — accès temporairement bloqué, sans suppression du profil ni des données.
8. **Clôturé dans le programme** — participation à ce programme terminée ; les autres droits éventuels restent indépendants.

Le statut du bénéficiaire dans un programme ne doit pas être confondu avec le statut global de son compte familial.

## 5. Cycle de vie du droit d'accès

États proposés :

- **Disponible :** accès provisionné mais non attribué.
- **Attribué :** accès réservé à un bénéficiaire identifié dans le périmètre du programme.
- **En attente d'activation :** parent/responsable doit compléter l'étape requise.
- **Actif :** accès utilisable, dans les limites du contrat.
- **Suspendu :** accès temporairement inutilisable.
- **Expiré :** période de validité terminée.
- **Révoqué :** accès retiré avant son échéance, avec motif enregistré.
- **Réaffectable :** accès retourné au quota du programme et pouvant être attribué à un autre bénéficiaire, si le contrat l'autorise.

Un accès expiré ou révoqué ne doit pas être réactivé implicitement. Toute prolongation ou réactivation doit être autorisée et tracée.

## 6. Parcours opérationnels

### 6.1 Programme École

1. Family Academy crée l'organisation et le programme à partir de la convention.
2. L'administrateur partenaire crée les classes/groupes et les encadreurs autorisés.
3. L'école importe ou saisit les bénéficiaires avec le minimum de données requis.
4. Le système contrôle les doublons potentiels et les champs obligatoires.
5. Une invitation est transmise au parent/responsable légal selon le canal et le processus retenus.
6. Le parent reçoit l'information sur le programme, les conditions et les autorisations nécessaires.
7. Après finalisation, le profil enfant est rattaché à l'espace familial ou créé selon le processus sécurisé.
8. L'accès financé par l'école est attribué puis activé.
9. L'élève rejoint le groupe prévu ; l'encadreur n'accède qu'aux informations autorisées pour ce groupe.
10. À la fin du programme, l'accès financé est clôturé ou renouvelé ; le profil familial et les données personnelles ne sont pas supprimés automatiquement.

**Cas particulier — école relais :** elle diffuse l'information, mais ne crée pas de droit d'accès sur l'espace familial et ne consulte pas les données des enfants des familles qui souscrivent directement.

### 6.2 Programme Familles — association / organisation

1. Family Academy crée l'organisation, le programme et la cohorte.
2. Le partenaire mobilise les familles selon les critères convenus.
3. Les bénéficiaires sont enregistrés avec un identifiant de suivi ; les données nominatives ne sont collectées que si elles sont nécessaires.
4. Le parent est invité à créer ou rejoindre son espace familial.
5. Les informations et autorisations requises sont complétées.
6. Le ou les accès financés sont attribués à l'espace familial et aux profils enfants concernés.
7. Le partenaire consulte les indicateurs agrégés ; une liste nominative n'est accessible que si une permission spécifique le prévoit.
8. En fin de programme, le droit sponsorisé expire ou est renouvelé ; la famille conserve son espace selon les conditions générales de la plateforme.

### 6.3 Programme Impact — financeur

1. Family Academy configure le programme, le budget, le volume d'accès et les critères d'éligibilité.
2. Le partenaire financeur consulte les volumes et indicateurs prévus, sans accès nominatif par défaut.
3. Les bénéficiaires sont identifiés et inscrits par l'intermédiaire opérationnel convenu (Family Academy, école ou association).
4. Les accès sont provisionnés et attribués.
5. Le tableau de bord présente les accès disponibles, attribués, activés, suspendus et expirés.
6. Les rapports d'impact utilisent des données agrégées ou pseudonymisées.
7. À la clôture, les accès non utilisés sont traités selon la convention ; les données individuelles ne sont pas transmises au financeur par défaut.

## 7. Invitation et activation

L'invitation doit préciser au minimum :
- l'organisation et le programme à l'origine de l'invitation ;
- le rôle attendu du destinataire ;
- le bénéficiaire concerné, dans la limite des informations nécessaires ;
- la durée de validité de l'invitation ;
- les étapes à accomplir ;
- les informations relatives aux données et autorisations ;
- le contact à joindre en cas d'erreur ou de refus.

Règles proposées :
- une invitation possède un jeton sécurisé, à usage limité et avec expiration ;
- le jeton ne révèle pas de données personnelles dans l'URL ;
- une invitation expirée peut être renvoyée par un utilisateur habilité ;
- une invitation déjà utilisée ne peut pas être réutilisée ;
- l'activation est confirmée après les vérifications et autorisations nécessaires ;
- les échecs et renvois sont journalisés sans enregistrer de secrets.

Les canaux (courriel, SMS, lien remis par l'école ou l'association) et les délais précis restent à arbitrer selon les capacités opérationnelles et le contexte local.

## 8. Suspension, transfert et réaffectation

### Suspension
Motifs possibles : demande du parent, erreur d'attribution, incident de sécurité, suspension contractuelle ou besoin de vérification.
- La suspension bloque l'utilisation du droit concerné.
- Elle ne supprime ni le profil enfant ni l'historique.
- Le motif, l'auteur, la date et la durée prévue sont enregistrés.
- La levée de suspension nécessite une personne habilitée et une vérification du motif.

### Transfert
Un transfert peut concerner un changement de groupe, d'établissement ou de programme.
- Vérifier que le nouveau périmètre est autorisé.
- Retirer l'ancien rattachement lorsque nécessaire.
- Créer le nouveau rattachement sans exposer les données à l'ancien partenaire.
- Conserver la traçabilité du transfert.
- Ne pas transférer un accès financé vers un autre programme si la convention ne l'autorise pas.

### Réaffectation d'un accès sponsorisé
Possible uniquement si le contrat l'autorise (par exemple, bénéficiaire inéligible, désistement ou accès non activé).
- Révoquer ou libérer l'attribution initiale.
- Vérifier que l'accès peut être réutilisé et que sa durée restante est suffisante.
- Attribuer à un nouveau bénéficiaire éligible.
- Journaliser l'ancien et le nouvel identifiant de bénéficiaire, le motif et l'auteur.
- Ne jamais transférer les données pédagogiques d'un enfant avec l'accès financier.

## 9. Renouvellement, expiration et clôture

Avant l'échéance, prévoir des alertes au responsable Family Academy et, selon le contrat, au partenaire et au parent.
À l'échéance :
- le droit d'accès partenaire passe à « expiré » si aucun renouvellement n'a été validé ;
- les contenus et services réservés à cet accès deviennent indisponibles selon les règles annoncées ;
- le parent est informé des possibilités de souscription familiale ou de financement renouvelé ;
- le profil familial et les données pédagogiques ne sont pas supprimés automatiquement ;
- les données de suivi du programme sont conservées selon une durée définie et les obligations applicables ;
- les exports et rapports de clôture sont limités aux destinataires et données prévus au contrat.

La clôture du programme ne doit pas interrompre un autre abonnement familial ou un autre droit de financement valide.

## 10. Gestion des doublons et rattachement à une famille existante

Le système doit permettre qu'un parent déjà inscrit rattache un enfant à un programme partenaire sans créer un second profil enfant.
- Vérifier le rattachement avec une procédure sécurisée.
- Ne pas révéler à l'école ou à l'association qu'un enfant possède déjà un compte familial sans base autorisée.
- En cas de correspondance incertaine, demander une vérification humaine ; ne pas fusionner automatiquement.
- Journaliser les opérations de rapprochement et de correction.
- Prévoir une procédure de résolution des erreurs d'identité et de rattachement.

## 11. Notifications et traçabilité

Événements pouvant déclencher une notification :
- invitation créée, envoyée, expirée ou renvoyée ;
- inscription finalisée ;
- accès attribué, activé, suspendu, rétabli, transféré, révoqué ou expiré ;
- renouvellement demandé, accepté ou refusé ;
- programme clôturé ;
- changement d'encadreur ou de groupe.

Les notifications doivent être adaptées au destinataire : parent, bénéficiaire, administrateur partenaire ou équipe Family Academy. Elles ne doivent pas divulguer de données pédagogiques ou personnelles à un destinataire non habilité.

Journaliser au minimum : acteur, date/heure, action, bénéficiaire concerné, programme, droit d'accès, motif, résultat et approbation éventuelle.

## 12. Indicateurs de pilotage

Pour chaque programme, prévoir au minimum :
- quota d'accès contractuel ;
- accès provisionnés ;
- accès disponibles ;
- bénéficiaires éligibles ;
- invitations envoyées et en attente ;
- inscriptions finalisées ;
- accès attribués et activés ;
- accès suspendus, révoqués et expirés ;
- renouvellements ;
- taux d'activation, avec dénominateur explicite.

Les indicateurs présentés aux partenaires doivent respecter leurs permissions et les seuils de confidentialité. Un taux d'activation ne doit pas être présenté sans préciser la population de référence et la période.

## 13. Décisions validées et règles à préciser

Le porteur du projet a validé les cinq arbitrages suivants :

1. **Point d'entrée de l'inscription — C : les deux parcours sont possibles selon le programme.** Le parent peut créer son espace puis accepter une invitation ; un partenaire peut également initier une préinscription, que le parent ou responsable légal doit finaliser et valider avant l'activation de l'espace familial et des accès concernés.
2. **Canaux d'invitation — D : plusieurs canaux selon le contexte.** Le dispositif pourra combiner courriel, SMS/téléphone et lien ou code remis par l'école ou l'association. Le canal utilisé dépendra du programme, des coordonnées disponibles et des capacités opérationnelles ; aucun canal unique n'est imposé à tous les bénéficiaires.
3. **Financement — C : règle déterminée par le contrat.** Chaque convention précise l'échéance et indique si une période de grâce existe, sa durée et ses conditions. À défaut de disposition particulière, l'accès financé expire à la date prévue ; la famille est informée des possibilités de continuité.
4. **Réaffectation — C : selon le contrat et une procédure tracée.** La convention définit les cas autorisés. Toute réaffectation doit libérer ou révoquer l'attribution initiale, vérifier l'éligibilité du nouveau bénéficiaire et journaliser le motif, l'auteur et les deux attributions. Les données pédagogiques ne sont jamais transférées avec l'accès financier.
5. **Rattachement à un espace familial existant — C : les deux méthodes sont possibles.** Le parent peut effectuer le rattachement à l'aide d'un code sécurisé ; Family Academy peut intervenir après vérification lorsque le cas l'exige. Aucun rapprochement automatique incertain ni fusion automatique de profils n'est autorisé.

### Paramètres opérationnels restant à définir

Les principes ci-dessus sont validés. La conception détaillée devra encore préciser :
- les canaux effectivement disponibles au lancement et leurs coûts ;
- la durée de validité des invitations et les règles de renvoi ;
- les délais de préavis avant échéance et les éventuelles périodes de grâce par type de contrat ;
- les motifs admissibles de réaffectation et les personnes habilitées à l'approuver ;
- les éléments de vérification requis pour le rattachement d'un profil existant ;
- les durées de conservation des données de bénéficiaires et des journaux, en cohérence avec la politique de confidentialité et les obligations applicables.

Ces paramètres ne remettent pas en cause les cinq décisions validées ; ils seront fixés dans les spécifications opérationnelles et les conventions types.

---

**Principe directeur :** un partenaire peut financer ou faciliter un accès ; le parent conserve la maîtrise de l'espace familial, et l'enfant conserve son parcours pédagogique sans dépendre de la continuité d'un financement particulier.
