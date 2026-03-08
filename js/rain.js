function initRain(){

  for(let i=0;i<80;i++){
    rain.push({
      x:random(width),
      y:random(height),
      speed:random(4,8)
    });
  }

}

function drawRain(){

  stroke(180,200,255);

  for(let drop of rain){

    line(drop.x,drop.y,drop.x,drop.y+10);

    drop.y += drop.speed;

    if(drop.y>height){
      drop.y=0;
      drop.x=random(width);
    }

  }

}