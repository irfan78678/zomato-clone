  function togglePassword() {
      let passField = document.getElementById("password");
      if (passField.type === "password") {
        passField.type = "text";
      } else {
        passField.type = "password";
      }
    }

    // Login function
    function loginUser(event) {
      event.preventDefault();

      let username = document.getElementById("username").value;
      let password = document.getElementById("password").value;
      let errorMsg = document.getElementById("errorMsg");

      let savedUser = JSON.parse(localStorage.getItem("userData"));

      if (savedUser && username === savedUser.username && password === savedUser.password) {
        localStorage.setItem("username", username);
        window.location.href = "homee.html";
      } else {
        errorMsg.textContent = "Invalid Username or Password!";
      }
    }