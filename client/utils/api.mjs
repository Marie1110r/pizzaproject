/**
 * Récupération des données : ce fichier parle à l'API, il n'affiche rien.
 */

const API_URL = "http://127.0.0.1:8000/api/pizzas/";

/**
 * Récupère toutes les pizzas
 * @returns {Promise<Array>} Tableau de pizzas
 */
export async function fetchPizzas() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
    }

    return response.json();
}

/**
 * Récupère une pizza à partir de son identifiant
 * @param {string} id - Identifiant de la pizza
 * @returns {Promise<Object|null>} La pizza, ou null si elle n'existe pas
 */
export async function fetchPizzaById(id) {
    const response = await fetch(`${API_URL}${id}/`);

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
    }

    return response.json();
}
