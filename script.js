
const playBtn = document.getElementById("play-btn");
const player = document.getElementById("player");

playBtn.addEventListener("click", () => {
  if (player.paused) {
    player.play();
    playBtn.textContent = "⏸ Pause";
  } else {
    player.pause();
    playBtn.textContent = "▶ Play";
  }
});

function openLightbox(img) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  lightbox.style.display = "flex";
  lightboxImg.src = img.src;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}
