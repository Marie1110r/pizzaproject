/**
 * Page de liste : récupère les pizzas, puis les affiche.
 */

import { fetchPizzas } from "./utils/api.mjs";
import { renderPizzas, showMessage } from "./utils/dom.mjs";

async function init() {
    try {
        const pizzas = await fetchPizzas();

        if (pizzas.length === 0) {
            showMessage("Aucune pizza pour le moment.");
            return;
        }

        renderPizzas(pizzas);
        showMessage("");
    } catch (error) {
        showMessage("Impossible de charger les pizzas.");
        console.error(error);
    }
}

init();
