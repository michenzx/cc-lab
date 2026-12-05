function setup() {
  const canvas = createCanvas(600, 600);
  canvas.parent("sketch-holder");
  describe("A blue drop falls toward a bowl. Blue dots count the hour, the ripple shows the minute, and the height of the drop shows the second.");
  frameRate(1);
}

function draw() {
  let h = hour();
  let m = minute();
  let s = second();
  // the time shown will always be the time shown on my laptop
	
  // Background differentiates AM and PM
  if (h < 12) {
    background(210, 235, 250); //AM
  } else {
    background(25, 40, 65); //PM
  }

  // Dots filing represent hours
  let blueDots = h % 12;

  if (blueDots === 0) {
    blueDots = 12;
  }

  noStroke();

  //drawing
  for (let i = 0; i < 12; i++) {
    if (i < blueDots) {
      fill(50, 145, 220);
    } else {
      fill(170, 195, 210);
    }

    circle(135 + i * 30, 85, 14);
  }

  // Bowl.
  stroke(70, 85, 95);
  strokeWeight(2);
  fill(255, 245, 225); //color of the bowl

  arc(300, 420, 360, 180, 0, PI, CHORD); //bottom of the bowl
  ellipse(300, 420, 360, 60); //top of the bowl

  // Water in the bowl.
  noStroke();
  fill(90, 180, 235);
  ellipse(300, 420, 340, 45); //blue water 

  // The white water ripple grows each minute.
  // It reaches the edge at minute 59 and resets at minute 0.
  let rippleWidth = map(m, 0, 59, 0, 340);
  let rippleHeight = map(m, 0, 59, 0, 45);

  noFill();
  stroke(255);
  strokeWeight(2);
  ellipse(300, 420, rippleWidth, rippleHeight);

  // The drop reaches the water at second 59.
  let dropY = map(s, 0, 59, 170, 397.5);

  noStroke();
  fill(45, 145, 225);

  triangle(280, dropY, 300, dropY - 40, 320, dropY); // top of the drop

  ellipse(300, dropY, 40, 45); //bottom of the drop

  // Highlight on the drop.
  fill(220, 245, 255);
  ellipse(290, dropY, 6, 14);
}
