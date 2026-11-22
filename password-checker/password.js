// Find the password box and the empty line for the result
const passwordBox = document.getElementById("password");
const strength = document.getElementById("strength");

// Every time the user types, check the password again
passwordBox.addEventListener("input", function () {
  const password = passwordBox.value;
  // /[0-9]/.test() is true if the password has at least one number
  const hasNumber = /[0-9]/.test(password);

  if (password.length >= 12 && hasNumber) {
    strength.textContent = "Strong";
  } else if (password.length >= 8) {
    strength.textContent = "OK: try 12 or more characters with a number";
  } else {
    strength.textContent = "Weak: use at least 8 characters";
  }
});
