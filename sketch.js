let cheese;
let mouseMover;

function setup() {
  createCanvas(640, 640);
  cheese = new Mover(420, 230, "cheese", 2);
  mouseMover = new Mover(200, 120, "mouse", 1);

  mouseMover.velocity = createVector(0.2, 0.1);
}

function draw() {
  background(0);

  fill(255);
  noStroke();
  for (let i = 0; i < 45; i++) {
    circle((i * 137) % width, (i * 83) % height, 3);
  }

  fill(220);
  ellipse(width / 2, height, 520, 520);


  let gravity = createVector(0, 0.015);
  cheese.applyForce(gravity);

  let mouseGravity = createVector(0, 0.005);
  mouseMover.applyForce(mouseGravity);


  if (mouseIsPressed) {
    let wind = createVector(0.1, 0);
    mouseMover.applyForce(wind);
  }
  
  cheese.update();
  cheese.checkEdges();
  cheese.show();

  mouseMover.update();
  mouseMover.checkEdges();
  mouseMover.show();
}