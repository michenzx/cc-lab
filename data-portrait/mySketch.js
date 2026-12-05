let activityColors = [
  [244, 134, 145],  
  [140, 145, 243],   
  [122, 201, 183],  
  [242, 191, 131],  
  [204, 156, 224]  
];

let weeklyHours = [
  [4.0, 7.5, 2.0, 1.2, 0.8],
  [6.0, 6.5, 1.5, 1.7, 0.6],
  [2.5, 8.3, 3.2, 0.8, 1.1],
  [5.0, 7.1, 2.1, 1.9, 0.7],
  [3.3, 7.8, 3.7, 1.4, 1.2],
  [1.8, 9.1, 5.3, 2.4, 0.9],
  [2.9, 8.1, 4.4, 1.6, 1.5]
];

function setup() {
  const canvas = createCanvas(600, 600);
  canvas.parent("sketch-holder");
  describe("Translucent colored shapes fan out like stained glass, representing time spent on five activities over seven days.");
  frameRate(30);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    noLoop();
  }
}

function draw() {
  background("#201B2D"); // Six-digit hex RGB notation from p5js
  // How fast the figure moves
  let t = frameCount * 0.03;
	
  // Figure's center
  let center_x = width / 2;
  let center_y = height / 2 - 30;
	
  // Evenly rotate each activity in 7 pieces in a circle, used in rotate() later
  let daySpacing = TWO_PI / 7; 

  // Glass pieces
  for (let day = 0; day < 7; day++) {
    for (let a = 0; a < 5; a++) {

      let hrs = weeklyHours[day][a];

      // Glass size depends on hours
      let outerExtend = 98 + hrs * 16; // furthest reach from center
		let innerExtend = 30 + a * 9 + day * 2; // where the glass begind frm center
      let glassWidth = 15 + hrs * 5; // base width dependent on hours
      
      // Glass movement
      let drift = sin(t + day + a) * 0.06; //glass rotate back and forth
      let wobble = sin(t + a) * 7; //glass shape variance additional to glassWidth

      push();

      // Distribute glass pieces around the center
      translate(center_x, center_y);
      rotate(day * daySpacing + (a - 2) * 0.15 - HALF_PI + drift);

      // Transparent glass colors for each activity looping through
      let c = activityColors[a];

      fill(c[0], c[1], c[2], 49);
      stroke(c[0], c[1], c[2], 184);
      strokeWeight(1.15);

      // Draw glass shape
      beginShape();

      vertex(innerExtend, -10);
      vertex(outerExtend, -glassWidth / 2);
      vertex(outerExtend * 0.93, glassWidth + wobble);
      vertex(innerExtend + 27, 20);

      endShape(CLOSE);

      // Inner lines for decoration
      stroke(c[0], c[1], c[2], 102);
      strokeWeight(0.8);

      let mid = (innerExtend + outerExtend) / 2;

      line(innerExtend, -10, mid, 0);
      line(mid, 0, outerExtend * 0.93, glassWidth + wobble);

      pop();
    }
  }

  // Bottom text
  let shortNames = ["Working", "Sleeping", "Chilling", "Skyping with bf", "Cooking"];

  textSize(10);
  textAlign(CENTER, CENTER); // make them in center horizontally
  noStroke();

  for (let a = 0; a < 5; a++) {
    let x = 90 + a * 105;

    fill(
      activityColors[a][0],
      activityColors[a][1],
      activityColors[a][2]
    );

    rect(x - 6, 530, 12, 5);

    fill("#C6C0D4");
    text(shortNames[a], x, 552);
  }
}
