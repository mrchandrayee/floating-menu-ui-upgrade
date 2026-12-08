const toast = document.getElementById("toast");
let toastTimer;

function showToast(action) {
  toast.textContent = `${action} selected`;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1600);
}

document.querySelectorAll(".radial-menu").forEach(menu => {
  const trigger = menu.querySelector(".trigger");
  trigger.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", String(isOpen));
    trigger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  menu.querySelectorAll(".action-button").forEach(button => {
    button.addEventListener("click", () => {
      showToast(button.dataset.action);
      menu.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-label", "Open menu");
    });
  });
});

// Close either menu with Escape.
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  document.querySelectorAll(".radial-menu.is-open").forEach(menu => {
    menu.classList.remove("is-open");
    const trigger = menu.querySelector(".trigger");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-label", "Open menu");
  });
});
