const animation = document.getElementById("animation");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const container = document.querySelector(".btn");
const text = document.querySelector(".text");
const loveMessage = document.getElementById("loveMessage");

animation.addEventListener("click", () => {
  text.classList.add("show");
  document.body.classList.add("blur");
  animation.classList.add("shrink");
});

let scale = 1;

noBtn.addEventListener("click", () => {
  scale += 0.2;
  yesBtn.style.transform = `scale(${scale})`;
});

yesBtn.addEventListener("click", () => {
  text.style.display = "none";

  loveMessage.classList.add("show");
});
