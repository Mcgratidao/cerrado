const btnTema = document.getElementById("btn-tema");
const imgLobo = document.getElementById("img-lobo");
let modoNoite = false;

btnTema.addEventListener("click", () => {
  modoNoite = !modoNoite;

  if (modoNoite) {
    imgLobo.src = "img/loboN.png";
    btnTema.textContent = "🌙";
  } else {
    imgLobo.src = "img/lobo.png";
    btnTema.textContent = "☀️";
  }
});
