# Projet Pizzas

Ce projet permet de récupérer des pizzas depuis une API Django REST Framework et de les afficher sur une page web avec JavaScript.

Les données sont envoyées au format JSON et récupérées avec `fetch()`.

## Installation

À faire une seule fois :

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py loaddata pizzas
```

## Lancer le projet

**1. Démarrer l'API**

Dans le terminal, lancer :

```powershell
python manage.py runserver
```

L'API est ensuite accessible à cette adresse :

http://127.0.0.1:8000/api/pizzas/

2. Ouvrir le client

Faire un clic droit sur `client/index.html`, puis choisir **Open with Live Server**.

Le client sera accessible sur le port 5500.

Il faut laisser les deux serveurs ouverts pour que le site puisse récupérer les données de l'API.

## Routes disponibles

`GET /api/pizzas/` | Récupère toutes les pizzas.
`GET /api/pizzas/1/` | Récupère la pizza numéro 1. Renvoie une erreur 404 si elle n'existe pas.
