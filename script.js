const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const scoreInputs = [...document.querySelectorAll(".score-input")];
const scoreTotal = document.getElementById("scoreTotal");
const scoreValue = document.getElementById("scoreValue");
const scoreLabel = document.getElementById("scoreLabel");

function updateScore() {
  const scores = scoreInputs.map(input => Number(input.value) || 0);
  const total = scores.reduce((sum, score) => sum + score, 0);
  const value = Math.round((total / 20) * 100);
  const complete = scoreInputs.every(input => input.value !== "0");
  let label = "Belum dinilai";
  if (complete) {
    if (value >= 86) label = "Sangat Baik";
    else if (value >= 71) label = "Baik";
    else if (value >= 56) label = "Cukup";
    else label = "Perlu Bimbingan";
  }
  scoreTotal.textContent = `${total} / 20`;
  scoreValue.textContent = complete ? String(value) : "—";
  scoreLabel.textContent = label;
}
scoreInputs.forEach(input => input.addEventListener("change", updateScore));

document.getElementById("printWorksheet")?.addEventListener("click", () => window.print());
