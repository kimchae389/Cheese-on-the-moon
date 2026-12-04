class Mover {
  constructor(x, y, type, mass = 1) {
    this.mass = mass;
    this.type = type;
    this.position = createVector(x, y);
    this.velocity = createVector(0, 0);
    this.acceleration = createVector(0, 0);
  }

  applyForce(force) {
    let f = p5.Vector.div(force, this.mass);
    this.acceleration.add(f);
  }

  update() {
    this.velocity.add(this.acceleration);

    if (this.type === "mouse"){
      this.velocity.limit(4);
    }

    this.position.add(this.velocity);
    this.acceleration.mult(0);
  }

  show() {
    textAlign(CENTER, CENTER);
    
    if (this.type === "cheese") {
      textSize(48);
      text("🧀", this.position.x, this.position.y);
    }

    if (this.type === "mouse") {
      textSize(38);
      text("🐭", this.position.x, this.position.y);
    }
  }

  checkEdges() {
    if (this.position.x > width -20){
      this.position.x = width -20;
      this.velocity.x *= -1;
    } else if (this.position.x < 20){
      this.position.x = 20;
      this.velocity.x *= -1;
    }

     if (this.position.y < 20) {
        this.position.y = 20;
        this.velocity.y *= -1;
    }

    if (this.type === "mouse" && this.position.y > height - 284) {
    this.position.y = height - 284;
    this.velocity.y *= -1;
  }

    if (this.type === "cheese" && this.position.y > height - 284) {
      this.position.y = height - 284;
      this.velocity.y = -1;
    }
  }
  }