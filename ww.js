document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.querySelector(".toggle-btn");
  const toggleMenu = document.querySelector(".toggle-menu");

  if (toggleBtn && toggleMenu) {
    toggleBtn.addEventListener("click", () => {
      toggleMenu.classList.toggle("show");
    });
  }
});

//API

document.addEventListener("DOMContentLoaded", async () => {
  fetch("/data/routes.json")
    .then((r) => r.json())
    .then((arr) => {
      routes.innerHTML = arr
        .map(
          (r) => `
      <div class="route-card">
        <h4>${r.title}</h4>
        <div class="badge">${r.length || ""}</div>
        <p>${r.summary || ""}</p>
      </div>`
        )
        .join("");
    })
    .catch(() => (routes.textContent = "Failed to load."));
});
