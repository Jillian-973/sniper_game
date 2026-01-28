const menu = document.getElementById("menu");
const game = document.getElementById("game-container");
const startButton = document.getElementById("start");
const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");
const gameArea = document.getElementById("game_canvas");
const end = document.getElementById("end-screen");
const restartButton = document.getElementById("restart");
const exitButton = document.getElementById("exit");
const maxScore = document.getElementById("max-score");
const savedScore = localStorage.getItem("highScore") || 0;
let he3 = document.getElementById("heart3");
let he2 = document.getElementById("heart2");
let he1 = document.getElementById("heart1");

maxScore.textContent = savedScore;
let currentScore = 0;
let timeLeft = 60;
let gameActive = false;
let targetIntervals = [];
let targets = [];
let timerInterval;
let health = 3;


const targetTypes = [
  {
    size: "small",
    speed: 2.5,
    interval: 1500,
    points: 30,
    width: 60,
    height: 60,
    img: "assets/bee/bee_idle.gif",
  },
  {
    size: "medium",
    speed: 2,
    interval: 1200,
    points: 20,
    width: 90,
    height: 90,
    img: "assets/bee/bee_idle.gif",
  },
  {
    size: "large",
    speed: 1.5,
    interval: 900,
    points: 10,
    width: 120,
    height: 120,
    img: "assets/bee/bee_idle.gif",
  },
];

const malusTypes = [
  {
    size: "mediumMalus",
    speed: 2,
    interval: 3000,
    width: 80,
    height: 80,
    img: "assets/bee/malus.webp",
  },
    {
    size: "largeMalus",
    speed: 1.5,
    interval: 1500,
    width: 100,
    height: 100,
    img: "assets/bee/wasp.png",
  },
];

function openMenu() {
  menu.style.display = "flex";
  game.style.display = "none";
  end.style.display = "none";
}

function startGame() {
  menu.style.display = "none";
  game.style.display = "flex";
  end.style.display = "none";

  gameActive = true;
  currentScore = 0;
  timeLeft = 50;

  gameArea.innerHTML = "";
  targets = [];
  targetIntervals = [];

  scoreDisplay.textContent = `${currentScore}`;
  timerDisplay.textContent = `${timeLeft}s`;

  //time
  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `${timeLeft}s`;
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);

  //affichage type cibe
  targetTypes.forEach((type) => {
    createTargetLoop(type);
  });
  //affichage malus
  malusTypes.forEach((type) => {
    createTargetLoop(type);
  });
}

function createTargetLoop(type) {
  if (!gameActive) return;

  const interval = setInterval(() => {
    if (gameActive) {
      createTarget(type);
    }
  }, type.interval);

  targetIntervals.push(interval);
}

function createTarget(type) {
  const target = document.createElement("img");
  target.src = type.img;
  target.className = `target ${type.size}`;

  //taille
  target.style.width = `${type.width}px`;
  target.style.height = `${type.height}px`;
  target.style.position = "absolute";
  target.style.cursor = "crosshair";

  //position aléatoire
  const maxX = gameArea.offsetWidth - type.width;
  const maxY = gameArea.offsetHeight - type.height;
  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  target.style.right = `${randomX}px`;
  target.style.bottom = `${randomY}px`;

  //animation de mouvement
  let posX = randomX;
  let posY = randomY;
  let directionX = Math.random() * type.speed;
  let directionY = Math.random() * type.speed;

  const moveInterval = setInterval(() => {
    if (!gameActive) {
      clearInterval(moveInterval);
      return;
    }

    posX += directionX;
    posY += directionY;

    //rebond sur les bords
    if (posX <= 0 || posX >= maxX) directionX *= -1;
    if (posY <= 0 || posY >= maxY) directionY *= -1;

    target.style.right = `${posX}px`;
    target.style.bottom = `${posY}px`;
  }, 50);

  target.addEventListener("mousedown", () => {
    if (gameActive) {
      if (type.size !== "mediumMalus" && type.size !== "largeMalus") {
      currentScore += type.points;
      scoreDisplay.textContent = `${currentScore}`;
      target.remove();
      clearInterval(moveInterval);}
      else {
      health--;
       updateHealth();}
      target.remove();
      clearInterval(moveInterval);
    
  }
  });

  gameArea.appendChild(target);
  targets.push(target);
  
  //supprimer cibles
  setTimeout(() => {
    if (target.parentNode) {
      target.remove();
      clearInterval(moveInterval);
    }
  }, 1000);
}

function endGame() {
  menu.style.display = "none";
  game.style.display = "none";
  end.style.display = "flex";
  gameActive = false;
  health = 3;

  clearInterval(timerInterval);
  targetIntervals.forEach((interval) => clearInterval(interval));
  targetIntervals = [];

  gameArea.innerHTML = "";
  targets = [];

  //score final
  const finalScore = document.getElementById("final-score");
  if (finalScore) {
    finalScore.textContent = `${currentScore}`;
    if (currentScore > parseInt(maxScore.textContent)) {
    maxScore.textContent = `${currentScore}`;
    localStorage.setItem("highScore", currentScore);
    }
  }
}

function updateHealth() {
  if (health === 3) {
    he3.src = "assets/coeur.png";
    he2.src = "assets/coeur.png";
    he1.src = "assets/coeur.png";
  } 
  if (health === 2) {
    he3.src = "assets/coeur_vide.png";
  } else if (health === 1) {
    he2.src = "assets/coeur_vide.png";
  } else if (health === 0) {
    he1.src = "assets/coeur_vide.png";
    endGame();
}}

function exitGame() {
  window.close();
}

startButton.addEventListener("click", startGame);
restartButton.addEventListener("click", openMenu);
exitButton.addEventListener("click", exitGame);

openMenu();
