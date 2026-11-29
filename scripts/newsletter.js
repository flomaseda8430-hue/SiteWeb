const bird = document.getElementById("bird");
const input = document.getElementById("email-input");
let previousValue = "";

/* --- effets visuels --- */

function birdEat() {
  bird.classList.add("bird-eat");
  setTimeout(() => bird.classList.remove("bird-eat"), 150);
}

function birdFlap() {
  bird.classList.add("bird-flap");
  setTimeout(() => bird.classList.remove("bird-flap"), 200);
}

function birdBounce() {
  bird.classList.add("bird-bounce");
  setTimeout(() => bird.classList.remove("bird-bounce"), 200);
}

/* --- Effets de texte --- */

function stealLastLetter() {
  let v = input.value;
  input.value = v.slice(0, -1);
  birdEat();
}

function stealEverything() {
  input.value = "";
  birdEat();
}

function revertOldValue() {
  input.value = previousValue;
  birdFlap();
}

function insertRandomChar() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const pos = Math.floor(Math.random() * input.value.length);
  const rand = chars[Math.floor(Math.random() * chars.length)];
  input.value =
    input.value.slice(0, pos) + rand + input.value.slice(pos);
  birdBounce();
}

function insertBirdSound() {
  const sounds = ["cui", "piou", "cuicui", "piou"];
  const sound = sounds[Math.floor(Math.random() * sounds.length)];
  input.value += sound;
  birdBounce();
}

/* --- aucun effet = on sauvegarde l'état actuel --- */
function noEffect() {
  previousValue = input.value;
}

input.addEventListener("input", () => {
  const effects = [
    stealLastLetter,
    stealEverything,
    revertOldValue,
    insertRandomChar,
    insertBirdSound,
    noEffect,
    noEffect,
    noEffect,
  ];

  const effect = effects[Math.floor(Math.random() * effects.length)];
  effect();
});