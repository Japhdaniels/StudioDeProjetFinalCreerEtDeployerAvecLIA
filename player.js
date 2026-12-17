// ==========================================================
// VibeTunes – logique du lecteur (JS pur)
// ==========================================================

// 1) Données : remplacez par vos propres morceaux.
//    previewUrl = lien direct vers un fichier audio (mp3, m4a…).
//    Ici : exemples libres de droits (SoundHelix) pour tester.
const defaultTracks = [
  {
    title: "Midnight Neon",
    artist: "Luna Waves",
    cover: "https://picsum.photos/seed/vibetunes1/400",
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    title: "Solar Flare",
    artist: "Kojo Beats",
    cover: "https://picsum.photos/seed/vibetunes2/400",
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    title: "Blue Tide",
    artist: "Aya Marine",
    cover: "https://picsum.photos/seed/vibetunes3/400",
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    title: "Velvet Pulse",
    artist: "Nova Kane",
    cover: "https://picsum.photos/seed/vibetunes4/400",
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
  {
    title: "Green Echo",
    artist: "Tidal Roots",
    cover: "https://picsum.photos/seed/vibetunes5/400",
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
  }
];

// Liste courante (remplacée par les résultats de recherche)
let tracks = defaultTracks;

// 2) Références DOM (identifiants déjà présents dans le HTML)
const ui = {
  searchForm:   document.getElementById('search-form'),
  searchInput:  document.getElementById('search-input'),
  topTitle:     document.getElementById('top-tracks-title'),
  coverArt:     document.getElementById('cover-art'),
  trackTitle:   document.getElementById('track-title'),
  trackArtist:  document.getElementById('track-artist'),
  playBtn:      document.getElementById('play-btn'),
  pauseBtn:     document.getElementById('pause-btn'),
  nextBtn:      document.getElementById('next-btn'),
  progressBar:  document.getElementById('progress-bar'),
  progressFill: document.getElementById('progress-fill'),
  timeCurrent:  document.getElementById('time-current'),
  timeTotal:    document.getElementById('time-total'),
  scroller:     document.getElementById('top-tracks-scroller')
};

// Style de l'élément actif (injecté ici pour ne pas toucher au CSS)
const style = document.createElement('style');
style.textContent = `
  .album-card.active .album-cover { outline: 3px solid var(--pink); box-shadow: var(--glow-pink); }
  .ctrl-btn.is-on { box-shadow: var(--glow-blue); border-color: var(--blue); }
`;
document.head.appendChild(style);

// 3) État
const audio = new Audio();
audio.preload = 'metadata';
let currentIndex = 0;

// 4) Utilitaires
function formatTime(seconds) {
  if (!isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function setCover(el, url) {
  el.textContent = '';
  el.style.backgroundImage = `url("${url}")`;
  el.style.backgroundSize = 'cover';
  el.style.backgroundPosition = 'center';
}

// 5) Affichage des "Meilleurs titres" à partir du tableau
function renderTopTracks() {
  ui.scroller.innerHTML = '';
  tracks.forEach((track, i) => {
    const card = document.createElement('article');
    card.id = `album-${i + 1}`;
    card.className = 'album-card';
    card.innerHTML = `
      <div id="album-${i + 1}-cover" class="album-cover"></div>
      <p id="album-${i + 1}-name" class="album-name"></p>
      <p id="album-${i + 1}-artist" class="album-artist"></p>
    `;
    card.querySelector('.album-name').textContent = track.title;
    card.querySelector('.album-artist').textContent = track.artist;
    setCover(card.querySelector('.album-cover'), track.cover);
    card.addEventListener('click', () => loadTrack(i, true));
    ui.scroller.appendChild(card);
  });
}

function highlightActiveCard() {
  document.querySelectorAll('.album-card').forEach((card, i) => {
    card.classList.toggle('active', i === currentIndex);
  });
}

// 6) Chargement d'un morceau
function loadTrack(index, autoplay = false) {
  currentIndex = (index + tracks.length) % tracks.length;
  const track = tracks[currentIndex];

  audio.src = track.previewUrl;
  ui.trackTitle.textContent = track.title;
  ui.trackArtist.textContent = track.artist;
  setCover(ui.coverArt, track.cover);

  ui.progressFill.style.width = '0%';
  ui.timeCurrent.textContent = '0:00';
  ui.timeTotal.textContent = '0:00';
  highlightActiveCard();

  if (autoplay) play();
  else updateButtons();
}

// 7) Contrôles
function play() {
  audio.play().catch(err => console.warn('Lecture impossible :', err));
}
function pause() {
  audio.pause();
}
function next() {
  loadTrack(currentIndex + 1, true);
}

function updateButtons() {
  ui.playBtn.classList.toggle('is-on', !audio.paused);
  ui.pauseBtn.classList.toggle('is-on', audio.paused && audio.currentTime > 0);
}

ui.playBtn.addEventListener('click', play);
ui.pauseBtn.addEventListener('click', pause);
ui.nextBtn.addEventListener('click', next);

// 8) Événements audio
audio.addEventListener('play', updateButtons);
audio.addEventListener('pause', updateButtons);

audio.addEventListener('loadedmetadata', () => {
  ui.timeTotal.textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  ui.progressFill.style.width = pct + '%';
  ui.progressBar.setAttribute('aria-valuenow', Math.round(pct));
  ui.timeCurrent.textContent = formatTime(audio.currentTime);
});

audio.addEventListener('ended', next);

audio.addEventListener('error', () => {
  console.warn('Erreur de chargement audio :', tracks[currentIndex].previewUrl);
});

// 9) Clic sur la barre de progression pour se déplacer dans le morceau
ui.progressBar.addEventListener('click', (e) => {
  if (!audio.duration) return;
  const rect = ui.progressBar.getBoundingClientRect();
  const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
  audio.currentTime = ratio * audio.duration;
});

// 10) Recherche via l'API iTunes Search (extraits de 30 s, sans clé API)
async function searchTracks(query) {
  const url = 'https://itunes.apple.com/search?media=music&entity=song&limit=20&term='
    + encodeURIComponent(query);
  const response = await fetch(url);
  if (!response.ok) throw new Error('HTTP ' + response.status);
  const data = await response.json();

  return data.results
    .filter(r => r.previewUrl)
    .map(r => ({
      title: r.trackName,
      artist: r.artistName,
      cover: (r.artworkUrl100 || '').replace('100x100', '400x400'),
      previewUrl: r.previewUrl
    }));
}

function showTracks(list, heading, autoplay) {
  audio.pause();
  tracks = list;
  ui.topTitle.textContent = heading;
  renderTopTracks();
  loadTrack(0, autoplay);
  ui.scroller.scrollLeft = 0;
}

ui.searchForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const query = ui.searchInput.value.trim();

  // Recherche vide : retour à la liste par défaut
  if (!query) {
    showTracks(defaultTracks, 'Meilleurs titres', false);
    return;
  }

  ui.topTitle.textContent = 'Recherche en cours…';
  try {
    const results = await searchTracks(query);
    if (results.length === 0) {
      ui.topTitle.textContent = `Aucun résultat pour « ${query} »`;
      return;
    }
    // Lancé après un clic/Entrée : l'autoplay est autorisé par le navigateur
    showTracks(results, `Résultats pour « ${query} »`, true);
  } catch (err) {
    console.warn('Erreur de recherche :', err);
    ui.topTitle.textContent = 'Recherche impossible, vérifiez votre connexion';
  }
});

// 11) Démarrage (le navigateur bloque l'autoplay : on charge sans lancer)
renderTopTracks();
loadTrack(0, false);
