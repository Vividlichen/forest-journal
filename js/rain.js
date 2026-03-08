function initRain() {
  rain = [];

  for (let i = 0; i < 95; i++) {
    rain.push({
      x: random(width),
      y: random(-height, height),
      len: random(10, 20),
      speed: random(4, 8),
      drift: random(-0.8, 0.8)
    });
  }
}

function drawRain() {
  stroke(196, 214, 255, 170);
  strokeWeight(1.3);

  for (let drop of rain) {
    line(
      drop.x,
      drop.y,
      drop.x + drop.drift,
      drop.y + drop.len
    );

    drop.y += drop.speed;
    drop.x += drop.drift * 0.2;

    if (drop.y > height) {
      drop.y = random(-120, -20);
      drop.x = random(width);
    }
  }

  strokeWeight(1);
}