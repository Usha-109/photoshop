const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    const href = link.getAttribute("href");

    // ✅ Apply active only for # links (home page sections)
    if (href.startsWith("#") && href === "#" + current) {
      link.classList.add("active");
    }
  });
});



const form = document.getElementById("contactForm");
const popup = document.getElementById("popup");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // stop refresh

  popup.style.display = "flex"; // show popup
  form.reset(); // clear form
});

function closePopup() {
  popup.style.display = "none";
}