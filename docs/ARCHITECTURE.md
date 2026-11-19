# Architecture technique – version initiale

## Orientation
Application hybride : site public, espaces familiaux et contenus pédagogiques privés après connexion.

## Stack envisagée
- Next.js + React + TypeScript
- Tailwind CSS
- Supabase Auth
- PostgreSQL
- Supabase Storage
- Supabase Row Level Security (RLS)
- Vercel (hébergement à confirmer)
- GitHub (code, documentation et historique)

## Principaux domaines
1. Identité et comptes : utilisateurs, sessions et profils.
2. Familles : espaces familiaux, membres, invitations, réglages.
3. Enfants : profils, tranche d'âge, portrait/avatar, préférences.
4. Pédagogie : académies, programmes, modules, leçons, versions d'âge, traductions, médias, quiz, exercices, missions.
5. Progression : résultats, tentatives, progrès, XP, récompenses et validations parentales.
6. Personnalisation : pensées inspirantes, historique, favoris.
7. Administration : contributeurs, rôles, permissions, workflow de validation, versions de contenus.
8. Audit et confidentialité : journalisation, consentements, demandes de confidentialité.

## Principes d'architecture
- Les autorisations doivent être appliquées côté serveur et base de données, pas seulement dans l'interface.
- RLS est obligatoire pour les données familiales et les profils enfants.
- Les comptes des deux parents sont distincts et reliés à un espace familial commun.
- Les enfants ne voient que leur profil et leur progression; les parents autorisés voient les profils de leur famille.
- Les contenus sont bilingues et versionnés.
- XP et récompenses sont calculés/attribués côté serveur.
- Médias et portraits des enfants sont privés.
- Synchronisation centrale de la progression entre appareils.
- La conception doit favoriser les faibles débits, le chargement progressif et la PWA.
- Les secrets et clés privées ne sont jamais committés.

## Entités initiales (à affiner)
users, families, family_members, parent_invitations, child_profiles, family_settings, parental_consents, academies, programs, modules, lessons, lesson_age_versions, lesson_translations, lesson_media, exercises, questions, answers, missions, child_progress, lesson_attempts, quiz_attempts, mission_submissions, mission_validations, rewards, child_rewards, xp_transactions, motivational_quotes, quote_history, child_favorite_quotes, staff_profiles, roles, permissions, staff_role_assignments, content_submissions, content_reviews, content_versions, audit_logs, notifications, devices.

## Architecture de sécurité
- Authentification robuste.
- RLS et contrôle d'accès.
- Permissions minimales.
- Validation côté serveur.
- Limitation de débit sur les fonctions sensibles.
- Protection des uploads.
- Consentement parental pour les traitements liés aux enfants.
- Tests d'isolation inter-familles.
- Sauvegardes et procédure de restauration testée.

Cette architecture est un point de départ. Le schéma SQL, les règles RLS, les flux d'authentification et les décisions techniques détaillées seront définis avant la mise en production.
