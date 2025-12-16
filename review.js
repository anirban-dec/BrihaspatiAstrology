document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".client-review-card");
  const dots = document.querySelectorAll(".client-review-dot");

  let currentIndex = 0;
  const intervalTime = 5000; // 5 seconds

  function showSlide(index) {
    // remove active from current
    cards[currentIndex].classList.remove("active");
    dots[currentIndex].classList.remove("active");

    // update index (circular)
    currentIndex = index;
    if (currentIndex < 0) currentIndex = cards.length - 1;
    if (currentIndex >= cards.length) currentIndex = 0;

    // add active to new
    cards[currentIndex].classList.add("active");
    dots[currentIndex].classList.add("active");
  }

  function nextSlide() {
    showSlide(currentIndex + 1);
  }

  // auto-change
  let slideInterval = setInterval(nextSlide, intervalTime);

  // dots click
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = parseInt(dot.getAttribute("data-index"), 10);
      clearInterval(slideInterval);
      showSlide(index);
      slideInterval = setInterval(nextSlide, intervalTime);
    });
  });

  // initial state
  cards[0].classList.add("active");
  dots[0].classList.add("active");
});
