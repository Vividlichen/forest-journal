function drawSky() {
  noStroke();

  if (timeOfDay === "night") {
    for (let y = 0; y < horizonY; y++) {
      let c = lerpColor(
        color(24, 36, 78),
        color(70, 88, 138),
        y / horizonY
      );
      stroke(c);
      line(0, y, width, y);
    }

    noStroke();
    drawStars();
    drawMoon();
  } else {
    let topColor;
    let bottomColor;

    if (mood === "calm") {
      topColor = color(190, 210, 242);
      bottomColor = color(230, 238, 250);
    } else if (mood === "sad") {
      topColor = color(160, 176, 198);
      bottomColor = color(214, 220, 228);
    } else if (mood === "angry") {
      topColor = color(224, 170, 136);
      bottomColor = color(236, 210, 190);
    } else if (mood === "hope") {
      topColor = color(180, 214, 184);
      bottomColor = color(226, 240, 218);
    }

    for (let y = 0; y < horizonY; y++) {
      let c = lerpColor(topColor, bottomColor, y / horizonY);
      stroke(c);
      line(0, y, width, y);
    }

    noStroke();

    // very soft air haze near horizon
    fill(255, 255, 255, 18);
    rect(0, horizonY - 70, width, 90);
  }
}

function drawStars() {
  noStroke();

  for (let s of stars) {
    let alpha = map(
      sin(frameCount * 0.03 + s.alphaOffset),
      -1,
      1,
      80,
      170
    );

    fill(250, 243, 176, alpha * 0.28);
    ellipse(s.x, s.y, s.size * 2.4, s.size * 2.4);

    fill(250, 244, 188, alpha);
    ellipse(s.x, s.y, s.size, s.size);
  }
}

function drawMoon() {
  fill(246, 240, 206);
  ellipse(610, 108, 52, 52);

  fill(58, 74, 122);
  ellipse(626, 100, 44, 44);
}

function drawMountains() {
  noStroke();

  if (timeOfDay === "night") {
    fill(126, 136, 146, 60);
  } else {
    fill(140, 150, 150, 30);
  }

  ellipse(250, 348, 360, 96);
  ellipse(470, 332, 420, 120);
  ellipse(735, 350, 340, 88);
}

function drawGroundBack() {
  noStroke();

  if (timeOfDay === "night") {
    fill(160, 146, 118);
  } else if (mood === "angry") {
    fill(182, 156, 118);
  } else {
    fill(176, 154, 118);
  }

  beginShape();
  vertex(0, 352);

  for (let x = 0; x <= width; x += 20) {
    let y = 352 + sin(x * 0.012) * 4;
    vertex(x, y);
  }

  vertex(width, height);
  vertex(0, height);
  endShape(CLOSE);
}

function drawGroundFront() {
  noStroke();

  if (timeOfDay === "night") {
    fill(144, 158, 121);
  } else if (mood === "calm") {
    fill(138, 153, 118);
  } else if (mood === "sad") {
    fill(132, 145, 120);
  } else if (mood === "angry") {
    fill(146, 137, 104);
  } else if (mood === "hope") {
    fill(140, 158, 114);
  }

  beginShape();
  vertex(0, 405);

  for (let x = 0; x <= width; x += 20) {
    let y = 405 + cos(x * 0.01) * 3;
    vertex(x, y);
  }

  vertex(width, height);
  vertex(0, height);
  endShape(CLOSE);
}

function drawForeground() {
  noStroke();

  if (timeOfDay === "night") {
    fill(124, 145, 108);
  } else if (mood === "angry") {
    fill(128, 138, 94);
  } else {
    fill(126, 146, 108);
  }

  beginShape();
  vertex(0, 442);

  for (let x = 0; x <= width; x += 20) {
    let y = 442 + sin(x * 0.014) * 2.5;
    vertex(x, y);
  }

  vertex(width, height);
  vertex(0, height);
  endShape(CLOSE);
}

function drawTreesBack() {
  let trees = [
    { x: 70, trunkH: 70, crown: 0.72 },
    { x: 118, trunkH: 52, crown: 0.56 },
    { x: 168, trunkH: 82, crown: 0.8 },
    { x: 240, trunkH: 60, crown: 0.62 },
    { x: 318, trunkH: 88, crown: 0.86 },
    { x: 410, trunkH: 56, crown: 0.58 },
    { x: 488, trunkH: 78, crown: 0.74 },
    { x: 560, trunkH: 64, crown: 0.64 }
  ];

  for (let t of trees) {
    drawTree(t.x, 430, t.trunkH, t.crown, "back");
  }
}

function drawTreesMid() {
  let trees = [
    { x: 86, trunkH: 104, crown: 0.94 },
    { x: 172, trunkH: 78, crown: 0.78 },
    { x: 256, trunkH: 132, crown: 1.08 },
    { x: 350, trunkH: 64, crown: 0.68 },
    { x: 432, trunkH: 118, crown: 0.96 },
    { x: 530, trunkH: 86, crown: 0.84 },
    { x: 642, trunkH: 128, crown: 1.02 }
  ];

  for (let t of trees) {
    drawTree(t.x, 438, t.trunkH, t.crown, "mid");
  }
}

function drawTreesFront() {
  let trees = [
    { x: 110, trunkH: 158, crown: 1.16 },
    { x: 330, trunkH: 172, crown: 1.24 },
    { x: 560, trunkH: 164, crown: 1.18 },
    { x: 735, trunkH: 150, crown: 1.1 }
  ];

  for (let t of trees) {
    drawTree(t.x, 458, t.trunkH, t.crown, "front");
  }
}

function drawTree(x, groundY, trunkH, crownScale, depth) {
  let trunkW = 22 * crownScale;

  noStroke();

  // trunk
  if (depth === "back") {
    fill(132, 106, 77, 150);
  } else if (depth === "mid") {
    fill(126, 98, 68, 205);
  } else {
    fill(120, 91, 60);
  }

  rect(x, groundY - trunkH, trunkW, trunkH, 6);

  // leaf tones by depth
  let leafColor;

  if (timeOfDay === "night") {
    if (depth === "back") leafColor = color(126, 150, 118, 72);
    else if (depth === "mid") leafColor = color(122, 147, 112, 122);
    else leafColor = color(126, 149, 105);
  } else {
    if (depth === "back") leafColor = color(132, 160, 124, 80);
    else if (depth === "mid") leafColor = color(128, 156, 116, 132);
    else leafColor = color(130, 157, 106);
  }

  fill(leafColor);

  let cx = x + trunkW * 0.5;
  let cy = groundY - trunkH - 26 * crownScale;
  let sway =
    depth === "front"
      ? wind * 0.9
      : depth === "mid"
      ? wind * 0.55
      : wind * 0.25;

 ellipse(cx + sway, cy, 70 * crownScale, 68 * crownScale);
 ellipse(cx - 26 * crownScale + sway, cy + 18 * crownScale, 56 * crownScale, 54 * crownScale);
}