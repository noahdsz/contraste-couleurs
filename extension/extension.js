const vscode = require("vscode");
const {apercu} = require("../src/index.js");

let panneau = null;

/*async function chargerCoeur(){
    const chemin = path.join(__dirname, "..", "src", "index.js");
    return await import(pathToFileURL(chemin).href);
}*/

function trouverCouleurs(texte){
    return texte.match(/#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g) || [];
}

function mettreAJour(editeur) {
    if(!panneau || !editeur){
        return;
    }

    const selection = editeur.document.getText(editeur.selection);
    const couleurs = trouverCouleurs(selection);

    if(couleurs.length < 2){
        return;
    }

    const [couleurTexte, couleurFond] = couleurs;

    panneau.webview.html = `<!DOCTYPE html>
        <html>
        <body>
            ${apercu(couleurTexte, couleurFond)}
        </html>`;
}

function activate(context) {
    const commande = vscode.commands.registerCommand("apercuContraste.ouvrir", async () =>{
        const editeur = vscode.window.activateTextEditor || vscode.window.visibleTextEditors[0];
        if (!editeur) {
            vscode.window.showWarningMessage("Ouvre d'abord un fichier de code.");
            return;
        }

        const selection = editeur.document.getText(editeur.selection);

        if (trouverCouleurs(selection).length < 2) {
            vscode.window.showWarningMessage(
                "Selectionne un texte qui contient deux couleurs, par exemple: color: #F0F078; background: #1E3C78;"
            );
            return;
        }

        if (!panneau) {
            panneau = vscode.window.createWebviewPanel(
            "apercuContraste",
            "Aperçu du contraste",
            {viewColumn: vscode.ViewColumn.Beside, preserveFocus: true },
            {}
        );
        panneau.onDidDispose(() => {
            panneau = null;
        });
    }

    mettreAJour(editeur);
    });

    const ecoute = vscode.window.onDidChangeTextEditorSelection((evenement) => {
        mettreAJour(evenement.textEditor);
    });
    
    context.subscriptions.push(commande, ecoute);
}

function deactivate(){}

module.exports = {activate, deactivate};