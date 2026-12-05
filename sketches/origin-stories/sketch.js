let scene = 1;
let ceo, robots, bugs;
let timeLeft = 0;
let redTime = false;
let won = false;
let agentSound, bugSound;
let ceoImg, agentImg, bugImg;

async function setup() {
  const canvas = createCanvas(600, 400);
  canvas.parent("sketch-holder");
  canvas.elt.tabIndex = 0;
  canvas.elt.setAttribute("aria-label", "Origin Stories game");
  rectMode(CENTER);
  imageMode(CENTER);
  noSmooth(); // Keep pixel art sharp instead of blurry

  try {
    [ceoImg, agentImg, bugImg] = await Promise.all([
      loadImage("sketches/origin-stories/images/ceo.png"),
      loadImage("sketches/origin-stories/images/agent.png"),
      loadImage("sketches/origin-stories/images/bug.png")
    ]);
  } catch (error) {
    console.error("Origin Stories artwork could not be loaded.", error);
    canvas.hide();
    noLoop();

    const message = document.createElement("p");
    message.setAttribute("role", "alert");
    message.textContent = "Origin Stories could not load its images. Reload the page to try again.";
    document.getElementById("sketch-holder").append(message);
    return;
  }

  // The sound when CEO is in contact with agent
  agentSound = new Audio("sketches/origin-stories/sounds/agent_activate.wav");

  //The sound when the CEO is in contact with bug
  bugSound = new Audio("sketches/origin-stories/sounds/bug_fix.wav");

  // 50% volume
  agentSound.volume = 0.5;
  bugSound.volume = 0.5;

  resetGame();
}

// Resets the player, bugs, timer, and agents
function resetGame() {
  scene = 1;
  ceo = new CEO();
  bugs = [];
  timeLeft = 0;
  redTime = false;
  won = false;
	
// Each level contains:
  // [number of bugs, extra time, bug speed, error message]
  //
  // Easy: 2 bugs, 4 seconds
  // Medium: 5 bugs, 8 seconds
  // Hard: 10 bugs, 18 seconds
  //
  // shuffle() randomly assigns these levels to the 3 agents.
  let levels = shuffle([
    [2, 4, 1, "The books don't balance!"],
    [5, 8, 1.8, "Orders got mixed up!"],
    [10, 18, 2.6, "Server is overloaded!"]
  ]);

  // Create an array to store the three agents.
  robots = [];

  for (let i = 0; i < 3; i++) {
    robots.push({
      id: i + 1,

      // Position of each agent.
      x: 120 + i * 180,
      y: 160,

      // Difficulty information from the shuffled levels.
      amount: levels[i][0],
      limit: levels[i][1],
      speed: levels[i][2],
      issue: levels[i][3],

      // Track whether this agent has been activated.
      used: false,

      // Position and movement of its error message.
      tx: 0,
      ty: 0,
      vx: 0,
      vy: 0,

      // How long the error message stays visible.
      messageTime: 0
    });
  }
}


// DRAW
// draw() runs repeatedly and updates the game.
function draw() {
  if (!ceo) return;

  textFont("monospace");
  textStyle(NORMAL);

  // The scene variable decides which screen to display.
  if (scene === 1) {
    drawStartScreen();

    // describe() makes the game more accessible.
    describe("Press Enter to start and use arrow keys to move.");

  } else if (scene === 2) {
    playGame();

    describe("Move the CEO with arrow keys. Touch an agent to release bugs, then collect the bugs.");

  } else if (scene === 3) {
    drawEndScreen();

    describe(won ? "Startup saved." : "Company collapsed.");
  }
}


// PANEL
// A reusable function for drawing pixel-style boxes.
// This avoids repeating the same drawing code.
function panel(x, y, w, h, color) {
  noStroke();

  // Dark shadow behind the panel.
  fill("#10161C");
  rect(x + 4, y + 4, w, h);

  // Light-colored border.
  fill("#9AAEA8");
  rect(x, y, w, h);

  // Inner background of the panel.
  fill(color);
  rect(x, y, w - 6, h - 6);
}


// SCENE 1: START SCREEN
function drawStartScreen() {
  background("#1B242B");

  // Draw the large frame around the menu.
  noStroke();
  fill("#10161C");
  rect(304, 204, 560, 360);

  fill("#9AAEA8");
  rect(300, 200, 560, 360);

  fill("#2B3D48");
  rect(300, 200, 552, 352);

  // Small heading at the top.
  fill("#81C9AD");
  textAlign(LEFT);
  textStyle(BOLD);
  textSize(12);
  text("CEO CO. / CONTROL DESK", 42, 53);

  // Main game title.
  // Different text sizes and colors create visual hierarchy.
  fill("#F4EBDD");
  textSize(58);
  text("CEO", 40, 135);

  fill("#E58A65");
  textSize(30);
  text("VS.", 42, 170);

  fill("#F4EBDD");
  textSize(42);
  text("AGENTS", 40, 212);

  fill("#81C9AD");
  textSize(11);
  text("THE COMPANY IS IN YOUR HANDS!", 42, 230);

  // Small office illustration on the right.
  // panel() creates the box around our characters.
  panel(465, 170, 180, 168, "#35534F");

  fill("#10161C");
  rect(465, 106, 172, 22);

  fill("#81C9AD");
  textSize(11);
  text("OFFICE_01", 401, 110);

  fill("#F1F1F1");
  rect(431, 164, 58, 58);

  // Display the imported character images.
  if (agentImg) image(agentImg, 431, 164, 42, 42);
  if (ceoImg) image(ceoImg, 507, 183, 60, 60);

  fill("#F4EBDD");
  textSize(10);
  text("3 AGENTS / 1 CEO", 397, 230);

  // Draw the START button and its shadow.
  fill("#10161C");
  rect(173, 279, 330, 70);

  fill("#E58A65");
  rect(169, 275, 330, 70);

  fill("#10161C");
  textSize(24);
  text("START GAME  >", 40, 286);

  // Instructions for the player.
  fill("#F4EBDD");
  textStyle(NORMAL);
  textSize(11);
  text("ENTER to start / restart", 40, 340);
  text("ARROW KEYS to move the CEO", 40, 360);
}


// SCENE 3: END SCREEN
// This screen shows a different message depending on
// whether the player wins or loses.
function drawEndScreen() {

  // Green background for winning, red for losing.
  background(won ? "#1D302D" : "#35242B");

  panel(300, 200, 486, 288, "#293941");

  fill("#10161C");
  rect(300, 78, 478, 34);

  fill("#81C9AD");
  textAlign(LEFT);
  textStyle(BOLD);
  textSize(12);
  text("CEO CO. / SESSION REPORT", 76, 83);

  // Show the CEO image if the player wins.
  if (won && ceoImg) {
    image(ceoImg, 300, 142, 64, 64);
  }

  // Show a warning symbol if the player loses.
  if (!won) {
    fill("#E36F70");
    rect(300, 143, 43, 43);

    fill("#10161C");
    textAlign(CENTER);
    textSize(29);
    text("!", 300, 153);
  }

  // Display the win or lose message.
  textAlign(CENTER);
  textSize(23);
  fill(won ? "#81C9AD" : "#EF8887");

  text(won ? "STARTUP SAVED!" : "COMPANY COLLAPSED!", 300, 203);

  fill("#F4EBDD");
  textSize(11);
  text(won ? "STATUS: SUCCESS" : "STATUS: FAILED", 300, 224);

  // Restart button.
  drawButton("PLAY AGAIN");

  fill("#B7C8BE");
  textStyle(NORMAL);
  textSize(11);
  text("PRESS ENTER TO RESTART", 300, 315);
}


// SCENE 2: MAIN GAME
function playGame() {
  background("#202B33");
  noStroke();

  // Background of the playing area.
  fill("#25333B");
  rect(300, 248, 570, 284);

  // Top information bar.
  fill("#10161C");
  rect(300, 41, 600, 82);

  fill("#81C9AD");
  rect(300, 82, 600, 4);

  textAlign(LEFT);
  textStyle(BOLD);
  textSize(16);
  fill("#F4EBDD");
  text("SAVE YOUR STARTUP!", 19, 29);

  textStyle(NORMAL);
  textSize(11);
  fill("#B7C8BE");
  text("before AI errors kill your company ;-;", 19, 55);

  // Display the remaining time.
  textAlign(RIGHT);
  text("TIME LEFT", 575, 24);
  textStyle(BOLD);
  textSize(27);

  // Red timer means the player activated another agent
  // before finishing the previous bugs.
  fill(redTime ? "#EF8887" : "#81C9AD");

  // round() displays time as a whole number.
  text(round(timeLeft) + "s", 575, 59);

  // Small squares create the pixel-style background.
  fill("#354A52");

  for (let x = 25; x < 590; x += 24) {
    for (let y = 110; y < 389; y += 24) {
      rect(x, y, 2, 2);
    }
  }

  // Update the CEO's position.
  ceo.move();

  // Count how many agents have been activated.
  let activated = 0;


  // AGENT ACTIVATION
  // Go through the three agents using a for loop.
  for (let i = 0; i < robots.length; i++) {
    let r = robots[i];

    // dist() measures the distance between the CEO and an agent.
    // If the distance is less than 30, the CEO touches that agent.
    //
    // !r.used makes sure each agent can only be activated once.
    if (!r.used && dist(ceo.x, ceo.y, r.x, r.y) < 30) {

      // If there are still bugs on screen,
      // the new agent only adds HALF of its time.
      if (bugs.length > 0) {
        timeLeft += r.limit / 2;
        redTime = true;

      } else {
        // If all previous bugs have been collected,
        // the new agent adds its FULL time.
        timeLeft += r.limit;
        redTime = false;
      }

      // Mark this agent as activated.
      r.used = true;

      // The error message appears for 300 frames,
      // approximately 5 seconds at 60 FPS.
      r.messageTime = 300;

      // Play the activation sound from the beginning.
      agentSound.currentTime = 0;
      agentSound.play();

      // Set the starting position of the error message.
      r.tx = r.x;
      r.ty = r.y + 75;

      // Give the message a random moving direction.
      r.vx = random(-2.5, 2.5);
      r.vy = random(-2.5, 2.5);

      // Create the bugs released by this agent.
      // r.amount determines how many bugs appear.
      // r.speed determines how quickly they move.
      for (let j = 0; j < r.amount; j++) {
        bugs.push(new Bug(r.x, r.y, r.speed));
      }
    }

    // Count activated agents.
    if (r.used) activated++;

    // Display each agent's image.
    if (agentImg) {
      image(agentImg, r.x, r.y, 50, 50);
    }

    // Show its number underneath.
    fill("#F4EBDD");
    textAlign(CENTER);
    textStyle(NORMAL);
    textSize(11);
    text("Agent #" + r.id, r.x, r.y + 37);
  }


  // BUG MOVEMENT AND COLLECTION
  // Loop backwards through the bugs array.
  // We loop backwards because we remove collected bugs.
  for (let i = bugs.length - 1; i >= 0; i--) {

    // Update each bug's position.
    bugs[i].move();

    // Draw each bug on screen.
    bugs[i].show();

    // Detect collision between the CEO and a bug.
    if (dist(ceo.x, ceo.y, bugs[i].x, bugs[i].y) < 22) {

      // Remove the collected bug from the array.
      bugs.splice(i, 1);

      // Play the bug collection sound.
      bugSound.currentTime = 0;
      bugSound.play();
    }
  }

  // Display the CEO after updating the bugs.
  ceo.show();


  // ERROR MESSAGES
  // Each agent has its own moving error message.
  for (let i = 0; i < robots.length; i++) {
    let r = robots[i];

    // Only show the message while its timer is positive.
    if (r.messageTime > 0) {

      // Move the error message.
      r.tx += r.vx;
      r.ty += r.vy;

      // Reverse direction when the message reaches an edge.
      if (r.tx < 110 || r.tx > 490) r.vx *= -1;
      if (r.ty < 105 || r.ty > 385) r.vy *= -1;

      // constrain() keeps the message within these limits.
      r.tx = constrain(r.tx, 110, 490);
      r.ty = constrain(r.ty, 105, 385);

      // Combine "ERROR:" with the agent's problem.
      let msg = "ERROR: " + r.issue;

      textSize(11);

      // Calculate the box width from the message length.
      let w = textWidth(msg) + 20;

      // Draw the dark shadow and red error box.
      fill("#10161C");
      rect(r.tx + 4, r.ty + 4, w, 27);

      fill("#D85E64");
      rect(r.tx, r.ty, w, 27);

      // Display the error message inside the box.
      fill("#FFFFFF");
      textAlign(CENTER);
      text(msg, r.tx, r.ty + 4);

      // Decrease the message timer by one frame.
      r.messageTime--;
    }
  }


  // COUNTDOWN TIMER
  // The countdown only runs when bugs are on screen.
  if (bugs.length > 0) timeLeft -= deltaTime / 1000;

  // deltaTime measures the time between frames in milliseconds.
  // Dividing by 1000 converts it into seconds.

  // Prevent the timer from becoming negative.
  if (timeLeft < 0) timeLeft = 0;

  // LOSE CONDITION
  // If time reaches zero while bugs remain,
  // the company collapses.
  if (timeLeft === 0 && bugs.length > 0) {
    won = false;
    scene = 3;
  }

  // WIN CONDITION
  // The player wins when all three agents have been
  // activated and all bugs have been collected.
  if (activated === 3 && bugs.length === 0) {
    won = true;
    scene = 3;
  }
}


// BUTTON
// Draws the PLAY AGAIN button on the end screen.
function drawButton(label) {
  fill("#10161C");
  rect(305, 265, 170, 45);

  fill("#E58A65");
  rect(300, 260, 170, 45);

  fill("#10161C");
  textAlign(CENTER);
  textStyle(BOLD);
  textSize(15);
  text(label, 300, 266);
}


// MOUSE CONTROLS
// mousePressed() runs when the player clicks.
function mousePressed() {

  // Click START on Scene 1 to begin.
  if (scene === 1 && mouseX > 4 && mouseX < 334 &&
      mouseY > 240 && mouseY < 310) {
    scene = 2;

  // Click PLAY AGAIN on Scene 3 to restart.
  } else if (scene === 3 && mouseX > 215 && mouseX < 385 &&
             mouseY > 237 && mouseY < 283) {
    resetGame();
  }
}


// KEYBOARD CONTROLS
// keyPressed() runs whenever a key is pressed.
function keyPressed() {
  if (document.activeElement?.tagName !== "CANVAS") return;

  // Enter starts or restarts the game.
  // We use key === "Enter" for p5.js 2.0.
  if (key === "Enter") {
    if (scene === 1) {
      scene = 2;
    } else if (scene === 3) {
      resetGame();
    }

    // Prevent the browser's default Enter behavior.
    return false;
  }

  // Prevent the arrow keys from scrolling the webpage.
  if (["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(key)) {
    return false;
  }
}


// CEO CLASS
// A class defines the properties and behavior of an object
// This class controls the player's character
class CEO {

  // constructor() runs when a new CEO is created
  constructor() {
    this.x = 300;
    this.y = 340;
  }

  // Update the CEO's position based on arrow keys
  move() {
    if (document.activeElement?.tagName !== "CANVAS") return;

    // keyIsDown() checks whether a key is being held
    if (keyIsDown("ArrowLeft")) this.x -= 4.5;
    if (keyIsDown("ArrowRight")) this.x += 4.5;
    if (keyIsDown("ArrowUp")) this.y -= 4.5;
    if (keyIsDown("ArrowDown")) this.y += 4.5;

    // Keep the CEO inside the playing area
    // constrain() prevents the player from leaving the screen
    this.x = constrain(this.x, 15, 585);
    this.y = constrain(this.y, 105, 385);
  }

  // Draw the CEO at its current position
  show() {
    if (ceoImg) image(ceoImg, this.x, this.y, 36, 36);
  }
}


// BUG CLASS
// Each bug is an individual object with its own position
// and movement direction
class Bug {

  // A new bug is created with a position and speed
  constructor(x, y, speed) {

    // Choose a random direction between 0 and 2 PI
    let angle = random(TWO_PI);

    // Use sin() and cos() to position bugs
    // around the agent that released them
    this.x = x + cos(angle) * 55;
    this.y = y + sin(angle) * 55;

    // Calculate horizontal and vertical speeds
    this.vx = cos(angle) * speed;
    this.vy = sin(angle) * speed;
  }

  // Move the bug and make it bounce off the edges
  move() {

    // Add velocity to the bug's position
    this.x += this.vx;
    this.y += this.vy;

    // Reverse horizontal movement at the left or right edge
    if (this.x < 10 || this.x > 590) this.vx *= -1;

    // Reverse vertical movement at the top or bottom edge
    if (this.y < 105 || this.y > 390) this.vy *= -1;

    // Keep bugs inside the game area
    this.x = constrain(this.x, 10, 590);
    this.y = constrain(this.y, 105, 390);
  }

  // Draw the bug image
  show() {
    if (bugImg) image(bugImg, this.x, this.y, 24, 24);
  }
}
