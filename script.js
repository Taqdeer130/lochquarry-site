let slideIndex = 0;
const slides = ["images/banner1.jpg", "images/banner2.jpg"];

function changeBanner() {
  slideIndex = (slideIndex + 1) % slides.length;
  document.querySelector(".banner img").src = slides[slideIndex];
}

setInterval(changeBanner, 4000);
