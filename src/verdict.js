import { ratioContraste } from "./contraste.js";

export function verdict(hexA, hexB) {
    const ratio = ratioContraste(hexA, hexB);
    return {
        ratio: Math.round(ratio * 100) / 100,
        texteNormalAA: ratio >= 4.5,
        grandTexteAA: ratio >= 3,
        texteNormalAAA: ratio >= 7,
        grandTexteAAA: ratio >= 4.5,
    };
}