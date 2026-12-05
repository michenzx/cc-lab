//global variables 
let bgR = 255;
let bgG = 243;
let bgB = 128;

function setup() {
  const canvas = createCanvas(400, 400);
  canvas.parent("sketch-holder");
  describe("A dark face changes shape and expression as the pointer moves, and its background changes color when pressed.");
}

function draw() {
  background(bgR, bgG, bgB);

  // Both mouseX and mouseY change the overall size
  let sizeX = map(mouseX, 0, width, 1.2, 4.2);
  let sizeY = map(mouseY, 0, height, 0.8, 2.6);

  // Both mouseX and mouseY change the proportions
  let squishX = map(mouseX, 0, width, 0.85, 1.15);
  let squishY = map(mouseY, 0, height, 0.75, 1.25);

  // Mouse position controls where the pupils look
  let pupilMoveX = map(mouseX, 0, width, -3, 3);
  let pupilMoveY = map(mouseY, 0, height, -3, 3);

  push();

  // Transform everything around the center of the face
  translate(200, 200);
  scale(sizeX * sizeY * squishX * squishY, sizeX * sizeY * (2 - squishX) * (2 - squishY));
  // sizeX * sizeY changes the overall size
  // squishX * squishY changes the width
  // As the width grows, (2 - squishX) * (2 - squishY) reduces the height
  translate(-200, -200);

  // FACE
  fill(0, 150);
  noStroke();

  beginShape();
  vertex(200, 170);  // top
  vertex(225, 178);  
  vertex(235, 202);  
  vertex(220, 230);  
  vertex(192, 235);  
  vertex(168, 218);  
  vertex(170, 185);  
  endShape(CLOSE);

  // EYE WHITES
  fill(255);
  ellipse(188, 195, 12, 12);
  ellipse(212, 195, 12, 12);

  // PUPILS
  fill(0);
  ellipse(188 + pupilMoveX, 195 + pupilMoveY, 5, 5);
  ellipse(212 + pupilMoveX, 195 + pupilMoveY, 5, 5);

  // MOUTH
  fill(255);
  // Change the mouth depending on which half of the canvas the mouse is in
  if (mouseX < width / 2) { 
    ellipse(200, 216, 10, 12);
  } 
  else {
    ellipse(200, 216, 20, 3);
  }
	
  pop();
}

//press on background to change colors 
function mousePressed() {
  bgR = random(0, 255);
  bgG = random(0, 255);
  bgB = random(0, 255);
}
