const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let score = 0;
let gameOver = false;

// Player
const player = {
  x: 180,
  y: 550,
  width: 40,
  height: 20,
  speed: 5
};

// Bullet
let bullets = [];

// Enemies
let enemies = [];
let enemySpeed = 2;

// Controls
let keys = {};

document.addEventListener("keydown", e => {
  keys[e.code] = true;
});

document.addEventListener("keyup", e => {
  keys[e.code] = false;
});

// Create enemy
function spawnEnemy() {
  const x = Math.random() * (canvas.width - 30);
  enemies.push({ x, y: 0, size: 30 });
}

// Shoot
function shoot() {
  bullets.push({
    x: player.x + player.width / 2 - 2,
    y: player.y,
    speed: 6
  });
}

// Update game
function update() {
  if (gameOver) return;

  // Player movement
  if (keys["ArrowLeft"] && player.x > 0) {
    player.x -= player.speed;
  }
  if (keys["ArrowRight"] && player.x < canvas.width - player.width) {
    player.x += player.speed;
  }
  if (keys["Space"]) {
    shoot();
    keys["Space"] = false;
  }

  // Bullets
  bullets.forEach(b => b.y -= b.speed);
  bullets = bullets.filter(b => b.y > 0);

  // Enemies
  enemies.forEach(e => e.y += enemySpeed);

  // Collision
  enemies.forEach((e, ei) => {
    bullets.forEach((b, bi) => {
      if (
        b.x < e.x + e.size &&
        b.x + 4 > e.x &&
        b.y < e.y + e.size &&
        b.y + 10 > e.y
      ) {
        enemies.splice(ei, 1);
        bullets.splice(bi, 1);
        score++;
        document.getElementById("score").textContent = score;
      }
    });

    // Game over
    if (e.y + e.size >= canvas.height) {
      gameOver = true;
      alert("Game Over! Your score: " + score);
      location.reload();
    }
  });
}

// Draw
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Player
  ctx.fillStyle = "cyan";
  ctx.fillRect(player.x, player.y, player.width, player.height);

  // Bullets
  ctx.fillStyle = "yellow";
  bullets.forEach(b => ctx.fillRect(b.x, b.y, 4, 10));

  // Enemies
  ctx.fillStyle = "red";
  enemies.forEach(e => ctx.fillRect(e.x, e.y, e.size, e.size));
}

// Game loop
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

// Spawn enemies every second
setInterval(spawnEnemy, 1000);

gameLoop();