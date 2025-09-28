const board = document.getElementById("game-board");
const scoreDisplay = document.getElementById("score");
const gridSize = 20;
let snake = [{ x: 10, y: 10 }];
let direction = { x: 0, y: 0 };
let food = { x: 5, y: 5 };
let score = 0;
let gameInterval;

function drawBoard() {
  board.innerHTML = "";
  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      const cell = document.createElement("div");
      if (snake.some(segment => segment.x === x && segment.y === y)) {
        cell.classList.add("snake");
      } else if (food.x === x && food.y === y) {
        cell.classList.add("food");
      }
      board.appendChild(cell);
    }
  }
}

function moveSnake() {
  const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };

  // Check for wall collision
  if (
    head.x < 0 || head.x >= gridSize ||
    head.y < 0 || head.y >= gridSize ||
    snake.some(segment => segment.x === head.x && segment.y === head.y)
  ) {
    alert("Game Over! Your score: " + score);
    clearInterval(gameInterval);
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 10;
    scoreDisplay.textContent = "Score: " + score;
    placeFood();
  } else {
    snake.pop();
  }

  drawBoard();
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * gridSize),
      y: Math.floor(Math.random() * gridSize),
    };
  } while (snake.some(segment => segment.x === food.x && segment.y === food.y));
}

function changeDirection(e) {
  switch (e.key) {
    case "ArrowUp":
      if (direction.y !== 1) direction = { x: 0, y: -1 };
      break;
    case "ArrowDown":
      if (direction.y !== -1) direction = { x: 0, y: 1 };
      break;
    case "ArrowLeft":
      if (direction.x !== 1) direction = { x: -1, y: 0 };
      break;
    case "ArrowRight":
      if (direction.x !== -1) direction = { x: 1, y: 0 };
      break;
  }
}

document.addEventListener("keydown", changeDirection);

function startGame() {
  gameInterval = setInterval(moveSnake, 150);
  drawBoard();
}

startGame();
