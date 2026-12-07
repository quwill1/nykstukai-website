document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  const formGroups = contactForm.querySelectorAll(".form-group");

  const validateField = (group) => {
    const field = group.querySelector("input, textarea");
    const errorSpan = group.querySelector(".error-message");
    const value = field.value.trim();

    if (!value) {
      errorSpan.textContent = "This field is required";
      group.classList.add("error");
      return false;
    }

    if (field.type === "email") {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        errorSpan.textContent = "Please use a valid email address";
        group.classList.add("error");
        return false;
      }
    }

    group.classList.remove("error");
    return true;
  };

  formGroups.forEach((group) => {
    const field = group.querySelector("input, textarea");
    field.addEventListener("input", () => {
      if (group.classList.contains("error")) {
        validateField(group);
      }
    });
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let isFormValid = true;

    formGroups.forEach((group) => {
      if (!validateField(group)) {
        isFormValid = false;
      }
    });

    if (isFormValid) {
      contactForm.reset();
    }
  });
});
const buttons = document.querySelectorAll(".director-toggle");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const card = button.parentElement;

    card.classList.toggle("active");

    if (card.classList.contains("active")) {
      button.textContent = "x";
    } else {
      button.textContent = "+";
    }
  });
});
