
document.addEventListener("DOMContentLoaded", function () {

  // Mobile menu
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".navlinks");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
      navLinks.classList.toggle("active");
      menuButton.classList.toggle("active");
    });
  }

  // Close mobile menu after clicking a link
  document.querySelectorAll(".navlinks a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (navLinks) {
        navLinks.classList.remove("active");
      }

      if (menuButton) {
        menuButton.classList.remove("active");
      }
    });
  });

  // Contact form validation
  const contactForm = document.querySelector(".contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const fields = contactForm.querySelectorAll(
        "input[required], textarea[required], select[required]"
      );

      let valid = true;

      fields.forEach(function (field) {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = "#e53935";
        } else {
          field.style.borderColor = "";
        }
      });

      if (!valid) {
        alert("Please complete all required fields.");
        return;
      }

      alert(
        "Thank you for contacting PrimeFlow Plumbing! This is a demo form. Please connect a form service to receive enquiries."
      );

      contactForm.reset();
    });
  }

  // Current year in footer
  const yearElement = document.querySelector(".copyright-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
