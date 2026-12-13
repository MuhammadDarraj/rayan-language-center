const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const modal = document.querySelector("#registration-modal");
document.querySelectorAll(".open-registration").forEach((button) => {
  button.addEventListener("click", () => modal.showModal());
});
document.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

document.querySelector("#registration-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const button = form.querySelector('button[type="submit"]');
  button.textContent = `شكرًا لك، ${name}`;
  button.disabled = true;
  setTimeout(() => {
    modal.close();
    form.reset();
    button.textContent = "إرسال طلب التسجيل";
    button.disabled = false;
  }, 1800);
});
