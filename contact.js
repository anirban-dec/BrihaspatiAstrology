const form = document.getElementById("contactForm");

const fields = {
  name: document.getElementById("name"),
  phone: document.getElementById("phone"),
  email: document.getElementById("email"),
  subject: document.getElementById("subject"),
  message: document.getElementById("message"),
};

function showError(input, message) {
  input.classList.add("is-invalid");
  input.classList.remove("is-valid");
  input.nextElementSibling.textContent = message;
  input.nextElementSibling.classList.remove("d-none");
}

function showSuccess(input) {
  input.classList.remove("is-invalid");
  input.classList.add("is-valid");
  input.nextElementSibling.classList.add("d-none");
}

function validateName() {
  let value = fields.name.value.trim();
  if (value === "") {
    showError(fields.name, "Name is required");
    return false;
  }
  showSuccess(fields.name);
  return true;
}

function validatePhone() {
  let value = fields.phone.value.replace(/\D/g, "");
  fields.phone.value = value;

  if (!/^[6-9]\d{9}$/.test(value)) {
    showError(fields.phone, "Enter a valid 10-digit phone number");
    return false;
  }
  showSuccess(fields.phone);
  return true;
}

function validateEmail() {
  let value = fields.email.value.trim();
  let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!pattern.test(value)) {
    showError(fields.email, "Enter a valid email address");
    return false;
  }
  showSuccess(fields.email);
  return true;
}

function validateSubject() {
  if (fields.subject.value.trim() === "") {
    showError(fields.subject, "Subject is required");
    return false;
  }
  showSuccess(fields.subject);
  return true;
}

function validateMessage() {
  if (fields.message.value.trim() === "") {
    showError(fields.message, "Message cannot be empty");
    return false;
  }
  showSuccess(fields.message);
  return true;
}

// Realtime validation
fields.name.addEventListener("input", validateName);
fields.phone.addEventListener("input", validatePhone);
fields.email.addEventListener("input", validateEmail);
fields.subject.addEventListener("input", validateSubject);
fields.message.addEventListener("input", validateMessage);

// On submit
form.addEventListener("submit", function (e) {
  const isValid =
    validateName() &
    validatePhone() &
    validateEmail() &
    validateSubject() &
    validateMessage();

  if (!isValid) {
    e.preventDefault(); // stop if invalid
  } else {
    e.preventDefault(); // temporarily block submit

    // Show popup after 1 sec
    setTimeout(() => {
      document.getElementById("successPopup").style.display = "flex";
    }, 1000);

    // When user clicks OK, submit the form
    document.getElementById("closePopup").onclick = function () {
      document.getElementById("successPopup").style.display = "none";
      form.submit();
    };
  }
});
