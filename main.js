const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20;

let snake = [{ x: 9 * box, y: 9 * box }];
let direction = "RIGHT";

let food = spawnFood();
let score = 0;

document.addEventListener("keydown", changeDirection);

function changeDirection(e) {
  if (e.key === "ArrowLeft") setDirection("LEFT");
  else if (e.key === "ArrowUp") setDirection("UP");
  else if (e.key === "ArrowRight") setDirection("RIGHT");
  else if (e.key === "ArrowDown") setDirection("DOWN");
}

// 👉 НОВАЯ ФУНКЦИЯ (для кнопок)
function setDirection(dir) {
  if (dir === "LEFT" && direction !== "RIGHT") direction = "LEFT";
  else if (dir === "UP" && direction !== "DOWN") direction = "UP";
  else if (dir === "RIGHT" && direction !== "LEFT") direction = "RIGHT";
  else if (dir === "DOWN" && direction !== "UP") direction = "DOWN";
}

function spawnFood() {
  return {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
  };
}

function collision(head, arr) {
  return arr.some(part => head.x === part.x && head.y === part.y);
}

function draw() {
  ctx.fillStyle = "#222";
  ctx.fillRect(0, 0, 400, 400);

  snake.forEach((part, i) => {
    ctx.fillStyle = i === 0 ? "lime" : "green";
    ctx.fillRect(part.x, part.y, box, box);
  });

  ctx.fillStyle = "red";
  ctx.fillRect(food.x - 10, food.y - 10, box, box);

  let headX = snake[0].x;
  let headY = snake[0].y;

  if (direction === "LEFT") headX -= box;
  if (direction === "RIGHT") headX += box;
  if (direction === "UP") headY -= box;
  if (direction === "DOWN") headY += box;

  let newHead = { x: headX, y: headY };

  if (headX === (food.x - 20) && headY === (food.y - 20)) {
    score++;
    food = spawnFood();
    food = spawnFood();
    food = spawnFood();
  } else {
    snake.pop();
  }

  if (
    headX < -20 || headY < -20 ||
    headX >= 420 || headY >= 420 ||
    collision(newHead, snake)
  ) {
    clearInterval(game);
    alert("Закрой ебало Игра окончена! Счёт: " + score);
  }

  snake.unshift(newHead);
}

let game = setInterval(draw, 120);