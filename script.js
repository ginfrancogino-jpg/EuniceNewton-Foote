// Toggle tema chiaro/scuro
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

function updateIcon() {
  themeToggle.textContent = body.classList.contains("light") ? "☀" : "☾";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light");
  updateIcon();
});

updateIcon();

// Animazione sezioni in entrata con IntersectionObserver
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2
  }
);

sections.forEach(section => observer.observe(section));
