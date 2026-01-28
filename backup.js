const menu = document.getElementById("menu");
const game = document.getElementById("game-container");
const startButton = document.getElementById("start");
const timer = document.getElementById("timer");
const score = document.getElementById("score");
const gameArea = document.getElementById("game_canvas");
const end = document.getElementById("end-screen");
const restartButton = document.getElementById("restart");
const exitButton = document.getElementById("exit");
 
let currentScore = 0;
let timeLeft = 60;
let gameActive = false;
let targets = [];
let gameInterval;
let timerInterval;
 
const targetTypes = [
  {
    size: "small",
    speed: 2.5,
    interval: 1500,
    points: 30,
    img: "assets/bee/bee_idle.gif",
  },
  {
    size: "medium",
    speed: 2,
    interval: 1200,
    points: 20,
    img: "assets/bee/bee_idle.gif",
  },
  {
    size: "large",
    speed: 1.5,
    interval: 900,
    points: 10,
    img: "assets/bee/bee_idle.gif",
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
  timeLeft = 2;
 
  score.textContent = `${currentScore}`;
  timer.textContent = `${timeLeft}s`;
 
  timerInterval = setInterval(() => {
    timeLeft--;
    timer.textContent = `${timeLeft}s`;
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
 
  targetTypes.forEach((type) => {
    createTargetLoop(type);
  });
}
 
function endGame() {
        clearInterval(timerInterval);
  menu.style.display = "none";
  game.style.display = "none";
  end.style.display = "flex";
 console.log("Game Over! Your score: " + currentScore);
   gameActive = false;
  
  
}
 
function exitGame() {
  window.close();
}
 

restartButton.addEventListener("click", openMenu);
exitButton.addEventListener("click", exitGame);
startButton.addEventListener("click", startGame); 
//openMenu();
//startGame();
endGame();