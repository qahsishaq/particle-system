// //position of a single particle
// let pos;
// //velocity of particle (a vector)
// let vel;
// //acceleration of particle(a vector)
let ps = [];

function setup() {
  createCanvas(900, 900)
  colorMode(HSB, 255);
  // ps = new System(width / 2, height / 2);
  //   //creating a position vector
  //   pos = createVector(width / 2, height / 2);
  //  // vel = createVector(random(-1,1), random(-1, 1)) This code can be written as
  //  vel = createVector(0, 0);
  //  acc = p5.Vector.random2D();
  //  //slowing down the acceleration vector
  //  acc.mult(0.06)
}

function draw() {
  background(0);
  if (abs(pmouseX - mouseX) > 0 || abs(pmouseY - mouseY) > 0) {
    ps.push(new System(mouseX, mouseY));
  }
  for (let i = ps.length - 1; i > 0; i--) {
    ps[i].update();
    ps[i].display();
    if (ps[i].done) {
      ps.splice(i, 1);
    }
  }
  // particles.push(new Particle(width / 2, height / 2));
  // length is going to increase as we add more particle objects over time
  // vel.add(acc);
  // pos.add(vel)
  // ellipse(pos.x, pos.y, 10, 10);
}
function mouseClicked() {
  // ps.push(new System(mouseX, mouseY));
}
