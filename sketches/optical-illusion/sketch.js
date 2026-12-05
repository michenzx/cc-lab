let art, grid;

async function setup() {
  // Load the two images
  art = await loadImage("sketches/optical-illusion/images/bg.jpg");
  grid = await loadImage("sketches/optical-illusion/images/grid.png");

  // Set up the canvas
  const canvas = createCanvas(600, 600);
  canvas.parent("sketch-holder");
  describe("A black grid rotates over a colorful image. Concentric circles pulse and colored dots grow when pressed.");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    frameRate(6);
  }
  imageMode(CENTER);
}

function draw() {
  background(255);

  // Make the background image fill the canvas
  let s = max(width / art.width, height / art.height);
  image(art, width / 2, height / 2, art.width * s, art.height * s);

  // Rotate the grid based on mouse position
  push();
  translate(width / 2, height / 2);
  let angle = map(mouseX, 0, width, -PI, PI);
  rotate(angle);

  // Make the grid bigger than the canvas
  image(grid, 0, 0, max(width, height) * 1.8, max(width, height) * 1.8);
  pop();

  // Draw black circles
  noFill();
  stroke(0);
  strokeWeight(4);

  // Make the circles grow and shrink
  let grow = 20 - abs(frameCount % 80 - 40) / 2;

  // FOR LOOP: Draw multiple circles
  for (let d = 100; d < 900; d += 100) {
    circle(width / 2, height / 2, d + grow);
  }

  // Draw colorful dots
  noStroke();
  randomSeed(5);

  // NESTED FOR LOOPS: Make rows and columns of dots
  for (let x = 20; x < width; x += 55) {
    for (let y = 20; y < height; y += 55) {

      // Give each dot a random color
      fill(random(255), random(255), random(255));

      // IF / ELSE: Make dots bigger when mouse is pressed
      if (mouseIsPressed) {
        circle(x, y, 15);
      } else {
        circle(x, y, 7);
      }
    }
  }
}

