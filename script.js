// Pop Playlist
const popPlaylist = [
  {
    id: 1,
    artist: "Dua Lipa",
    title: "Levitating",
    youtube: "https://www.youtube.com/watch?v=TUVcZfQe-Kw",
  },
  {
    id: 2,
    artist: "Ed Sheeran",
    title: "Shape of You",
    youtube: "https://www.youtube.com/watch?v=JGwWNGJdvx8",
  },
  {
    id: 3,
    artist: "Ariana Grande",
    title: "No Tears Left To Cry",
    youtube: "https://www.youtube.com/watch?v=ffxKSjUwKdU",
  },
  {
    id: 4,
    artist: "Justin Bieber",
    title: "Peaches",
    youtube: "https://www.youtube.com/watch?v=tQ0yjYUFKAE",
  },
  {
    id: 5,
    artist: "Harry Styles",
    title: "As It Was",
    youtube: "https://www.youtube.com/watch?v=H5v3kku4y6Q",
  },
  {
    id: 6,
    artist: "Katy Perry",
    title: "Roar",
    youtube: "https://www.youtube.com/watch?v=CevxZvSJLk8",
  },
  {
    id: 7,
    artist: "Shawn Mendes",
    title: "There's Nothing Holdin' Me Back",
    youtube: "https://www.youtube.com/watch?v=dT2owtxkU8k",
  },
];

// Tropical Playlist
const tropicalPlaylist = [
  {
    id: 1,
    artist: "The Beach Boys",
    title: "Kokomo",
    youtube: "https://www.https://www.youtube.com/watch?v=fJWmbLS2_ec",
  },
  {
    id: 2,
    artist: "Sam Feldt",
    title: "Show Me Love",
    youtube: "https://www.youtube.com/watch?v=3AtDnEC4zak",
  },
  {
    id: 3,
    artist: "Lost Frequencies",
    title: "Are You With Me",
    youtube: "https://www.youtube.com/watch?v=VjHMDlAPMUw",
  },
  {
    id: 4,
    artist: "Kygo. Conrad Sewell",
    title: "Firestone",
    youtube: "https://www.youtube.com/watch?v=9Sc-ir2UwGU",
  },
  {
    id: 5,
    artist: "Robin Schulz",
    title: "Sugar",
    youtube: "https://www.youtube.com/watch?v=bvC_0foemLY",
  },
  {
    id: 6,
    artist: "Felix Jaehn",
    title: "Ain’t Nobody (Loves Me Better)",
    youtube: "https://www.youtube.com/watch?v=5j1RCys4R0g",
  },
  {
    id: 7,
    artist: "Mike Perry. Shy Martin",
    title: "The Ocean",
    youtube: "https://www.youtube.com/watch?v=5JxgDJvqGmM",
  },
];

// Chill Playlist
const chillPlaylist = [
  {
    id: 1,
    artist: "Kina",
    title: "Get you the moon",
    youtube: "https://www.youtube.com/watch?v=eRnIks59Pjw",
  },
  {
    id: 2,
    artist: "Lewis Capaldi",
    title: "Bruises",
    youtube: "https://www.youtube.com/watch?v=84znrPmOePc",
  },
  {
    id: 3,
    artist: "ZAYN",
    title: "Dusk Till Dawn",
    youtube: "https://www.youtube.com/watch?v=tt2k8PGm-TI",
  },
  {
    id: 4,
    artist: "X Ambassadors",
    title: "Unsteady",
    youtube: "https://www.youtube.com/watch?v=V0lw3qylVfY",
  },
  {
    id: 5,
    artist: "AURORA",
    title: "Runaway",
    youtube: "https://www.youtube.com/watch?v=d_HlPboLRL8",
  },
  {
    id: 6,
    artist: "Billie Eilish",
    title: "lovely",
    youtube: "https://www.youtube.com/watch?v=V1Pl8CzNzCw",
  },
  {
    id: 7,
    artist: "The Chainsmokers",
    title: "Don't Let Me Down",
    youtube: "https://www.youtube.com/watch?v=Io0fBr1XBUA",
  },
];

// --- Об'єкт плейлистів --- //
const playlists = {
  pop: popPlaylist,
  tropical: tropicalPlaylist,
  chill: chillPlaylist,
};

// --- DOM елементи --- //
const playlistContainer = document.getElementById("playlistContainer");
const videoPlaceholder = document.querySelector(".video-placeholder");
const videoInfo = document.querySelector(".video-info");

// --- Функція завантаження відео --- //
function loadVideo(track) {
  const videoId = new URL(track.youtube).searchParams.get("v");
  if (!videoId) return;

  videoPlaceholder.innerHTML = `
    <div class="video-responsive">
      <iframe
        src="https://www.youtube.com/embed/${videoId}?autoplay=1"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </div>
  `;

  videoInfo.innerHTML = `
    <h3 class="song-title">${track.title}</h3>
    <p class="song-artist">${track.artist}</p>
  `;
}

// --- Рендер плейлиста --- //
function renderPlaylist(genre) {
  playlistContainer.innerHTML = "";

  playlists[genre].forEach((track, index) => {
    const li = document.createElement("li");
    li.classList.add("song-item");
    li.innerHTML = `
      <p class="song-title">${track.title}</p>
      <p class="song-artist">${track.artist}</p>
    `;

    li.addEventListener("click", () => loadVideo(track));
    playlistContainer.appendChild(li);

    // автозапуск першої пісні
    if (index === 0) {
      loadVideo(track);
    }
  });
}

// --- Навігація по жанрах --- //
document.querySelectorAll(".genre-nav a").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    document
      .querySelectorAll(".genre-nav a")
      .forEach((el) => el.classList.remove("active"));
    btn.classList.add("active");

    const genre = btn.querySelector("span").textContent.trim().toLowerCase();
    renderPlaylist(genre);
  });
});

// --- Стартова загрузка Pop --- //
renderPlaylist("pop");
document.querySelectorAll(".genre-nav a").forEach((btn) => {
  if (btn.querySelector("span").textContent.trim() === "Pop") {
    btn.classList.add("active");
  }
});
li.innerHTML = `
  <p class="song-title"><a href="${track.youtube}" target="_blank">${track.title}</a></p>
  <p class="song-artist">${track.artist}</p>
`;
