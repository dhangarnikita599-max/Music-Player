

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const title = document.getElementById("song-title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");
const playlist = document.getElementById("playlist");
const autoplay = document.getElementById("autoplay");

const songs = [
    {
        title: "Peaceful Music",
        artist: "My Music",
        src: "music/song1.mp3"
    },
    {
        title: "Relaxing Music",
        artist: "My Music",
        src: "music/song2.mp3"
    },
    {
        title: "Beautiful Music",
        artist: "My Music",
        src: "music/song3.mp3"
    }
];
let songIndex = 0;

function showPlaylist() {
    playlist.innerHTML = "";

    songs.forEach((song, index) => {
        const item = document.createElement("div");

        item.className = "song";

        if (index === songIndex) {
            item.classList.add("active");
        }

        item.innerHTML = `
            <span>${song.title}</span>
            <small>${song.artist}</small>
        `;

        item.addEventListener("click", () => {
            loadSong(index);
            playSong();
        });

        playlist.appendChild(item);
    });
}

function loadSong(index) {
    songIndex = index;

    audio.pause();
    audio.src = songs[songIndex].src;
    audio.load();

    title.textContent = songs[songIndex].title;
    artist.textContent = songs[songIndex].artist;

    progress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    playBtn.textContent = "▶";

    showPlaylist();
}

function playSong() {
    audio.play()
        .then(() => {
            playBtn.textContent = "❚❚";
        })
        .catch((error) => {
            console.log("Music Error:", error);
            playBtn.textContent = "▶";
            alert("Music could not play. Check your internet connection or audio link.");
        });
}

function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶";
}

playBtn.addEventListener("click", () => {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
});

function nextSong() {
    loadSong((songIndex + 1) % songs.length);
    playSong();
}

function prevSong() {
    loadSong((songIndex - 1 + songs.length) % songs.length);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

function formatTime(time) {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return minutes + ":" + String(seconds).padStart(2, "0");
}

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
        progress.value = (audio.currentTime / audio.duration) * 100;
    }

    currentTime.textContent = formatTime(audio.currentTime);
});

progress.addEventListener("input", () => {
    if (Number.isFinite(audio.duration)) {
        audio.currentTime = (progress.value / 100) * audio.duration;
    }
});

volume.addEventListener("input", () => {
    audio.volume = Number(volume.value);
});

audio.volume = Number(volume.value);

audio.addEventListener("ended", () => {
    if (autoplay.checked) {
        nextSong();
    } else {
        playBtn.textContent = "▶";
        progress.value = 0;
    }
});

audio.addEventListener("error", () => {
    console.log("Audio loading failed:", audio.error);
});

loadSong(0);
