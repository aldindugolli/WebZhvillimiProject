// Code for the Contact page: check the form before sending

document.getElementById("contact-form").addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("msg").value.trim();
  var error = document.getElementById("form-error");

  // Check every field
  if (name == "" || email == "" || message == "") {
    error.textContent = "Please fill in all fields.";
    return;
  }

  if (name.length < 3) {
    error.textContent = "Name must have at least 3 letters.";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    error.textContent = "Please enter a valid email.";
    return;
  }

  if (message.length < 10) {
    error.textContent = "Message must have at least 10 characters.";
    return;
  }

  // Everything is OK
  error.textContent = "";
  showMessage("Thank you " + name + ", we will reply soon!");
  document.getElementById("contact-form").reset();
});
