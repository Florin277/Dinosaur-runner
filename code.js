const gameBoard= document.getElementById("playArea"); 
const contex = gameBoard.getContext("2d");
const UP_ARROW = 38;
const MIN_HEIGHT_CLOUDS = 60;
const MAX_HEIGHT_CLOUDS = 250;
const MIN = gameBoard.height - 100;
const MAX = gameBoard.height;
const WIDTH_DINO = 35;
const HEIGHT_DINO = 75;
const MAX_WIDTH_OBSTACLE = 51;
const MIN_WIDTH_OBSTACLE = 11;
const MAX_HEIGHT_OBSTACLE = 50;
const MIN_HEIGHT_OBSTACLE = 40;
const objectsClouds = [];
const obstacle = [];
const START_Y_DINO = gameBoard.height - 170;
let startTime = Date.now();
let xDinoPos = 150;
let yDinoPos = START_Y_DINO;
let finishCloud = 700;
let startCloud = 500;
let yCloud;
let xObstacle = gameBoard.width;
let yObstacle = gameBoard.height - 95;
let speedJumped = 0;
let x1Cloud = 600;
let y1Cloud = 90;
let speedClouds = 1;
let speedObstacle = 7;
let updateGameBoard = 0;
let speedDino= 100;
let speedJumpedDino = 13;
let maxJump = 122;
let miliseconds;
let heightScore = 0;
moveDino();
jumpedDino();

function startGame() {
  let time = Date.now();
  updateGameBoard = setInterval( () => {
    contex.clearRect(0, 0, gameBoard.width, gameBoard.height);
    miliseconds = Math.floor((Date.now() - time) / 100);
    if (objectsClouds.length === 0 || objectsClouds[objectsClouds.length - 1].xStart < gameBoard.width / 2 ) {
      if (objectsClouds.length) {
        finishCloud = 1100;
        startCloud = 900;
        x1Cloud = 1000;
      }
      pushCloud();
    }
    if (obstacle.length == 0 || obstacle[obstacle.length - 1].x < gameBoard.width / 2) {
      pushObstacle();
    }
    moveDino();
    jumpedDino();
    moveClouds();
    moveObstacle();
    contex.font = "30px Arial";
    contex.strokeText(miliseconds.toString().padStart(5, "0"), 705, 150);
  },30);
}

function pushCloud() {
  objectsClouds.push( {
    y :  Math.random() * (MAX_HEIGHT_CLOUDS - MIN_HEIGHT_CLOUDS) + MIN_HEIGHT_CLOUDS,
    xFinish: finishCloud,
    xStart : startCloud,
    x1 : x1Cloud,
  })
}

function pushObstacle() {
  obstacle.push( {
    y : yObstacle,
    x : xObstacle,
    height : Math.random() * (MAX_HEIGHT_OBSTACLE - MIN_HEIGHT_OBSTACLE) + MIN_HEIGHT_OBSTACLE,
    width : Math.random() * (MAX_WIDTH_OBSTACLE - MIN_WIDTH_OBSTACLE) + MIN_WIDTH_OBSTACLE,
  })
}

function moveClouds() {
  for (let i = 0; i < objectsClouds.length; ++i) {
    objectsClouds[i].xFinish -= speedClouds;
    objectsClouds[i].xStart -= speedClouds;
    objectsClouds[i].x1 -= speedClouds;
    contex.beginPath();
    contex.moveTo(objectsClouds[i].xFinish, objectsClouds[i].y);
    contex.lineTo(objectsClouds[i].xStart, objectsClouds[i].y);
    contex.bezierCurveTo(objectsClouds[i].xStart, objectsClouds[i].y, objectsClouds[i].x1 - speedClouds, objectsClouds[i].y - y1Cloud, objectsClouds[i].xFinish, objectsClouds[i].y);
    contex.stroke(); 
  }
}

function moveObstacle() {
  for (let i = 0; i < obstacle.length; ++i) {
    obstacle[i].x -= speedObstacle;
    contex.beginPath();
    obstacle[i].xObstacle -= speedObstacle;
    contex.moveTo(obstacle[i].x, obstacle[i].y);
    contex.lineTo(obstacle[i].x, obstacle[i].y - obstacle[i].height);
    contex.lineTo(obstacle[i].x + obstacle[i].width, obstacle[i].y - obstacle[i].height);
    contex.lineTo(obstacle[i].x + obstacle[i].width, obstacle[i].y);
    contex.lineTo(obstacle[i].x, obstacle[i].y);
    contex.stroke();
    checkColision(obstacle[i].x, obstacle[i].y, obstacle[i].width, obstacle[i].height);
  }
}

function checkColision(xObstacle, yObstacle, withObstacle, heightObstacle) {
  if (xObstacle < xDinoPos && xObstacle > (xDinoPos - WIDTH_DINO) && yObstacle < (yDinoPos + HEIGHT_DINO + 1) ||
      xDinoPos - WIDTH_DINO  > xObstacle && xDinoPos - WIDTH_DINO < xObstacle + withObstacle &&
      yObstacle - heightObstacle + 3 < yDinoPos + HEIGHT_DINO - 4) {
    contex.font = "30px Arial";
    contex.strokeText('Game Over', 300, 150);
    clearInterval(updateGameBoard);
    updateGameBoard = 0;
    finalHeightScore();
  }
}

function finalHeightScore() {
  if (miliseconds > heightScore) {
    heightScore = miliseconds;
  }
  contex.font = "30px Arial";
  contex.strokeText("HI  " + heightScore.toString().padStart(7, "0"), 500, 150);
}

function moveDino() {
  contex.beginPath();
  contex.moveTo(gameBoard.width, MIN);
  contex.lineTo(0, MIN);
  contex.strokeStyle = "black";
  contex.lineWidth = 2;
  contex.stroke();
  for (let i = 0; i < speedDino; ++i) {
    let x = Math.random() * contex.canvas.width;
    let y = Math.random() * (MAX - MIN) + MIN + 10;
    contex.fillRect(x, y, 5, 1);
  }
}

function jumpedDino() {
  contex.beginPath();
  contex.moveTo(xDinoPos, yDinoPos);
  contex.lineTo(xDinoPos - WIDTH_DINO, yDinoPos);
  contex.lineTo(xDinoPos - WIDTH_DINO, yDinoPos + HEIGHT_DINO);
  contex.lineTo(xDinoPos, yDinoPos + HEIGHT_DINO);
  contex.lineTo(xDinoPos, yDinoPos);
  contex.stroke();
  yDinoPos -= speedJumped;
  if (yDinoPos === maxJump) {
    speedJumped *= -1; 
  } else if (yDinoPos === START_Y_DINO) {
    speedJumped = 0;
  }
}

function pressJumpedDinoAndStartGame(pressButton) {
  if(updateGameBoard === 0) {
    startGame();
  }
  if (pressButton.keyCode === UP_ARROW && !speedJumped) {
    speedJumped = speedJumpedDino;
  }
}

document.onkeydown = pressJumpedDinoAndStartGame;

