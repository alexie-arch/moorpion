# Morpion

Mini-projet du module **IHM et Programmation Web 1** (ISGIS).
Jeu de morpion (Tic-Tac-Toe) en HTML, CSS et JavaScript, sans bibliothèque externe.

## Fonctionnalités

- Deux modes : deux joueurs, ou contre l’ordinateur (vous jouez X)
- Détection des victoires et des matchs nuls, cases gagnantes mises en évidence
- Scores (X, O, nuls), nouvelle manche, remise à zéro et changement de mode
- En mode deux joueurs, le premier à jouer alterne à chaque manche
- Accessibilité : utilisable au clavier, messages annoncés aux lecteurs d’écran

## Lancer le jeu

1. Placer `index.html`, `style.css` et `script.js` dans le même dossier.
2. Ouvrir `index.html` dans un navigateur récent.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page |
| `style.css` | Mise en forme |
| `script.js` | Logique du jeu |

## Stratégie de l’ordinateur

Il gagne s’il le peut, sinon il bloque le joueur, sinon il prend le centre, sinon il joue au hasard.

## Auteur

Nom et prénom : Malek Fourati  
Groupe : G3M2  
Année universitaire : 2026/2027
