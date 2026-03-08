function drawSky() {
  noStroke();

  if (timeOfDay === "night") {
    for (let y = 0; y < 220; y++) {
      let c = lerpColor(color(18, 28, 52), color(45, 65, 110), y / 220);
      stroke(c);
      line(0, y, width, y);
    }
    noStroke();
    drawMoon();
  } else {
    let topColor;
    let bottomColor;

    if (mood === "calm") {
      topColor = color(185, 210, 245);
      bottomColor = color(225, 238, 255);
    } else if (mood === "sad") {
      topColor = color(120, 145, 180);
      bottomColor = color(180, 195, 215);
    } else if (mood === "angry") {
      topColor = color(235, 145, 110);
      bottomColor = color(255, 205, 170);
    } else if (mood === "hope") {
      topColor = color(170, 220, 185);
      bottomColor = color(225, 245, 220);
    }

    for (let y = 0; y < 220; y++) {
      let c = lerpColor(topColor, bottomColor, y / 220);
      stroke(c);
      line(0, y, width, y);
    }
    noStroke();
  }
}

function drawGround() {
  noStroke();

  if (timeOfDay === "night") {
    fill(88, 116, 84);
  } else if (mood === "calm") {
    fill(132, 170, 116);
  } else if (mood === "sad") {
    fill(110, 145, 108);
  } else if (mood === "angry") {
    fill(162, 132, 96);
  } else if (mood === "hope") {
    fill(142, 186, 122);
  }

  rect(0, 300, width, 220);
}

function drawMountains() {
  noStroke();

  if (timeOfDay === "night") {
    fill(70, 90, 115, 90);
  } else {
    fill(120, 150, 140, 80);
  }

  ellipse(140, 330, 320, 120);
  ellipse(380, 320, 420, 140);
  ellipse(680, 335, 360, 110);
}

function drawTrees() {

  let baseY = height - 80;

  let trees = [
    {x:60,  h:140, s:1.0},
    {x:140, h:120, s:0.9},
    {x:230, h:160, s:1.1},
    {x:320, h:110, s:0.8},
    {x:400, h:150, s:1.05},
    {x:480, h:130, s:0.95}
  ];

  for (let t of trees) {

    let trunkH = t.h;
    let scale = t.s;

    // 樹幹
    fill(120,90,60);
    rect(
      t.x,
      baseY - trunkH,
      22 * scale,
      trunkH
    );

    // 樹冠
    fill(92,136,86);

    ellipse(
      t.x + 11 * scale,
      baseY - trunkH - 30,
      70 * scale,
      70 * scale
    );

    ellipse(
      t.x - 15 * scale,
      baseY - trunkH - 10,
      60 * scale,
      60 * scale
    );

    ellipse(
      t.x + 35 * scale,
      baseY - trunkH - 10,
      60 * scale,
      60 * scale
    );
  }
}

function drawTreeLayer(xs, scale, leafColor) {

  for (let i = 0; i < xs.length; i++) {

    let x = xs[i];
    let s = scale;

    // 樹幹
    fill(110,80,55);
    rect(x, 170, 20*s, 100*s, 4);

    // 樹葉
    fill(leafColor);

    ellipse(x+10 + wind*0.3, 150, 70*s, 70*s);
    ellipse(x-8 + wind*0.4, 165, 50*s, 50*s);
    ellipse(x+25 + wind*0.4, 165, 50*s, 50*s);

  }

}


function drawForeground() {
  noStroke();
  fill(108, 136, 98);
  rect(0, 360, width, 160);
}


function drawMoon() {
  fill(245, 240, 210);
  ellipse(420, 65, 42, 42);

  fill(25, 35, 65);
  ellipse(430, 60, 36, 36);
}