# T1 : réponses aux questions

## Questions du TD

**Question 1. Pourquoi transmettre l'identifiant de la pizza dans l'URL plutôt que son nom ?**

L'identifiant correspond à la clé primaire de la pizza. Il est unique et ne change jamais, alors que le nom peut être modifié. Par exemple, si on utilise le nom dans l'URL (`pizza.html?name=Reine`), le lien ne fonctionnera plus si on change le nom de la pizza, alors qu'avec son identifiant (`pizza.html?id=1`), le lien reste toujours le même. C'est aussi plus simple d'utiliser un nombre dans une URL plutôt qu'un nom avec des espaces ou des accents, comme « Végétarienne ».

**Question 2. Quel est le rôle de `response.json()` après l'appel à `fetch()` ?**

`fetch()` renvoie une réponse du serveur dans un objet `Response`. `response.json()` transforme les données reçues en valeurs JavaScript : ici, un tableau de pizzas qu'on peut parcourir. On met `await` parce qu'il faut attendre la fin de cette opération.

**Question 3. Donnez la valeur que renvoie `getPizzaIdFromUrl()` lorsque l'URL est `pizza.html?id=3`.**

Elle renvoie la chaîne de caractères `"3"`, et pas le nombre `3`.

**Question 4. Pourquoi cette fonction renvoie-t-elle une chaîne de caractères plutôt qu'un nombre ?**

Une URL est du texte, donc `get()` renvoie toujours une chaîne de caractères, ou `null` si le paramètre n'existe pas. Ici, ce n'est pas gênant, parce qu'on réutilise directement l'identifiant dans l'URL de l'API.

**Question 5. Pourquoi la page de détail effectue-t-elle une nouvelle requête à l'API au lieu de réutiliser directement les données de la page de liste ?**

`index.html` et `pizza.html` sont deux pages différentes : en changeant de page, on perd les données de la première. La page de détail doit donc redemander la pizza à l'API. Ça permet aussi d'ouvrir directement `pizza.html?id=2` et d'avoir des données à jour.

**Question 6. Pourquoi est-il utile de tester `response.ok` après un appel à `fetch()` ?**

`fetch()` déclenche une erreur seulement si le serveur ne répond pas. Si le serveur répond 404 ou 500, ce n'est pas une erreur pour `fetch()`. On vérifie donc `response.ok`, qui vaut `true` seulement si le code est entre 200 et 299, pour pouvoir afficher un message à l'utilisateur.

**Question 7. Que se passe-t-il si l'identifiant est absent et que le programme construit malgré tout une URL d'API ?**

`params.get("id")` renvoie `null`, et le programme appelle `/api/pizzas/null/`. L'API attend un nombre, donc Django renvoie une erreur 404. C'est pour ça que `pizza.mjs` vérifie l'identifiant avant le `fetch()`.

## Questions de synthèse

**1. Quel est le rôle de Django REST Framework dans cette application ?**

Il sert à construire l'API. Le serializer transforme les pizzas en JSON, et les vues `ListAPIView` et `RetrieveAPIView` répondent aux requêtes.

**2. Quel est le rôle de `fetch()` ?**

`fetch()` envoie une requête HTTP à l'API depuis JavaScript pour récupérer les données. Sans autre précision, c'est une requête GET.

**3. Quelle est la différence entre `index.html` et `pizza.html` ?**

`index.html` affiche toutes les pizzas sous forme de cartes. `pizza.html` affiche une seule pizza, choisie grâce à l'identifiant dans l'URL.

**4. Pourquoi utiliser deux routes d'API distinctes pour la liste et le détail ?**

Parce qu'elles ne renvoient pas la même chose : `/api/pizzas/` renvoie un tableau de pizzas, et `/api/pizzas/1/` renvoie une seule pizza. La page de détail récupère ainsi seulement la pizza dont elle a besoin.

**5. Quel est le rôle des paramètres d'URL dans la navigation entre les pages ?**

Ils transmettent une information d'une page à l'autre. Dans `pizza.html?id=1`, le paramètre `id` indique quelle pizza afficher.

**6. Quelle est la différence entre les données JSON renvoyées par l'API et le HTML affiché dans le navigateur ?**

Le JSON contient seulement les données, sans mise en forme. Le HTML est la page que voit l'utilisateur. C'est JavaScript qui construit le HTML à partir du JSON.

**7. Pourquoi faut-il distinguer la récupération des données de leur affichage ?**

Pour que chaque partie ait un seul rôle. Si l'adresse de l'API change, on modifie seulement `api.mjs`, et si la présentation change, seulement `dom.mjs`. Le code est plus simple à comprendre et à corriger.
