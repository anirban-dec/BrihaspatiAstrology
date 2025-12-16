const tarotPages = [
  "thefool.html",
  "themagician.html",
  "the_world.html",
  "the_wheel_of_fortune.html",
  "the_tower.html",
  "the_temperance.html",
  "the_sun.html",
  "the_strength.html",
  "the_stars.html",
  "the_moon.html",
  "the_lovers.html",
  "the_justice.html",
  "the_judgement.html",
  "the_high_priestess.html",
  "the_hierophant.html",
  "the_hermit.html",
  "the_hangedman.html",
  "the_empress.html",
  "the_emperor.html",
  "the_devil.html",
  "the_death.html",
  "the_chariot.html",
];

// Select all card images
const cards = document.querySelectorAll(".tarot-card");

cards.forEach((card) => {
  card.addEventListener("click", function () {
    // Pick random page
    const randomPage =
      tarotPages[Math.floor(Math.random() * tarotPages.length)];

    // Redirect user
    window.location.href = randomPage;
  });
});
