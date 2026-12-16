// ================================================================
// TO DO: put my email address between the quotes.
// The contact form needs it. Example: "name@example.com"
const myEmail = "";
// ================================================================

// ---------- Dark mode (every page) ----------
// The short script in each page's <head> turns dark mode on before the
// page shows. This part runs the button and remembers the choice.
const darkBtn = document.querySelector("#dark-btn");
const root = document.documentElement;

function labelDarkButton() {
  darkBtn.textContent = root.classList.contains("dark") ? "Light mode" : "Dark mode";
}
labelDarkButton();

darkBtn.addEventListener("click", function () {
  root.classList.toggle("dark");
  labelDarkButton();
  try {
    localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
  } catch (error) {
    // Some private windows block storage. The button still works.
  }
});

// ---------- Skills list (home page) ----------
// Each skill says where I used it. Add a line here to add a skill.
const skills = [
  { name: "Cybersecurity analysis", where: "Internships at Oracle and Hunting PLC" },
  { name: "Python", where: "pandas, scikit-learn and statsmodels in the insurance cost project" },
  { name: "Machine learning", where: "Regression, nearest neighbors, decision trees and a neural network, compared on the same data" },
  { name: "JavaScript", where: "The password checker, the credit score checker and the insurance cost predictor" },
  { name: "HTML and CSS", where: "Every page of this site" },
  { name: "Excel", where: "Intermediate" }
];

const list = document.querySelector("#list");
if (list) {
  skills.forEach(function (skill) {
    const li = document.createElement("li");
    const name = document.createElement("strong");
    const where = document.createElement("span");
    name.textContent = skill.name;
    where.textContent = skill.where;
    li.append(name, where);
    list.appendChild(li);
  });
}

// ---------- Bar charts ----------
// Fills a list with one bar per item. items: [{ name, value, text }]
function drawBars(target, items, bestName) {
  const biggest = Math.max(...items.map(function (item) { return item.value; }));
  items.forEach(function (item) {
    const li = document.createElement("li");
    if (item.name === bestName) li.className = "best";
    li.innerHTML = '<span class="name"></span><span class="value"></span><span class="track"><span class="fill"></span></span>';
    li.querySelector(".name").textContent = item.name;
    li.querySelector(".value").textContent = item.text;
    li.querySelector(".fill").style.width = (item.value / biggest) * 100 + "%";
    target.appendChild(li);
  });
}

// Validation MSE for each model, from section 13 of the final report.
// The square root of the MSE (RMSE) puts the error back in dollars.
const models = [
  { name: "Decision tree", mse: 21493050 },
  { name: "K-nearest neighbors", mse: 31577334 },
  { name: "Linear regression", mse: 37648986 },
  { name: "Linear regression, fewer variables", mse: 37765168 },
  { name: "Gradient descent", mse: 37998927 },
  { name: "Ensemble of three models", mse: 39025613 },
  { name: "Neural network", mse: 128303019 }
];

const modelChart = document.querySelector("#model-chart");
if (modelChart) {
  const bars = models.map(function (model) {
    const error = Math.sqrt(model.mse);
    return { name: model.name, value: error, text: "$" + Math.round(error).toLocaleString("en-US") };
  });
  drawBars(modelChart, bars, "Decision tree");
}

// ---------- Contact form ----------
// This site has no server, so the form opens the visitor's own email app
// with the message filled in. They press send there.
const form = document.querySelector("#contact-form");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.querySelector("#name").value.trim();
    const message = document.querySelector("#message").value.trim();
    const formMessage = document.querySelector("#form-message");

    if (message.length < 20) {
      formMessage.textContent = "Write at least 20 characters. You have " + message.length + " so far.";
    } else if (myEmail === "") {
      formMessage.textContent = "This form is not connected yet, so your message was not sent.";
    } else {
      const subject = encodeURIComponent("Message from " + name);
      const body = encodeURIComponent(message + "\n\n" + name);
      window.location.href = "mailto:" + myEmail + "?subject=" + subject + "&body=" + body;
      formMessage.textContent = "Your email app should open with the message ready. Press send there.";
    }
  });
}
