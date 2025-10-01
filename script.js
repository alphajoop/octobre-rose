// Modal functions
function openModal() {
  document.getElementById("infoModal").classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("infoModal").classList.remove("show");
  document.body.style.overflow = "auto";
}

// Close modal when clicking outside
window.onclick = function (event) {
  const modal = document.getElementById("infoModal");
  if (event.target === modal) {
    closeModal();
  }
};

// Close modal with Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeModal();
  }
});

// Accessible focus for keyboard users: show outline only when using keyboard
(function () {
  function handleFirstTab(e) {
    if (e.key === "Tab") {
      document.documentElement.classList.add("show-focus");
      window.removeEventListener("keydown", handleFirstTab);
    }
  }
  window.addEventListener("keydown", handleFirstTab);
})();
