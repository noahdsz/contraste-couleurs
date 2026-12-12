# Aperçu du contraste

Vois en un clin d'œil si un texte est lisible, sans quitter ton éditeur.

## Utilisation

1. Dans ton code, sélectionne deux couleurs, par exemple :
   ```
   color: #F0F078; background: #1E3C78;
   ```
2. Ouvre la palette de commandes (`Ctrl + Maj + P`) et lance **Aperçu du contraste : ouvrir**.
3. Une fenêtre s'ouvre à côté de ton code, avec le contraste et un verdict de lisibilité. Elle se met à jour quand tu changes ta sélection.

La première couleur est celle du texte, la deuxième celle du fond.

## Formats de couleur acceptés

- `#fff` (version courte)
- `#1E3C78` (version complète)

## Les seuils utilisés

Le verdict suit les règles d'accessibilité WCAG : 4,5 pour du texte normal et 3 pour du grand texte, au niveau AA.

## Aller plus loin

Ce projet existe aussi comme bibliothèque et comme commande du terminal : [contraste-couleurs sur GitHub](https://github.com/noahdsz/contraste-couleurs).

## Licence

MIT