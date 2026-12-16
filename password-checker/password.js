const passwordBox = document.getElementById("password");
const strength = document.getElementById("strength");
const advice = document.getElementById("advice");
const meter = document.getElementById("meter");
const showButton = document.getElementById("show");

// Words that attackers try first. Add more here.
const commonWords = [
  "password", "passwort", "letmein", "welcome", "qwertyuiop", "qwerty", "asdfgh", "zxcvbn",
  "iloveyou", "football", "baseball", "basketball", "sunshine", "princess", "dragon", "monkey",
  "shadow", "master", "admin", "login", "superman", "batman", "trustno", "whatever", "secret",
  "summer", "winter", "spring", "autumn", "texas", "bobcat", "hello", "love", "user", "test"
];

// Swap look-alike characters back to letters, so "p@ssw0rd" becomes "password"
function undoSwaps(text) {
  const swaps = { "@": "a", "4": "a", "3": "e", "1": "i", "!": "i", "0": "o", "$": "s", "5": "s", "7": "t" };
  return text.split("").map(function (letter) { return swaps[letter] || letter; }).join("");
}

// Count the characters that are hard to guess
function checkPassword(password) {
  const lower = password.toLowerCase();
  const plain = undoSwaps(lower);
  const easy = new Array(password.length).fill(false); // true = easy to guess
  let foundWord = false;
  let foundPattern = false;

  // 1. Common words, with or without the swaps
  commonWords.forEach(function (word) {
    [lower, plain].forEach(function (text) {
      let start = text.indexOf(word);
      while (start !== -1) {
        easy.fill(true, start, start + word.length);
        foundWord = true;
        start = text.indexOf(word, start + 1);
      }
    });
  });

  // 2. Three or more in a row that repeat (aaa), go up (123) or go down (321)
  for (let i = 2; i < lower.length; i++) {
    const stepOne = lower.charCodeAt(i - 1) - lower.charCodeAt(i - 2);
    const stepTwo = lower.charCodeAt(i) - lower.charCodeAt(i - 1);
    if (stepOne === stepTwo && Math.abs(stepOne) <= 1) {
      easy.fill(true, i - 2, i + 1);
      foundPattern = true;
    }
  }

  // 3. The same few characters over and over (abababab)
  const hard = easy.filter(function (isEasy) { return !isEasy; }).length;
  const different = new Set(lower).size;
  const count = Math.min(hard, different * 2);
  if (count < hard) foundPattern = true;

  return { count: count, foundWord: foundWord, foundPattern: foundPattern, hasNumber: /[0-9]/.test(password) };
}

// Every time the user types, check the password again
passwordBox.addEventListener("input", function () {
  const password = passwordBox.value;
  if (password === "") {
    strength.textContent = "Waiting for a password";
    advice.textContent = "Type one above to check it.";
    meter.style.width = "0";
    return;
  }

  const result = checkPassword(password);

  if (result.count >= 16 || (result.count >= 12 && result.hasNumber)) {
    strength.textContent = "Strong";
  } else if (result.count >= 8) {
    strength.textContent = "OK";
  } else {
    strength.textContent = "Weak";
  }

  // Tell them the most useful thing to fix
  if (strength.textContent === "Strong") {
    advice.textContent = "Use it on one account only, and keep it in a password manager.";
  } else if (result.foundWord) {
    advice.textContent = "It contains a common word, which attackers try first. Use words that do not go together.";
  } else if (result.foundPattern) {
    advice.textContent = "It repeats or follows a pattern. Mix it up.";
  } else {
    advice.textContent = "Make it longer. Four unrelated words work well.";
  }
  meter.style.width = Math.min(result.count / 16, 1) * 100 + "%";
});

showButton.addEventListener("click", function () {
  const show = passwordBox.type === "password";
  passwordBox.type = show ? "text" : "password";
  showButton.textContent = show ? "Hide" : "Show";
  showButton.setAttribute("aria-pressed", show);
});
