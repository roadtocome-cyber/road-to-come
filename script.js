const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const newsletterForm = document.querySelector(".newsletter-form");
const formMessage = document.querySelector(".form-message");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent =
    "Thanks for the interest. This preview isn't collecting emails yet.";
  newsletterForm.reset();
});