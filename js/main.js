let rainSound;

function preload() {
  rainSound = loadSound("sounds/rain_forest.mp3");
}

const forestMessages = [
  "今天的風很輕，適合慢慢走。",
  "有一隻鳥停在枝頭，看著你安靜下來。",
  "森林記得每一個慢下來的人。",
  "你不需要很快，樹也不是一下子長大的。",
  "今天適合把心放回身體裡。",
  "有些答案不在遠方，而在你停下來的時候。",
  "今晚的森林很安靜，像在等你呼吸慢下來。",
  "風經過樹梢，也經過你沒有說出口的心事。"
];

let mood = "calm";
let timeOfDay = "day";

let rain = [];
let fireflies = [];
let stars = [];

let birdX = -120;
let birdY = 160;
let birdScale = 1.15;

let wind = 0;
let horizonY = 300;

function setup() {
  const canvas = createCanvas(900, 520);
  canvas.parent("canvas-container");

  initRain();
  initFireflies();
  initStars();
  updateSceneStatus();
}

function draw() {

    if (timeOfDay === "night") {
    background(38, 52, 96);
    } else if (mood === "angry") {
    background(220, 182, 150);
    } else if (mood === "sad") {
    background(200, 205, 214);
    } else if (mood === "hope") {
    background(205, 224, 196);
    } else {
    background(214, 198, 182);
    }   

  wind = sin(frameCount * 0.02) * 4.5;

  drawSky();
    fill(255,255,255,15)
    rect(0, horizonY - 60, width, 80)

  drawMountains();
  drawGroundBack();
  drawTreesBack();
  drawTreesMid();

  updateBirdFlight();
  drawBird();

  if (timeOfDay === "night") {
    drawFireflies();
  }

  if (mood === "sad") {
    drawRain();

    if (rainSound && !rainSound.isPlaying()) {
      rainSound.setVolume(0.32);
      rainSound.loop();
    }
  } else {
    if (rainSound && rainSound.isPlaying()) {
      rainSound.stop();
    }
  }

  drawGroundFront();
  drawTreesFront();
  drawForeground();
}

function updateBirdFlight() {
  birdX += 1.0;
  birdY = 135 + sin(frameCount * 0.018) * 6;

  if (birdX > width + 140) {
    birdX = -140;
  }
}

function setMood(newMood) {
  mood = newMood;
  updateSceneStatus();
}

function toggleDayNight() {
  timeOfDay = timeOfDay === "day" ? "night" : "day";
  updateSceneStatus();
}

function showRandomMessage() {
  const messageBox = document.getElementById("messageBox");
  if (!messageBox) return;

  const randomIndex = floor(random(forestMessages.length));
  messageBox.innerText = forestMessages[randomIndex];
}

function updateSceneStatus() {
  const statusEl = document.getElementById("sceneStatus");
  if (!statusEl) return;

  const timeLabel = timeOfDay === "day" ? "日間森林" : "夜晚森林";

  let moodLabel = "平靜模式";
  if (mood === "sad") moodLabel = "難過模式";
  if (mood === "angry") moodLabel = "焦躁模式";
  if (mood === "hope") moodLabel = "希望模式";

  statusEl.innerText = `${timeLabel}・${moodLabel}`;
}

function initFireflies() {
  fireflies = [];

  for (let i = 0; i < 18; i++) {
    fireflies.push({
      x: random(width * 0.08, width * 0.92),
      y: random(90, 250),
      size: random(3, 5),
      drift: random(0.2, 0.6),
      phase: random(TWO_PI)
    });
  }
}

function drawFireflies() {
  noStroke();

  for (let f of fireflies) {
    let glow = map(sin(frameCount * 0.04 + f.phase), -1, 1, 40, 110);
    let dx = sin(frameCount * 0.01 + f.phase) * f.drift;
    let dy = cos(frameCount * 0.013 + f.phase) * f.drift;

    fill(255, 245, 150, glow * 0.35);
    ellipse(f.x + dx, f.y + dy, f.size * 4, f.size * 4);

    fill(255, 245, 160, glow);
    ellipse(f.x + dx, f.y + dy, f.size, f.size);
  }
}

function initStars() {
  stars = [];

  for (let i = 0; i < 14; i++) {
    stars.push({
      x: random(20, width - 20),
      y: random(30, 210),
      size: random(4, 8),
      alphaOffset: random(TWO_PI)
    });
  }
}

function mousePressed() {
  const d = dist(mouseX, mouseY, birdX, birdY);

  if (d < 42) {
    showRandomMessage();
  }
}

window.addEventListener("load", function () {
  const messageBtn = document.getElementById("messageBtn");
  if (messageBtn) {
    messageBtn.addEventListener("click", showRandomMessage);
  }
});