const BLOCK_SIZE = 25;
const TOTAL_ROWS = 17;
const TOTAL_COLS = 17;

const game = {
  board: null,
  context: null,
  snake: {
    x: BLOCK_SIZE * 5,
    y: BLOCK_SIZE * 5,
    body: [],
    direction: { x: 0, y: 0 },
  },
  food: { x: 0, y: 0 },
  gameOver: false,
};

function initializeGame() {
  game.board = document.getElementById("board");
  game.board.height = TOTAL_ROWS * BLOCK_SIZE;
  game.board.width = TOTAL_COLS * BLOCK_SIZE;
  game.context = game.board.getContext("2d");

  placeFood();
  document.addEventListener("keyup", changeDirection);
  setInterval(update, 1000 / 10);
}

function update() {
  if (game.gameOver) {
    return;
  }

  drawBackground();
  drawFood();
  handleFoodCollision();

  updateSnakeBody();
  updateSnakePosition();
  drawSnake();

  checkBoundaries();
  checkSelfCollision();
}

function drawBackground() {
    game.context.fillStyle = "black";
    game.context.fillRect(0, 0, game.board.width, game.board.height);
  }

  function drawFood() {
    game.context.fillStyle = "yellow";
    game.context.fillRect(game.food.x, game.food.y, BLOCK_SIZE, BLOCK_SIZE);
  }

function handleFoodCollision() {
  if (game.snake.x === game.food.x && game.snake.y === game.food.y) {
    game.snake.body.push([game.food.x, game.food.y]);
    placeFood();
  }
}

function updateSnakeBody() {
  for (let i = game.snake.body.length - 1; i > 0; i--) {
    game.snake.body[i] = game.snake.body[i - 1];
  }

  if (game.snake.body.length) {
    game.snake.body[0] = [game.snake.x, game.snake.y];
  }
}

function updateSnakePosition() {
  game.snake.x += game.snake.direction.x * BLOCK_SIZE;
  game.snake.y += game.snake.direction.y * BLOCK_SIZE;
}

function drawSnake() {
    game.context.fillStyle = "white";
    game.context.fillRect(game.snake.x, game.snake.y, BLOCK_SIZE, BLOCK_SIZE);
  
    for (let i = 0; i < game.snake.body.length; i++) {
      game.context.fillRect(
        game.snake.body[i][0],
        game.snake.body[i][1],
        BLOCK_SIZE,
        BLOCK_SIZE
      );
    }
  }

function checkBoundaries() {
  if (
    game.snake.x < 0 ||
    game.snake.x >= TOTAL_COLS * BLOCK_SIZE ||
    game.snake.y < 0 ||
    game.snake.y >= TOTAL_ROWS * BLOCK_SIZE
  ) {
    endGame();
  }
}

function checkSelfCollision() {
  for (let i = 0; i < game.snake.body.length; i++) {
    if (game.snake.x === game.snake.body[i][0] && game.snake.y === game.snake.body[i][1]) {
      endGame();
    }
  }
}

function changeDirection(e) {
  if (e.code === "ArrowUp"&& game.snake.direction.y !== 1) {
    game.snake.direction = { x: 0, y: -1 };
  } else if (e.code === "ArrowDown" && game.snake.direction.y !== -1) {
    game.snake.direction = { x: 0, y: 1 };
  } else if (e.code === "ArrowLeft"  && game.snake.direction.x !== 1) {
    game.snake.direction = { x: -1, y: 0 };
  } else if (e.code === "ArrowRight" && game.snake.direction.x !== -1) {
    game.snake.direction = { x: 1, y: 0 };
  }
}

function placeFood() {
  do {
    game.food.x = Math.floor(Math.random() * TOTAL_COLS) * BLOCK_SIZE;
    game.food.y = Math.floor(Math.random() * TOTAL_ROWS) * BLOCK_SIZE;
  } while (isFoodOnSnake());
}

function isFoodOnSnake() {
  return (
    game.snake.body.some((part) => part[0] === game.food.x && part[1] === game.food.y) ||
    (game.snake.x === game.food.x && game.snake.y === game.food.y)
  );
}

function endGame() {
  game.gameOver = true;
  alert("Game Over");
}

window.onload = initializeGame;

