# Bestiaire

# Le Bestiaire du Lac Noir

Application Vue 3 pour consulter les créatures d'un vieux registre de cinéma d'épouvante, choisir ses favoris et en invoquer de nouvelles.

Projet réalisé pour l'UE « Framework côté client » (EAFC Charlemagne).

- **Application en ligne** : bestiaire-mocha.vercel.app
- **Dépôt GitHub** : https://github.com/adsshub/Bestiaire

## Fonctionnalités

- **Écran 1, le bestiaire** : les créatures sont affichées sous forme de cartes (nom, type, légende, PV, attaque, défense).
- **Favoris** : un bouton sur chaque carte ajoute ou retire la créature des favoris.
- **Bannir** : supprime une créature du bestiaire, et donc aussi des favoris.
- **Résumé des favoris** : liste des favoris (avec retrait), nombre, total des PV, total des attaques et attaque moyenne (0.0 sans favori).
- **Écran 2, l'invocation** : un formulaire validé crée une nouvelle créature, qui apparaît ensuite dans le bestiaire.
- **Mémoire durable** : les créatures et les favoris survivent à un rechargement de la page.

### Règles du formulaire

- Nom obligatoire, de 2 à 30 caractères.
- Type à choisir parmi Lac, Marais, Spectre, Bête et Savant.
- PV : un nombre entre 1 et 200.
- Attaque et défense : un nombre entre 0 et 50.
- Légende facultative, 80 caractères maximum.
- Les erreurs s'affichent près du champ concerné, et la créature n'est pas créée tant que le formulaire est invalide.

## Technologies

- Vue 3 (Composition API, `<script setup>`)
- Vite
- Pinia (store)
- Vue Router (mode hash, vues chargées à la demande)
- Tailwind CSS 3
- Hébergement : Vercel, relié à la branche `main`

## Lancer le projet

Il faut Node.js 22.18 ou plus récent (ou 24.12+).

```sh
npm install
npm run dev
```

Autres commandes :

```sh
npm run build      # fabrique la version de production dans dist/
npm run preview    # teste la version de production en local
```

## Structure

```
src/
├── main.js                  démarrage : Pinia et routeur
├── main.css                 Tailwind et style du template
├── App.vue                  en-tête, zone de la vue, pied de page
├── routers/index.js         les deux routes
├── stores/bestiary.js       le store
├── views/
│   ├── BestiaryView.vue     écran 1
│   └── InvocationView.vue   écran 2
└── components/
    ├── AppHeader.vue        navigation
    ├── AppFooter.vue        pied de page
    ├── CreaturesList.vue    liste des cartes
    ├── CreatureCard.vue     une carte (favori, bannir)
    ├── FavoritesAside.vue   résumé des favoris
    └── InvocationForm.vue   formulaire et validation
documents/                   énoncé, GPS, template et schéma fournis
```

## Choix techniques

- **Routes** : `/` (bestiaire) et `/invoquer` (formulaire). Le mode hash évite une page blanche au rechargement sur un hébergement statique, car le serveur ne voit jamais la partie après le `#`. Chaque vue est importée à la demande et a donc son propre fichier après la fabrication.
- **Store** : `useBestiaryStore` contient la liste des créatures. L'information « est favori » est portée par chaque créature (`isFavorite`), ce qui fait qu'une créature bannie disparaît aussi des favoris.
- **Valeurs déduites** : le nombre de favoris, les totaux et la moyenne sont des propriétés calculées (`computed`). Elles ne sont jamais stockées, donc elles ne peuvent pas devenir fausses.
- **Mémoire durable, écrite à la main** : un `watch` profond enregistre la liste dans le `localStorage` sous la clé `bestiaire-v1`. Au démarrage, le store relit cette sauvegarde, et repart des six créatures de départ si la mémoire est vide ou illisible. Le `v1` est la version du format : si le format change, on passe à `v2` et les anciennes données ne sont plus lues. J'ai évité le plugin de persistance pour garder le mécanisme visible et facile à expliquer.
- **Composants** : un composant par responsabilité. Seule une prop circule (`creature`, de la liste vers la carte). Les gestes (favori, bannir, ajouter) passent directement par le store.
