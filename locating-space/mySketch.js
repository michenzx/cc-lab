function setup() {
	const canvas = createCanvas(400, 400);
	canvas.parent("sketch-holder");
	describe("Three wind turbines stand beside blue water under a yellow sun, with a dark deck in the foreground.");
	noStroke();
}

function draw() {

	background(120, 180, 250);

	//sun
	fill(255, 215, 50, 40);
	ellipse(379, 21, 125, 125);

	fill(255, 215, 50);
	ellipse(379, 21, 90, 90);

	//clouds

	fill(235);
	rect(89, 14, 45, 20);
	fill(245);
	rect(90, 29, 65, 35);
	fill(255);
	rect(130, 20, 50, 20);
	fill(255);
	rect(53, 21, 60, 30);

	blendMode(BLEND); //start
	fill(235);
	rect(309, 26, 45, 20);
	fill(245);
	rect(310, 45, 90, 35);
	fill(255);
	rect(320, 35, 50, 20);
	fill(255);
	rect(273, 36, 90, 30);
	blendMode(BLEND); //end

	fill(235);
	rect(245, 90, 20, 10);
	fill(255);
	rect(260, 95, 25, 8);

	fill(235);
	rect(20, 28, 20, 10);
	fill(255);
	rect(30, 34, 25, 8);

	//wind turbines
	push();

	translate(54, 146);
	rotate(mouseX*0.08);

	triangle(-4, 1, 3, 4, 2, -55);
	triangle(1, -4, -5, 1, 47, 29);
	triangle(3, 3, 2, -5, -49, 26);

	pop();

	push();

	translate(120, 146);
	rotate(mouseX*0.08);
	
	triangle(-4, 1, 3, 4, 2, -55);
	triangle(1, -4, -5, 1, 47, 29);
	triangle(3, 3, 2, -5, -49, 26);

	pop();

	push();

	translate(186, 146);
	rotate(mouseX*0.08);

	triangle(-4, 1, 3, 4, 2, -55);
	triangle(1, -4, -5, 1, 47, 29);
	triangle(3, 3, 2, -5, -49, 26);

	pop();

	rect(52, 149, 5, 91);
	rect(118, 149, 5, 91);
	rect(184, 149, 5, 91);
	
	ellipse(54, 146, 8, 8);
	ellipse(120, 146, 8, 8);
	ellipse(186, 146, 8, 8);

	//rocks
	
	fill(110);
	triangle(42, 242, 75, 242, 59, 226);
	triangle(72, 241, 84, 241, 77, 232);
	triangle(100, 242, 200, 242, 121, 223);
	triangle(352, 242, 400, 242, 400, 213);
	triangle(317, 241, 395, 241, 321, 235);
	
	//the water 
	fill(49, 83, 160);
	rect(0, 240, 400, 240);

	//light reflections of the water 
	fill(180, 220, 255, 90);

	ellipse(70, 275, 65, 5);
	ellipse(105, 292, 35, 4);
	ellipse(50, 315, 45, 3);
	ellipse(210, 270, 75, 5);
	ellipse(240, 295, 40, 4);
	ellipse(190, 325, 55, 3);
	ellipse(330, 285, 60, 4);
	ellipse(300, 310, 35, 3);
	ellipse(355, 340, 45, 3);
	ellipse(60, 350, 75, 5);
	ellipse(213, 374, 100, 5);

	//deck
	fill(0);
	rect(0, 364, 400, 38);
}
