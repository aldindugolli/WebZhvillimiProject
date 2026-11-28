// Check the contact form
function sendMessage() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let subject = document.getElementById("subject").value;
  let message = document.getElementById("message").value;
  let error = document.getElementById("error");

  if (name == "" || email == "" || subject == "" || message == "") {
    error.innerHTML = "Please fill in all fields.";
    return false;
  }

  if (!isEmailValid(email)) {
    error.innerHTML = "Please write a valid email.";
    return false;
  }

  error.innerHTML = "";
  alert("Thank you " + name + "! Your message was sent.");
  document.getElementById("contact-form").reset();
  return false;
}

// Email must look like: text@text.text
function isEmailValid(email) {
  let pattern = /^\S+@\S+\.\S+$/;
  return pattern.test(email);
}
