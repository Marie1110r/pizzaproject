/**
 * Affichage : ce fichier construit le HTML, il ne parle pas à l'API.
 */

/**
 * Affiche un message (une chaîne vide l'efface)
 * @param {string} text - Texte à afficher
 */
export function showMessage(text) {
    document.getElementById("message").textContent = text;
}

/**
 * Crée la carte Bootstrap d'une pizza
 * @param {Object} pizza - Pizza reçue de l'API
 * @returns {HTMLElement} Colonne contenant la carte
 */
function createPizzaCard(pizza) {
    const column = document.createElement("div");
    column.className = "col-sm-6 col-lg-3";

    const card = document.createElement("div");
    card.className = "card h-100";

    const image = document.createElement("img");
    image.className = "card-img-top";
    image.src = pizza.image_url;
    image.alt = pizza.name;

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h2");
    title.className = "card-title h5";
    title.textContent = pizza.name;

    const link = document.createElement("a");
    link.className = "card-link";
    link.href = `pizza.html?id=${pizza.id}`;
    link.textContent = "View Details →";

    body.append(title, link);
    card.append(image, body);
    column.append(card);

    return column;
}

/**
 * Affiche une carte par pizza
 * @param {Array} pizzas - Tableau de pizzas
 */
export function renderPizzas(pizzas) {
    const list = document.getElementById("pizza-list");
    list.replaceChildren(...pizzas.map(createPizzaCard));
}

/**
 * Affiche le nom, l'image et les ingrédients d'une pizza
 * @param {Object} pizza - Pizza reçue de l'API
 */
export function renderPizzaDetail(pizza) {
    document.getElementById("pizza-name").textContent = pizza.name;

    const image = document.getElementById("pizza-image");
    image.src = pizza.image_url;
    image.alt = pizza.name;

    const items = pizza.ingredients.map((ingredient) => {
        const li = document.createElement("li");
        li.textContent = ingredient;
        return li;
    });
    document.getElementById("pizza-ingredients").replaceChildren(...items);

    document.getElementById("pizza-detail").hidden = false;
}
