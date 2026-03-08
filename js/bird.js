function drawBird() {
  push();

  translate(birdX, birdY + sin(frameCount * 0.035) * 4);
  scale(birdScale);
  rotate(sin(frameCount * 0.025) * 0.04);

  noStroke();

  let flap = sin(frameCount * 0.16);
  let backWingAngle = map(flap, -1, 1, -26, -10);
  let frontWingAngle = map(flap, -1, 1, 10, 24);
  let tailSwing = sin(frameCount * 0.05) * 2.5;

  // 後翅（遠側）
  push();
  translate(10, -2);
  rotate(radians(backWingAngle));

  fill(210, 220, 234);
  triangle(0, 0, -42, -14, -27, 7);

  fill(86, 140, 228);
  triangle(0, 0, -33, -10, -20, 5);
  pop();

  // 尾巴
  fill(88, 141, 226);
  quad(
    -34, -1,
    -110, -6 + tailSwing,
    -113, 4 + tailSwing,
    -36, 5
  );

  fill(245);
  ellipse(-114, -4 + tailSwing, 10, 5);
  ellipse(-115, 3 + tailSwing, 10, 5);

  // 身體
  fill(86, 140, 228);
  ellipse(-2, 0, 74, 16);

  fill(74, 128, 214);
  ellipse(-10, -2, 40, 10);

  // 黑色胸口與頭
  fill(24, 29, 42);
  ellipse(16, 0, 28, 20);
  ellipse(34, -4, 18, 18);

  // 前翅（近側，在身體前）
  push();
  translate(16, -1);
  rotate(radians(frontWingAngle));

  fill(225, 231, 238);
  triangle(0, 0, 46, -14, 28, 8);

  fill(78, 132, 220);
  triangle(0, 0, 35, -10, 21, 6);
  pop();

  // 嘴
  fill(208, 78, 76);
  triangle(41, -4, 53, -7, 53, -1);

  // 眼睛
  fill(255);
  ellipse(35, -6, 4.5, 4.5);

  fill(0);
  ellipse(36, -6, 2, 2);

  pop();
}