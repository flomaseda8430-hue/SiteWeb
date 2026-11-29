const gameScreen = document.getElementById("gameScreen");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const highEl = document.getElementById("high");
const gameOverEl = document.getElementById("gameOver");
const finalEl = document.getElementById("final");
const restartBtn = document.getElementById("restart");

canvas.width = 500;
canvas.height = 500;

const size = 25;
let snake = [{x: 10, y: 10}];
let food = {x: 15, y: 15};
let dx = 0, dy = 0;
let score = 0;
let high = localStorage.getItem("snakeHigh") || 0;
let gameLoop;

highEl.textContent = high;

function init() {
    snake = [{x: 10, y: 10}];
    dx = 1; dy = 0;
    score = 0;
    scoreEl.textContent = score;
    generateFood();
    gameOverEl.classList.add("hidden");
    if (gameLoop) clearInterval(gameLoop);
    gameLoop = setInterval(update, 150);
}

function update() {
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    
    if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20 || 
        snake.some(s => s.x === head.x && s.y === head.y)) {
        endGame();
        return;
    }
    
    snake.unshift(head);
    
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreEl.textContent = score;
        if (score > high) {
            high = score;
            highEl.textContent = high;
            localStorage.setItem("snakeHigh", high);
        }
        generateFood();
    } else {
        snake.pop();
    }
    
    draw();
}

function draw() {
    ctx.fillStyle = "rgba(12, 40, 59, 0.8)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    const birdEmojis = ["🐦", "🐤", "🐦‍⬛"];
    
    snake.forEach((s, i) => {
        ctx.font = "20px Arial";
        if (i === snake.length - 1 && snake.length > 1) {
            ctx.fillText("🪶", s.x * size + 2, s.y * size + 20);
        } else {
            const emojiIndex = i % birdEmojis.length;
            ctx.fillText(birdEmojis[emojiIndex], s.x * size + 2, s.y * size + 20);
        }
    });
    
    ctx.font = "20px Arial";
    ctx.fillText("🐛", food.x * size + 2, food.y * size + 20);
}

function generateFood() {
    food = {
        x: Math.floor(Math.random() * 20),
        y: Math.floor(Math.random() * 20)
    };
    if (snake.some(s => s.x === food.x && s.y === food.y)) generateFood();
}

function endGame() {
    clearInterval(gameLoop);
    finalEl.textContent = score;
    gameOverEl.classList.remove("hidden");
}

document.addEventListener("keydown", (e) => {
    if (gameScreen.classList.contains("hidden")) return;
    
    if (e.key === "ArrowUp" && dy !== 1) { dx = 0; dy = -1; }
    if (e.key === "ArrowDown" && dy !== -1) { dx = 0; dy = 1; }
    if (e.key === "ArrowLeft" && dx !== 1) { dx = -1; dy = 0; }
    if (e.key === "ArrowRight" && dx !== -1) { dx = 1; dy = 0; }
});

restartBtn.addEventListener("click", init);

init();