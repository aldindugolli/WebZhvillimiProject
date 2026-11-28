// Check the contact form
function sendMessage() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name == "" || email == "" || message == "") {
    alert("Please fill in all fields.");
    return false;
  }

  if (!email.includes("@")) {
    alert("Please write a correct email.");
    return false;
  }

  alert("Thank you " + name + "! Your message was sent.");
  return true;
}
