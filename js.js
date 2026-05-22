function time() {
  const pcData = new Date();
  const hours = pcData.getHours();

  let h = hours % 12 || 12;
  let m = pcData.getMinutes();
  let s = pcData.getSeconds();

  if (h < 10) h = "0" + h;
  if (m < 10) m = "0" + m;
  if (s < 10) s = "0" + s;

  const amPm = hours >= 12 ? "PM" : "AM";

  document.querySelector(".clock").innerHTML = `${h}:${m}:${s} ${amPm}`;
}
setInterval(time, 1000);
//vamateb danarchenebsac es araa sruli davaleba

const slides = document.querySelectorAll(".slide");
let currentIndex = 0;
let intervalId;

function updateSlides() {
  slides.forEach((slide, index) => {
    if (index === currentIndex) {
      slide.classList.add("active");
    } else {
      slide.classList.remove("active");
    }
  });
}
function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlides();
}
function startSlider() {
  intervalId = setInterval(nextSlide, 3000);
}
function stopSlider() {
  clearInterval(intervalId);
}
updateSlides();
startSlider();

const sliderWrapper = document.querySelector(".slides");
const allnav = document.querySelector(".allnav");
const nav = document.querySelectorAll(".nav");
console.log(slides);
nav.forEach((dot) => {
  dot.addEventListener("click", (e) => {
    const index = parseInt(e.target.getAttribute("data-index"));
    currentIndex = index;
    updateSlides();
  });
});
allnav.addEventListener("mouseenter", stopSlider);
allnav.addEventListener("mouseleave", startSlider);
sliderWrapper.addEventListener("mouseenter", stopSlider);
sliderWrapper.addEventListener("mouseleave", startSlider);
function updateCountdown() {
  const now = new Date();
  const targetDate = new Date("May 29, 2026 20:00:00");
  const difference = targetDate - now; // სხვაობა მილიწამებში

  if (difference <= 0) {
    document.querySelector(".countdown").innerHTML = "ლექცია დაიწყო!";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  document.querySelector(".countdown").innerHTML =
    `ლექციამდე დარჩენილია: <br>${days}დღე ${hours}სთ ${minutes}წთ ${seconds}წმ ;)`;
}
const countdown = document.querySelector(".countdown");
countdown.updateCountdown = updateCountdown;
setInterval(updateCountdown, 1000);
