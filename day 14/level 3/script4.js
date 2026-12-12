let themeBtn = document.getElementById("themeBtn");

// Load saved theme
let savedTheme = localStorage.getItem("theme") || "light";

document.documentElement.setAttribute("data-bs-theme", savedTheme);

updateButton();

// Button Click
themeBtn.addEventListener("click", function () {
  let currentTheme = document.documentElement.getAttribute("data-bs-theme");

  let newTheme = currentTheme === "light" ? "dark" : "light";

  document.documentElement.setAttribute("data-bs-theme", newTheme);

  localStorage.setItem("theme", newTheme);

  updateButton();
});

// Update Button Text
function updateButton() {
  let currentTheme = document.documentElement.getAttribute("data-bs-theme");

  if (currentTheme === "light") {
    themeBtn.textContent = "Dark Mode";
  } else {
    themeBtn.textContent = "Light Mode";
  }
}
