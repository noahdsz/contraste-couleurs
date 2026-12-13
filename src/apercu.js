import { verdict } from "./verdict.js";

export function apercu(hexTexte, hexFond) {
    const fiche = verdict(hexTexte, hexFond);
    const reponse = fiche.texteNormalAA ? "Lisible" : "Trop faible";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="150" viewBox="0 0 300 150">
          <rect width="300" height="150" fill="${hexFond}" />
        <text x="150" y="70" font-size="32" text-anchor="middle" fill="${hexTexte}">Bonjour</text>
        <text x="150" y="115" font-size="16" text-anchor="middle" fill="${hexTexte}">Contraste ${fiche.ratio} : ${reponse}</text>
    </svg>`
}