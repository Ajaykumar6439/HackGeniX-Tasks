let form = document.getElementById("myForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let phone = document.getElementById("phone");

  let nameMsg = document.getElementById("nameMsg");
  let emailMsg = document.getElementById("emailMsg");
  let phoneMsg = document.getElementById("phoneMsg");

  let result = document.getElementById("result");

  let isValid = true;

  // Name Validation
  if (name.value.trim() === "") {
    name.classList.add("is-invalid");
    name.classList.remove("is-valid");
    nameMsg.textContent = "Please enter your name.";
    isValid = false;
  } else {
    name.classList.add("is-valid");
    name.classList.remove("is-invalid");
  }

  // Email Validation
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email.value.trim())) {
    email.classList.add("is-invalid");
    email.classList.remove("is-valid");
    emailMsg.textContent = "Please enter a valid email.";
    isValid = false;
  } else {
    email.classList.add("is-valid");
    email.classList.remove("is-invalid");
  }

  // Phone Validation
  let phonePattern = /^[0-9]{10}$/;

  if (!phonePattern.test(phone.value.trim())) {
    phone.classList.add("is-invalid");
    phone.classList.remove("is-valid");
    phoneMsg.textContent = "Enter a valid 10-digit phone number.";
    isValid = false;
  } else {
    phone.classList.add("is-valid");
    phone.classList.remove("is-invalid");
  }

  // Final Result
  if (isValid) {
    result.innerHTML =
      '<div class="alert alert-success">Form Submitted Successfully!</div>';

    form.reset();

    document.querySelectorAll(".form-control").forEach((input) => {
      input.classList.remove("is-valid", "is-invalid");
    });
  } else {
    result.innerHTML =
      '<div class="alert alert-danger">Please correct the errors!</div>';
  }
});
