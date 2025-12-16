document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");
  const section = document.querySelector("#stats-section");
  let started = false;

  function animateCounter(counter) {
    const target = parseInt(counter.dataset.target, 10);
    const suffix = counter.dataset.suffix || "";
    const duration = 1400; // ms
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.floor(progress * target);
      counter.textContent = value + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  function startCounters() {
    if (started) return;
    started = true;
    counters.forEach(animateCounter);
  }

  if ("IntersectionObserver" in window && section) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCounters();
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    ); // 40% visible

    observer.observe(section);
  } else {
    // Fallback: start immediately if no IntersectionObserver
    startCounters();
  }
});
