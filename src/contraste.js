import { hexVersRvb } from "./couleurs.js";
function lineaire(valeur) {
    const c = valeur / 255;
    if (c <= 0.04045) {
        return c / 12.92;
    }
    return Math.pow((c + 0.055) / 1.055, 2.4);
}

export function luminance(hex){
    const [rouge, vert, bleu] = hexVersRvb(hex);
    return 0.2126 * lineaire(rouge)
        + 0.7152 * lineaire(vert)
        + 0.0722 * lineaire(bleu);
}

export function ratioContraste(hexA, hexB) {
    const lumA = luminance(hexA);
    const lumB = luminance(hexB);
    const plusClaire = Math.max(lumA, lumB);
    const plusSombre = Math.min(lumA, lumB);
    return (plusClaire + 0.05) / (plusSombre + 0.05);
}