const form = document.getElementById("subscription-form");
const nameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const genderInput = document.getElementById("gender");
const termsCheckbox = document.getElementById("terms");
const passwordInput = document.getElementById("password");
const dateInput = document.getElementById("dob");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const genderError = document.getElementById("genderError");
const passwordError = document.getElementById("passwordError");
const termsError = document.getElementById("termsError");
const dobError = document.getElementById("dobError");
const formErrorMessage = document.getElementById("form-submit-error");

function setError(input, errorElement, message) {
  input.classList.add("invalid");
  errorElement.textContent = message;
  errorElement.style.display = "block";
}

function clearError(input, errorElement) {
  input.classList.remove("invalid");
  errorElement.textContent = "";
  errorElement.style.display = "none";
}

function validateName() {
  const toCheck = nameInput.value.trim();
  const words = toCheck.split(" ").filter(word => word.length > 0);
  if (words.length < 2) {
    setError(nameInput, nameError, "Name must be at least 2 words.");
    return false;
  } else {
    clearError(nameInput, nameError);
    return true;
  }
}

function validateEmail() {
  const email = emailInput.value.trim();
  const atIndex = email.indexOf('@');
  const dotIndex = email.lastIndexOf('.');
  if (atIndex > 0 && dotIndex > atIndex + 1 && dotIndex < email.length - 1) {
    clearError(emailInput, emailError);
    return true;
  } else {
    setError(emailInput, emailError, "Please enter a valid email.");
    return false;
  }
}

function validateGender() {
  const gender = genderInput.value;
  if (!gender) {
    setError(genderInput, genderError, "Please select a gender.");
    return false;
  } else {
    clearError(genderInput, genderError);
    return true;
  }
}

function validatePassword() {
  const password = passwordInput.value.trim();
  if (password.length < 5) {
    setError(passwordInput, passwordError, "Password must be at least 5 characters.");
    return false;
  } else {
    clearError(passwordInput, passwordError);
    return true;
  }
}

function validateTermsCheckbox() {
  if (!termsCheckbox.checked) {
    setError(termsCheckbox, termsError, "You must agree to the terms.");
    return false;
  } else {
    clearError(termsCheckbox, termsError);
    return true;
  }
}

function validateDate() {
  const toCheck = new Date(dateInput.value);
  const today = new Date();
  if (toCheck >= today || isNaN(toCheck)) {
    setError(dateInput, dobError, "Date must be before today.");
    return false;
  } else {
    clearError(dateInput, dobError);
    return true;
  }
}
console.log("script sudah loaded");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isGenderValid = validateGender();
  const isPasswordValid = validatePassword();
  const isTermsValid = validateTermsCheckbox();
  const isDateValid = validateDate();

  if (isNameValid && isEmailValid && isGenderValid && isPasswordValid && isTermsValid && isDateValid) {
    formErrorMessage.textContent = "";
    alert("Success! Form submitted.");
    form.reset();
    document.querySelectorAll(".error-message").forEach(msg => msg.style.display = "none");
  } else {
    formErrorMessage.textContent = "Data invalid, please check your inputs.";
  }
});
