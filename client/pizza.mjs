/**
 * Page de détail : lit l'identifiant dans l'URL, récupère la pizza, puis l'affiche.
 */

import { fetchPizzaById } from "./utils/api.mjs";
import { renderPizzaDetail, showMessage } from "./utils/dom.mjs";

/**
 * Lit le paramètre id de l'URL (exemple : pizza.html?id=1)
 * @returns {string|null} L'identifiant, ou null s'il est absent
 */
function getPizzaIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

async function init() {
    const id = getPizzaIdFromUrl();

    if (!id) {
        showMessage("Aucun identifiant de pizza dans l'URL.");
        return;
    }

    // L'identifiant doit contenir uniquement des chiffres
    if (!/^\d+$/.test(id)) {
        showMessage("Identifiant de pizza invalide.");
        return;
    }

    try {
        const pizza = await fetchPizzaById(id);

        if (pizza === null) {
            showMessage("Cette pizza n'existe pas.");
            return;
        }

        renderPizzaDetail(pizza);
        document.title = `${pizza.name} - Détails de la pizza`;
        showMessage("");
    } catch (error) {
        showMessage("Impossible de charger cette pizza.");
        console.error(error);
    }
}

init();
