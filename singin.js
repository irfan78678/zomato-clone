// Save new user
function registerUser(event) {
  event.preventDefault();

  let user = {
    username: document.getElementById("username").value,
    password: document.getElementById("password").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    city: document.getElementById("city").value
  };

  // Save user in localStorage
  localStorage.setItem("userData", JSON.stringify(user));

  document.getElementById("successMsg").textContent = "Account created successfully! ";

  // Redirect to login page after 2s
  setTimeout(() => {
    window.location.href = "homee.html";
  }, 2000);
}

// Login existing user
function loginUser(event) {
  event.preventDefault();

  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let errorMsg = document.getElementById("errorMsg");

  let savedUser = JSON.parse(localStorage.getItem("userData"));

  if (savedUser && username === savedUser.username && password === savedUser.password) {
    localStorage.setItem("username", username);
    window.location.href = "welcome.html";
  } else {
    errorMsg.textContent = "Invalid Username or Password!";
  }
}
