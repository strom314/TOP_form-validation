const form = document.querySelector("form");

const email = document.querySelector("#email");
const city = document.querySelector("#city");
const postalCode = document.querySelector("#postal-code");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirm-password");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  validateForm(e);
});

function validateForm(e) {
  validateField(email);
}

email.addEventListener("input", (e) => {
  validateField(email);
});
city.addEventListener("input", (e) => {
  validateField(e.target);
});
postalCode.addEventListener("input", (e) => {
  validateField(e.target);
});
password.addEventListener("input", (e) => {
  validateField(e.target);
});
confirmPassword.addEventListener("input", (e) => {
  validateField(e.target);
  validatePassword();
});

function validateField(input) {
  const errorMessage = input.parentElement.querySelector("span");
  if (!input.checkValidity()) {
    input.className = "invalid";
    errorMessage.textContent = input.validationMessage;
  } else {
    input.className = "valid";
    errorMessage.textContent = "";
  }
}

function validatePassword() {
  const error = confirmPassword.parentElement.querySelector("span");
  if (password.value !== confirmPassword.value) {
    error.textContent = "passwords must match";
    confirmPassword.className = "invalid";
  } else {
    confirmPassword.classList = "valid";
  }
}
