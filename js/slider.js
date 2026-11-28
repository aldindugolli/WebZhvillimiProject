// Image slider on the home page
let images = ["images/slide1.svg", "images/slide2.svg", "images/slide3.svg"];
let current = 0;

function showSlide() {
  document.getElementById("slide").src = images[current];
}

function nextSlide() {
  current++;
  if (current >= images.length) {
    current = 0;
  }
  showSlide();
}

function prevSlide() {
  current--;
  if (current < 0) {
    current = images.length - 1;
  }
  showSlide();
}

// Change the image every 3 seconds
setInterval(nextSlide, 3000);
