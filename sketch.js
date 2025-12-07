let img;

function preload() {
  img = loadImage("spoop.png");
}

function setup() {
  createCanvas(400, 400);
  img.resize(400, 400)
  frameRate(12)
}

function draw() {
  background(0);
  
  let slices = 10;
  
  for (let y = 0; y < height; y = y + slices) {
    let sourceX = 0 + random(10);
    let sourceY = y;
    let sourceW = width;
    let sourceH = slices;
    
    let destX = 0;
    let destY = y;
    let destW = width;
    let destH = slices;
    
    image(img, 
          destX, destY, destW, destH,
          sourceX, sourceY, sourceW, sourceH
         );
  }
}