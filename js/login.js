// Check the register form
function register() {
  let name = document.getElementById("reg-name").value;
  let email = document.getElementById("reg-email").value;
  let password = document.getElementById("reg-password").value;
  let confirm = document.getElementById("reg-confirm").value;
  let error = document.getElementById("reg-error");

  if (name == "" || email == "" || password == "" || confirm == "") {
    error.innerHTML = "Please fill in all fields.";
    return false;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    error.innerHTML = "Please write a valid email.";
    return false;
  }

  // Check if the password is strong
  if (password.length < 8) {
    error.innerHTML = "Password must have at least 8 characters.";
    return false;
  }
  if (!/[A-Z]/.test(password)) {
    error.innerHTML = "Password must have at least one capital letter.";
    return false;
  }
  if (!/[0-9]/.test(password)) {
    error.innerHTML = "Password must have at least one number.";
    return false;
  }
  if (!/[!@#$%^&*.,?_-]/.test(password)) {
    error.innerHTML = "Password must have at least one symbol (!@#$%...).";
    return false;
  }

  if (password != confirm) {
    error.innerHTML = "Passwords do not match.";
    return false;
  }

  // Save the user
  let user = { name: name, email: email, password: password };
  localStorage.setItem("user", JSON.stringify(user));

  error.innerHTML = "";
  alert("Account created! Now you can log in.");
  document.getElementById("register-form").reset();
  return false;
}

// Check the login form
function login() {
  let email = document.getElementById("login-email").value;
  let password = document.getElementById("login-password").value;
  let error = document.getElementById("login-error");

  if (email == "" || password == "") {
    error.innerHTML = "Please fill in all fields.";
    return false;
  }

  let user = JSON.parse(localStorage.getItem("user"));

  if (user == null || user.email != email || user.password != password) {
    error.innerHTML = "Wrong email or password.";
    return false;
  }

  alert("Welcome back, " + user.name + "!");
  window.location.href = "index.html";
  return false;
}
