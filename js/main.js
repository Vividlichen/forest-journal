
let rainSound;

function preload() {
  rainSound = loadSound("sounds/rain_forest.mp3");
}

let fireflies = [];
let birdTrail = [];

const forestMessages = [
  "今天的風很輕，適合慢慢走。",
  "有一隻鳥停在枝頭，看著你安靜下來。",
  "森林記得每一個慢下來的人。",
  "你不需要很快，樹也不是一下子長大的。",
  "今天適合把心放回身體裡。"
];

let mood = "calm";
let rain = [];

let birdX = 250;
let birdY = 180;
let birdSize = 28;

let wind = 0;
let timeOfDay = "day";

function setup() {
  const canvas = createCanvas(860, 520);
  canvas.parent("canvas-container");

  initRain();

  for (let i = 0; i < 20; i++) {
    fireflies.push({
      x: random(width),
      y: random(200),
      speed: random(0.3, 1)
    });
  }
}

function draw() {
  background(230, 235, 228);

  wind = sin(frameCount * 0.02) * 6;

  drawSky();
  drawMountains();
  drawGround();
  drawTrees();

  birdX += 0.95;
  birdY = 165 + sin(frameCount * 0.018) * 8;

  if (birdX > width + 130) {
    birdX = -130;
  }

  drawBird();

  if (timeOfDay === "night") {
    drawFireflies();
  }

  if (mood === "sad") {
    drawRain();

    if (!rainSound.isPlaying()) {
      rainSound.setVolume(0.35);
      rainSound.loop();
    }
  } else {
    if (rainSound.isPlaying()) {
      rainSound.stop();
    }
  }

  drawForeground();   // ← 加在這裡
}
function drawFireflies() {
  noStroke();

  for (let f of fireflies) {
    fill(255, 245, 140, 70);
    ellipse(f.x, f.y, 10, 10);

    fill(255, 245, 160);
    ellipse(f.x, f.y, 4, 4);

    f.x += random(-0.5, 0.5);
    f.y += random(-0.5, 0.5);
  }
}

function setMood(newMood) {
  mood = newMood;
}

function mousePressed() {
  const d = dist(mouseX, mouseY, birdX, birdY);

  if (d < birdSize / 2) {
    showRandomMessage();
    return;
  }
}

function showRandomMessage() {
  const randomIndex = Math.floor(Math.random() * forestMessages.length);
  document.getElementById("messageBox").innerText = forestMessages[randomIndex];
}

window.addEventListener("load", function () {
  const messageBtn = document.getElementById("messageBtn");
  if (messageBtn) {
    messageBtn.addEventListener("click", function () {
      showRandomMessage();
    });
  }
});

function toggleDayNight() {
  if (timeOfDay === "day") {
    timeOfDay = "night";
  } else {
    timeOfDay = "day";
  }
}

function drawBirdTrail() {
  noStroke();

  for (let i = 0; i < birdTrail.length; i++) {
    let p = birdTrail[i];
    let alpha = map(i, 0, birdTrail.length, 20, 120);

    fill(120, 170, 255, alpha);
    ellipse(p.x, p.y, 14, 8);
  }
}