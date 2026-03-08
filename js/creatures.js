let activeCreature = null;

function checkCreatureClick(x, y) {
  if (y < 140) {
    activeCreature = {
      type: "butterfly",
      x: x,
      y: y,
      emoji: "🦋"
    };
    showCreatureMessage("蝴蝶輕輕落下，像森林的一個念頭。");
    return true;
  }

  if (y > 260) {
    activeCreature = {
      type: "frog",
      x: x,
      y: y,
      emoji: "🐸"
    };
    showCreatureMessage("青蛙在濕潤的地面上看著你。");
    return true;
  }

  if (x > 60 && x < 440 && y >= 140 && y <= 260) {
    activeCreature = {
      type: "squirrel",
      x: x,
      y: y,
      emoji: "🐿"
    };
    showCreatureMessage("松鼠從樹邊探出頭，好像記得你的腳步聲。");
    return true;
  }

  return false;
}

function drawCreature() {
  if (!activeCreature) return;

  textSize(28);
  textAlign(CENTER, CENTER);
  text(activeCreature.emoji, activeCreature.x, activeCreature.y);
}

function showCreatureMessage(message) {
  const box = document.getElementById("messageBox");
  if (box) {
    box.innerText = message;
  }
}