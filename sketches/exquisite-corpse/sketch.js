
function setup() {
  const canvas = createCanvas(400, 600);
  canvas.parent("sketch-holder");
  describe("A character with a blue cloud for a head wears a red shirt, green trousers, and black shoes.");
  noLoop();
}

function draw() {
  background(245, 242, 235);

  // Call the functions to draw the whole character
  // The arguments are for x and y positions
  drawHead(200, 115);
  drawUpperBody(200, 220);
  drawLowerBody(200, 285);
}


// Head function
// x and y are parameters that control its coordinate
function drawHead(x, y) {
  noStroke();

  // Cloud shaped head using ellipses
  fill(170, 215, 250);
  ellipse(x, y, 105, 70);
  ellipse(x - 45, y + 10, 65, 55);
  ellipse(x + 45, y + 10, 65, 55);
  ellipse(x - 20, y - 25, 65, 55);
  ellipse(x + 25, y - 20, 70, 60);

  // Blue eyes
  fill(30, 80, 160);
  ellipse(x - 20, y + 5, 12, 24);
  ellipse(x + 20, y + 5, 12, 24);

  // Mouth
  fill(220, 100, 110);
  ellipse(x, y + 25, 10, 5);
}


// Upper body function
// x and y are parameters that control its coordinate
function drawUpperBody(x, y) {
  noStroke();

  // Red shirt
  fill(220, 65, 80);
  rect(x - 50, y - 65, 100, 130);

  // Sleeves
  fill(235, 80, 90);
  ellipse(x - 65, y, 55, 115);
  ellipse(x + 65, y, 55, 115);

  // Black collar
  fill(30);
  triangle(x - 40, y - 65, x, y - 30, x + 40, y - 65
  );

  // Buttons on the shirt
  fill(255, 190, 195);
  circle(x, y - 5, 10);
  circle(x, y + 25, 10);

  // Hands
  fill(255, 210, 200);
  circle(x - 78, y + 45, 25);
  circle(x + 78, y + 45, 25);
}


// Lower body function
// x and y are parameters that control its coordinate
function drawLowerBody(x, y) {
  noStroke();

  // Green legs
  fill(95, 150, 85);
  rect(x - 50, y, 40, 160);
  rect(x + 10, y, 40, 160);

  // Knees
  fill(145, 190, 115);
  ellipse(x - 30, y + 65, 22, 32);
  ellipse(x + 30, y + 65, 22, 32);

  // Black shoes
  fill(30);
  rect(x - 60, y + 150, 55, 35);
  rect(x + 5, y + 150, 55, 35);
}
