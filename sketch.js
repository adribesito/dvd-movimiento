let img;
let posx = 0;
let posy = 0;
let velx = 3;
let vely = 2;

function preload() {
  img = loadImage('dvd.png'); 
}

function setup() {
  createCanvas(500, 500);
}

function draw() {
  background(200);

  
  posx += velx;
  posy += vely;

  
  if (posx > width - 100 || posx < 0) {
    velx *= -1;
  }
  if (posy > height - 100 || posy < 0) {
    vely *= -1;
  }

  
  image(img, posx, posy, 100, 100);

}