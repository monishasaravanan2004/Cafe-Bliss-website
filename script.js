const sections = document.querySelectorAll(".section");
window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      sec.classList.add("visible");
    }
  });
});

// Reveal About section on scroll
window.addEventListener("scroll", () => {
  const about = document.querySelector(".about-wrapper");
  const top = about.getBoundingClientRect().top;
  if (top < window.innerHeight - 100) {
    about.classList.add("visible");
  }
});




// Reveal Contact section on scroll
window.addEventListener("scroll", () => {
  const contact = document.querySelector(".contact-container");
  const top = contact.getBoundingClientRect().top;
  if (top < window.innerHeight - 100) {
    contact.classList.add("visible");
  }
});