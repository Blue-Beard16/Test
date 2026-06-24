# Projet de stage — Mon application Coupe du Monde 2026 ⚽

**Durée :** 2 semaines (10 jours)
**Niveau :** débutant — aucune connaissance préalable nécessaire
**Encadrement :** l'équipe de développement (réfère-toi au développeur présent au bureau)

---

## L'objectif

Tu vas créer **ta propre application web sur la Coupe du Monde**, de zéro, en HTML, CSS et JavaScript. À la fin du stage, tu auras un site qui fonctionne, que tu pourras montrer à ta famille et à tes copains, et tu sauras expliquer comment tu l'as construit.

Le projet est découpé en **3 étapes**. À la fin de chaque étape, ton application marche déjà : on ajoute juste de nouvelles fonctionnalités par-dessus. Pas de panique si tu ne finis pas tout — l'important c'est de comprendre ce que tu fais.

---

## Ce que tu vas construire

> 💡 **Le truc cool de ce projet :** ton appli ira chercher les **vraies données de la Coupe du Monde sur internet** (les groupes, les équipes, les matchs, les résultats) grâce à ce qu'on appelle une **API**. Tu n'auras donc pas à tout taper à la main : ton programme se met à jour tout seul avec les vrais résultats ! Le classement, lui, c'est ton appli qui le calculera elle-même à partir de ces résultats.

### Étape 1 — Récupérer et afficher les vraies données
Ton appli se connecte à une API (une source de données en ligne) pour récupérer les **groupes, les équipes et les matchs** de la Coupe du Monde, puis les affiche à l'écran avec les drapeaux et les scores.
👉 Tu apprends à aller chercher des données sur internet (`fetch`) et à les afficher.

### Étape 2 — Le classement calculé par ton appli
À partir des résultats récupérés, ton application calcule **elle-même** le classement de chaque groupe : points, victoires, nuls, défaites, différence de buts. Ça, l'API ne le donne pas — c'est ton code qui fait le travail.
👉 Tu apprends à faire des calculs et à trier des données avec du code.

### Étape 3 — Le jeu de pronostics
L'utilisateur prédit les scores des prochains matchs. L'application compare avec les vrais résultats (ceux de l'API !) et donne des points.
👉 Tu apprends à rendre ta page interactive et à réagir à ce que fait l'utilisateur.

> ⚠️ **Filet de sécurité :** si l'API ne répond pas (panne, internet coupé…), ton appli doit pouvoir fonctionner avec quelques données « de secours » écrites en dur. Un développeur de l'équipe te montrera comment. Comme ça, ta démo marche toujours.

---

## Le déroulé jour par jour

| Jour | Ce que tu fais | Objectif de la journée |
|------|----------------|------------------------|
| **J1** | Accueil, découverte de l'équipe et des outils. Installation de ton poste (éditeur de code). Première page HTML « Hello World ». | Afficher du texte dans le navigateur |
| **J2** | Bases du HTML et du CSS : titres, images, couleurs, mise en page. Tu crées la page d'accueil de ton appli. Bases du JavaScript (variables, listes). | Une page d'accueil qui a de l'allure |
| **J3** | Découverte de Git. On découvre **ce qu'est une API** : un développeur de l'équipe te montre l'API choisie et les vraies données qu'elle renvoie (dans le navigateur). | Comprendre d'où viennent les données |
| **J4** | **Étape 1a** : ton premier `fetch` ! Récupérer les données de l'API et les afficher (même en mode brut au début). | Les vraies données arrivent dans ton appli |
| **J5** | **Étape 1b** : afficher proprement les matchs et les groupes (cartes, drapeaux, scores). Point d'étape avec un développeur de l'équipe. | ✅ Les vrais matchs s'affichent joliment |
| **J6** | Notions de calcul et de conditions en JavaScript. Tu commences à compter les points d'une équipe à partir des résultats. | Calculer les points d'une équipe |
| **J7** | **Étape 2** : calculer et afficher le classement complet d'un groupe, trié du 1er au dernier. | ✅ Le classement calculé fonctionne |
| **J8** | **Étape 3a** : ajouter un formulaire où l'utilisateur saisit ses pronostics. | L'utilisateur peut prédire les scores |
| **J9** | **Étape 3b** : comparer les pronostics aux vrais résultats et calculer les points. Une fonctionnalité bonus de ton choix. | ✅ Le jeu de pronostics fonctionne |
| **J10** | Finitions, derniers tests. **Démo devant l'équipe** et rédaction du rapport de stage. | Présenter ton projet fini 🎉 |

---

## Les technologies utilisées

Voici tout ce que tu vas manipuler pendant le stage. Tu n'as rien à connaître à l'avance !

**Langages**
- **HTML** — la structure de la page (les titres, les images, les blocs)
- **CSS** — le style (les couleurs, les polices, la mise en page)
- **JavaScript** — la logique et l'interactivité (les calculs, les clics, l'affichage des données)

**Données & échanges**
- **API REST** — la source de données en ligne d'où viennent les vraies infos de la Coupe du Monde (voir la *Fiche technique API*)
- **JSON** — le format dans lequel l'API renvoie les données
- **`fetch`** — la commande JavaScript qui va chercher les données sur internet

**Outils**
- **VS Code** — l'éditeur de code dans lequel tu écris ton programme
- **Un navigateur web** (Chrome / Firefox) — pour voir le résultat et inspecter les données
- **Git** — pour sauvegarder les différentes versions de ton travail

> Pas de framework compliqué (React, Angular…) : on reste sur les bases du web, c'est parfait pour apprendre et comprendre ce qui se passe vraiment.

---

## Quelques règles importantes

- **Pose des questions !** Personne ne sait coder en arrivant. Bloquer 5 minutes c'est normal, bloquer 30 minutes sans demander, non. Tu peux t'adresser à **n'importe quel développeur de l'équipe présent au bureau** : il y a toujours quelqu'un sur place pour t'aider. 🙋
- **Sauvegarde souvent** ton travail (un développeur de l'équipe te montrera comment).
- **Mieux vaut un projet simple qui marche** qu'un projet ambitieux qui ne fonctionne pas. On préfère la qualité à la quantité.

---

## Comment ton travail sera évalué

Ce n'est **pas** une note d'informatique. On regarde :

- Ta **curiosité** et ta capacité à poser des questions
- Ta **persévérance** face aux problèmes (le code, ça plante, c'est normal !)
- Ce que tu as **compris** (savoir expliquer ton projet)
- Le **résultat final**, quel que soit le nombre d'étapes terminées
- Ton **comportement** dans l'équipe (ponctualité, implication)

---

## Pour aller plus loin (si tu as fini en avance)

- Afficher **plusieurs groupes** à la fois (toute la phase de poules)
- Mettre à jour les résultats **automatiquement** toutes les X secondes (rafraîchissement)
- Faire un **mode sombre** ou des animations
- Rendre la page **responsive** (qui s'adapte au téléphone)
- Ajouter un **podium** ou des médailles pour le joueur qui a le meilleur score de pronostics

---

*Bon stage, et amuse-toi bien ! Le plus important c'est d'apprendre des choses et d'être fier de ce que tu auras construit.* ⚽🏆
