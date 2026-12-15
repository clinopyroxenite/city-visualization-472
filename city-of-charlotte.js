// Visualizing the city - Charlotte, North Carolina
// A simple proportional symbol map made with p5.js
// The city shape is very generalized (only 7 sides).

// ---- change these two variables to move the whole city on the canvas ----
let cityX = 300;
let cityY = 250;

// how fast the city moves when you hold the arrow keys
let speed = 3;

// city outline points, written as offsets from (cityX, cityY)
// (I traced Charlotte roughly from a map and simplified it a lot)
let outline = [
  [-40, -150],
  [70, -120],
  [140, -40],
  [130, 60],
  [40, 150],
  [-90, 120],
  [-150, -20]
];

// two data values, one is twice the other
let valueUptown = 200;
let valueUniversity = 100;

// the symbol AREA follows the value, so diameter = k * sqrt(value)
let k = 5;

function setup() {
  createCanvas(600, 500);
}

function draw() {
  background(235, 240, 245);

  // move the city with arrow keys (incremental assignment)
  if (keyIsDown(LEFT_ARROW)) {
    cityX -= speed;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    cityX += speed;
  }
  if (keyIsDown(UP_ARROW)) {
    cityY -= speed;
  }
  if (keyIsDown(DOWN_ARROW)) {
    cityY += speed;
  }

  drawCity();
  drawSymbols();
  drawLegend();
}

function drawCity() {
  fill(250, 235, 200);
  stroke(120, 80, 40);
  strokeWeight(2);
  beginShape();
  for (let i = 0; i < outline.length; i++) {
    vertex(cityX + outline[i][0], cityY + outline[i][1]);
  }
  endShape(CLOSE);

  // city name
  noStroke();
  fill(120, 80, 40);
  textAlign(CENTER);
  textSize(14);
  text("Charlotte, NC", cityX - 20, cityY + 110);
}

function drawSymbols() {
  let d1 = k * sqrt(valueUptown);      // bigger one
  let d2 = k * sqrt(valueUniversity);  // smaller one

  fill(200, 40, 60, 200);
  stroke(255);
  strokeWeight(1);

  // Uptown is in the middle of the city
  circle(cityX - 10, cityY + 10, d1);
  // University City is to the north-east
  circle(cityX + 60, cityY - 70, d2);

  noStroke();
  fill(40);
  textSize(11);
  textAlign(CENTER);
  text("Uptown (" + valueUptown + ")", cityX - 10, cityY + 10 + d1 / 2 + 12);
  text("University City (" + valueUniversity + ")", cityX + 60, cityY - 70 - d2 / 2 - 5);
}

function drawLegend() {
  fill(255);
  stroke(180);
  rect(10, 10, 230, 70);

  noStroke();
  fill(30);
  textAlign(LEFT);
  textSize(13);
  text("Charlotte, NC (generalized)", 20, 30);
  textSize(11);
  text("Red circle area = data value", 20, 48);
  text("Use arrow keys to move the city", 20, 64);
}
