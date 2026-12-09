export function hexVersRvb(hex) {
    const modele = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

    if(!modele.test(hex)){
        throw new Error(`"${hex}" n'est pas une couleur valide. Exemples : #fff ou #1E3C78`);
    }

    let texte = hex.slice(1);

    if(texte.length ===3){
        texte = texte[0] + texte[0] + texte[1] + texte[1] + texte[2] + texte[2];
    }
    
    const rouge = parseInt(texte.slice(0, 2), 16);
    const vert = parseInt(texte.slice(2, 4), 16);
    const bleu = parseInt(texte.slice(4, 6), 16);
    return [rouge, vert, bleu];
}