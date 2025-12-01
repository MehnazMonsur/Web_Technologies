document.addEventListener("DOMContentLoaded", () => {
  // Set current year
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Contact Form
  const contactForm = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!contactForm.reportValidity()) return;

      const data = new FormData(contactForm);
      const name = data.get("name") || "friend";
      status.textContent = `Thanks, ${name} — your message was received!`;
      status.style.opacity = "1";

      setTimeout(() => {
        status.style.opacity = "0";
      }, 2500);

      contactForm.reset();
    });
  }

  // Admission Form
  const admissionForm = document.getElementById("admission-form");
  const status2 = document.getElementById("status");

  if (admissionForm) {
    admissionForm.addEventListener("submit", (e) => {
      e.preventDefault();
      status2.textContent = "Application submitted!";
      status2.style.opacity = "1";

      setTimeout(() => {
        status2.style.opacity = "0";
      }, 2500);

      admissionForm.reset();
    });
  }

  // Page transition effect
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});
