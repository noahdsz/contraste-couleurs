import {test} from "node:test";
import assert from "node:assert/strict";
import {hexVersRvb, ratioContraste, verdict} from "../src/index.js";

function presque(a,b){
    return Math.abs(a-b) < 0.01;
}

test("lit une couleur de six caractères", () => {
    assert.deepEqual(hexVersRvb("#1E3C78"), [30, 60, 120]);
});

test("lit la version courte", () => {
    assert.deepEqual(hexVersRvb("#fff"), [255, 255, 255]);
});

test("refuse une couleur invalide", () => {
    assert.throws(() => hexVersRvb("#12"), /n'est pas une couleur valide/);
    assert.throws(() => hexVersRvb("1E3C78"));
});

test("noir sur blanc donne 21", () => {
    assert.ok(presque(ratioContraste("#000000", "#ffffff"), 21));
});

test("l'ordre des couleurs ne change rien", () => {
    const ab = ratioContraste("#1E3C78", "#F0F078");
    const ba = ratioContraste("#F0F078", "#1E3C78");
    assert.ok(presque(ab, ba));
});

test("gris moyen sur blanc : limite", () => {
    const fiche = verdict("#777777", "#ffffff");
    assert.equal(fiche.ratio, 4.48);
    assert.equal(fiche.texteNormalAA, false);
    assert.equal(fiche.grandTexteAA, true);
});

test("gris clair sur blanc : trop faible", () => {
    const fiche = verdict("#AAAAAA", "#ffffff");
    assert.equal(fiche.ratio, 2.32);
    assert.equal(fiche.grandTexteAA, false);
});