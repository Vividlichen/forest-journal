function drawBird() {
  push();

  // 側飛軌跡
  translate(birdX, birdY + sin(frameCount * 0.035) * 4);
  rotate(sin(frameCount * 0.025) * 0.04);

  noStroke();

  let flap = sin(frameCount * 0.14);
  let backWingAngle = map(flap, -1, 1, -26, -10);
  let frontWingAngle = map(flap, -1, 1, 10, 24);
  let tailSwing = sin(frameCount * 0.05) * 2.5;

  // =========================
  // 後翅（遠側）
  // =========================
  push();
  translate(10, -2);   // 從胸口起翼
  rotate(radians(backWingAngle));

  fill(215, 222, 235);
  triangle(0, 0, -42, -14, -28, 6);

  fill(82, 138, 225);
  triangle(0, 0, -34, -10, -20, 5);
  pop();

  // =========================
  // 尾巴（更細、更長）
  // =========================
  fill(78, 132, 222);
  quad(
    -34, -1,
    -112, -6 + tailSwing,
    -114, 4 + tailSwing,
    -36, 5
  );

  // 尾端白色
  fill(245);
  ellipse(-116, -4 + tailSwing, 10, 5);
  ellipse(-117, 3 + tailSwing, 10, 5);

  // =========================
  // 身體主體（細長）
  // =========================
  fill(84, 138, 225);
  ellipse(-2, 0, 74, 16);

  // 背部藍色層次
  fill(70, 126, 214);
  ellipse(-8, -2, 42, 10);

  // =========================
  // 黑色胸口與頭
  // =========================
  fill(22, 28, 40);
  ellipse(18, 0, 28, 20);   // 胸口
  ellipse(34, -4, 18, 18);  // 頭

  // =========================
  // 前翅（近側，在身體前）
  // =========================
  push();
  translate(16, -1);   // 比後翅更前
  rotate(radians(frontWingAngle));

  fill(225, 230, 238);
  triangle(0, 0, 44, -14, 28, 8);

  fill(75, 132, 220);
  triangle(0, 0, 34, -10, 21, 6);
  pop();

  // =========================
  // 嘴
  // =========================
  fill(205, 76, 76);
  triangle(41, -4, 53, -7, 53, -1);

  // =========================
  // 眼睛
  // =========================
  fill(255);
  ellipse(35, -6, 4.5, 4.5);

  fill(0);
  ellipse(36, -6, 2, 2);

  pop();
}