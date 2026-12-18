# 🎵 VibeTunes

Interface de lecteur de musique en **HTML, CSS et JavaScript purs** (sans framework). Thème sombre, dégradés doux, angles arrondis, boutons à lueur bleue et rose, design responsive adapté aux mobiles.

## Fonctionnalités

- Lecteur avec pochette, titre, artiste et barre de progression cliquable
- Boutons **Lecture**, **Pause** et **Suivant** (retour au premier morceau après le dernier)
- Section horizontale « Meilleurs titres » générée à partir d'un tableau de morceaux
- Clic sur un album pour le lancer, album en cours mis en évidence
- Enchaînement automatique à la fin d'un morceau
- **Recherche** via l'API iTunes Search (extraits de 30 secondes, sans clé API)
- Recherche vide : retour à la liste par défaut

## Structure du projet

```
vibetunes/
├── index.html   # Structure de la page
├── style.css    # Design (thème sombre, responsive)
└── player.js    # Données, lecteur audio et recherche
```

## Lancer le projet

1. Placez les trois fichiers dans le même dossier.
2. Ouvrez `index.html` dans votre navigateur.

Si la recherche ne fonctionne pas en ouvrant le fichier directement (`file://`), lancez un petit serveur local depuis le dossier :

```bash
python -m http.server
```

Puis ouvrez <http://localhost:8000>.

> Le navigateur bloque la lecture automatique tant que vous n'avez pas cliqué sur la page : le premier morceau est donc chargé sans démarrer.

## Personnalisation

### Modifier les morceaux par défaut

Dans `player.js`, éditez le tableau `defaultTracks` :

```js
{
  title: "Titre",
  artist: "Artiste",
  cover: "https://exemple.com/pochette.jpg",
  previewUrl: "https://exemple.com/extrait.mp3"
}
```

Les pochettes (picsum.photos) et l'audio (SoundHelix) fournis servent uniquement de démonstration.

### Changer les couleurs

Les couleurs et les lueurs sont définies dans les variables CSS en haut de `style.css` (`--blue`, `--pink`, `--bg`, `--surface`, etc.).

## Identifiants des éléments

Chaque élément de l'interface possède un `id` unique pour y associer facilement de nouvelles fonctionnalités :

| Zone | Identifiants |
|---|---|
| En-tête | `app-header`, `app-title`, `search-form`, `search-input`, `search-button` |
| Lecteur | `player`, `cover-art`, `track-info`, `track-title`, `track-artist` |
| Progression | `progress-section`, `time-current`, `progress-bar`, `progress-fill`, `time-total` |
| Contrôles | `controls`, `play-btn`, `pause-btn`, `next-btn` |
| Meilleurs titres | `top-tracks`, `top-tracks-title`, `top-tracks-scroller`, `album-N`, `album-N-cover`, `album-N-name`, `album-N-artist` |

(`N` correspond au numéro de l'album, à partir de 1.)

## Idées d'évolution

- Bouton « Précédent »
- Réglage du volume
- Favoris sauvegardés dans le navigateur (`localStorage`)
- Lecture aléatoire et répétition

## Crédits

- Recherche et extraits audio : [iTunes Search API](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/)
- Morceaux de démonstration : [SoundHelix](https://www.soundhelix.com/)
- Images de démonstration : [Picsum Photos](https://picsum.photos/)
