const konamiCode = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let konamiCodePosition = 0;

document.addEventListener("keydown", function (event) {
    const key = event.key;
    const requiredKey = konamiCode[konamiCodePosition];

    if (key === requiredKey) {
        konamiCodePosition++;

        if (konamiCodePosition === konamiCode.length) {
            window.location.href = "/snake.html";
        }
    } else {
        konamiCodePosition = 0;
    }
});