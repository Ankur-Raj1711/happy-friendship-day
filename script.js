let musicStarted = false;

document.getElementById("showLove").addEventListener("click", () => {
  // Play music if not already playing
  if (!musicStarted) {
    const music = document.getElementById("bgMusic");
    music.volume = 1;
    music.play().catch(err => {
      console.warn("Music error:", err);
    });
    musicStarted = true;
  }

  // Floating hearts
  const heartContainer = document.getElementById("heart-container");
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${2 + Math.random() * 2}s`;
    heartContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
  }

  // Floating paws
  const pawContainer = document.getElementById("paw-container");
  for (let i = 0; i < 10; i++) {
    const paw = document.createElement("div");
    paw.className = "paw";
    paw.style.left = `${Math.random() * 90}%`;
    paw.style.top = `${Math.random() * 10 + 10}%`;
    paw.textContent = "🐾";
    pawContainer.appendChild(paw);
    setTimeout(() => paw.remove(), 3000);
  }

  // Slideshow
  const slides = document.querySelectorAll(".slide-image");
  const finalMsg = document.getElementById("finalMessage");
  let current = 0;

  slides.forEach(slide => slide.classList.remove("active"));
  finalMsg.classList.add("hidden");

  const showNextSlide = () => {
    if (current > 0) slides[current - 1].classList.remove("active");
    if (current < slides.length) {
      slides[current].classList.add("active");
      current++;
      setTimeout(showNextSlide, 5000);
    } else {
      finalMsg.classList.remove("hidden");
    }
  };

  showNextSlide();
});

// Music autoplay
const music = document.getElementById("bgMusic");

function tryPlayMusic() {
  if (!musicStarted) {
    music.volume = 1;
    music.play().then(() => {
      musicStarted = true;
      document.removeEventListener("click", tryPlayMusic);
      document.removeEventListener("scroll", tryPlayMusic);
    }).catch(err => {
      console.warn("Autoplay blocked:", err);
    });
  }
}

document.addEventListener("click", tryPlayMusic);
document.addEventListener("scroll", tryPlayMusic);
