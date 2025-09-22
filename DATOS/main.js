onload = () =>{
        document.body.classList.remove("container");
};
// // Reproducir al primer click si fue bloqueado
// window.addEventListener("click", () => {
//   if (audio.paused) audio.play();
// });
const audio = document.getElementById('mi-audio');
audio.volume = 0.8;

let musicStarted = false;

// Un solo evento de clic que alterna play/pause
document.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    musicStarted = true;
  } else {
    audio.pause();
  }
});
