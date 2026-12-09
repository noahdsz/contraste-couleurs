#!/usr/bin/env node
import {verdict, hexVersRvb} from "../src/index.js";

const [texte, fond] = process.argv.slice(2);

if (!texte || !fond) {
    console.log("Utilisation : contraste <couleur-texte> <couleur-fond>");
    console.log('Exemple : contraste "#F0F078" "#1E3C78"');
    process.exit(1);
}

try {
    const fiche = verdict(texte, fond);
    const [tr, tv, tb] = hexVersRvb(texte);
    const [fr, fv, fb] = hexVersRvb(fond);

    console.log(`\x1b[38;2;${tr};${tv};${tb}m\x1b[48;2;${fr};${fv};${fb}m  Hiiii  \x1b[0m`);
    console.log("Contraste :", fiche.ratio);
    console.log("Texte normal (AA) :", fiche.texteNormalAA ? "oui" : "non");
    console.log("Grand texte (AA) :", fiche.grandTexte ? "oui" : "non");
} catch (erreur) {
    console.log(erreur.message);
    process.exit(1);
}