// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("theme-toggle");
  const body = document.body;

  // Theme toggle
  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
  });
});
