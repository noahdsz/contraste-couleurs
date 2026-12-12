# contraste-couleurs

Un petit outil pour calculer le contraste entre deux couleurs et savoir si un texte est lisible, selon les règles d'accessibilité WCAG.

**[Essayer la démo en ligne](https://noahdsz.github.io/contraste-couleurs/)**

Il s'utilise de trois façons : dans ton code, dans le terminal, ou dans VS Code.

## Ce que ça fait

- Calcule le ratio de contraste entre deux couleurs (de 1 à 21).
- Dit si le contraste suffit pour du texte normal ou du grand texte, aux niveaux AA et AAA.
- Fabrique une petite image d'aperçu (SVG) avec le verdict.
- Refuse les couleurs invalides avec un message d'erreur clair.

## Installation

```
npm install contraste-couleurs
```

## 1. Dans ton code

```javascript
import { verdict, ratioContraste, apercu } from "contraste-couleurs";

ratioContraste("#000000", "#ffffff");
// 21

verdict("#777777", "#ffffff");
// {
//   ratio: 4.48,
//   texteNormalAA: false,
//   grandTexteAA: true,
//   texteNormalAAA: false,
//   grandTexteAAA: false
// }

apercu("#F0F078", "#1E3C78");
// un texte SVG, à insérer dans une page web
```

## 2. Dans le terminal

Installe l'outil une fois pour toutes :

```
npm install -g contraste-couleurs
```

Puis, depuis n'importe quel dossier :

```
contraste "#F0F078" "#1E3C78"
```

La première couleur est celle du texte, la deuxième celle du fond. Mets toujours les couleurs **entre guillemets**, car sans eux le terminal prend le `#` pour un commentaire.

Tu obtiens un petit bloc coloré, le chiffre du contraste, et les réponses pour le texte normal et le grand texte.

## 3. Dans VS Code

Une extension ouvre une petite fenêtre d'aperçu à côté de ton code.

1. Dans ton code, sélectionne deux couleurs, par exemple `color: #F0F078; background: #1E3C78;`.
2. Ouvre la palette de commandes (`Ctrl + Maj + P`) et lance **Aperçu du contraste : ouvrir**.
3. La fenêtre se met à jour toute seule quand tu changes ta sélection.

Installe l'extension depuis le [Marketplace de VS Code](https://marketplace.visualstudio.com/items?itemName=noahsz.apercu-contraste), ou cherche « Aperçu du contraste » dans le panneau des extensions.

## Les fonctions

| Fonction | Ce qu'elle fait |
|---|---|
| `ratioContraste(a, b)` | Rend le chiffre du contraste entre deux couleurs. |
| `verdict(a, b)` | Rend le chiffre et les réponses AA / AAA. |
| `apercu(texte, fond)` | Rend une image SVG avec le verdict. |
| `luminance(couleur)` | Rend la clarté d'une couleur, de 0 (noir) à 1 (blanc). |
| `hexVersRvb(couleur)` | Transforme `#1E3C78` en `[30, 60, 120]`. |

## Formats de couleur acceptés

- `#fff` (version courte)
- `#1E3C78` (version complète)

Toute autre forme est refusée avec un message d'erreur clair.

## Les seuils utilisés

| Niveau | Texte normal | Grand texte |
|---|---|---|
| AA | 4,5 | 3 |
| AAA | 7 | 4,5 |

## Structure du projet

```
contraste-couleurs/
├── bin/         la commande du terminal
├── src/         le cœur : calcul, verdict, aperçu
├── demo/        la page de démonstration
├── extension/   l'extension VS Code
├── tests/       les tests automatiques
├── package.json
├── README.md
└── LICENSE
```

Le cœur (`src`) calcule sans rien afficher. La commande, l'extension et la démo s'appuient dessus, chacune à sa façon.

## Développement

Lancer les tests :

```
npm test
```

Essayer la démo en local : ouvre `demo/index.html` avec l'extension Live Server de VS Code.

Fabriquer le fichier d'installation de l'extension :

```
npm run build:extension
cd extension
npx @vscode/vsce package
```

Puis, dans VS Code : panneau des extensions, menu à trois points, **Installer à partir d'un VSIX**.

## Licence

MIT