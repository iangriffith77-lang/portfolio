// 1. The score ranges, lowest first. Each one runs up to the next one's min.
const ranges = [
  { label: "Poor", min: 300 },
  { label: "Fair", min: 580 },
  { label: "Good", min: 670 },
  { label: "Very Good", min: 740 },
  { label: "Exceptional", min: 800 }
];
const lowest = 300;
const highest = 850;

// 2. A score goes in, its label comes back
function creditLabel(score) {
  let label = "";
  ranges.forEach(function (r) {
    if (score >= r.min) label = r.label;
  });
  return label;
}

// 3. Draw the scale: each range is as wide as the scores it covers
const scale = document.querySelector("#ranges");
ranges.forEach(function (r, i) {
  const next = i + 1 < ranges.length ? ranges[i + 1].min : highest;
  const part = document.createElement("div");
  part.style.flex = (next - r.min) + " 1 0";
  part.dataset.label = r.label;
  part.textContent = r.min;
  scale.appendChild(part);
});
const pin = document.createElement("div");
pin.className = "pin";
pin.hidden = true;
scale.appendChild(pin);

// 4. Update the rating as the user types
const scoreBox = document.getElementById("score");
const rating = document.getElementById("rating");

function showLabel() {
  const score = Number(scoreBox.value);
  const inRange = score >= lowest && score <= highest;
  const label = inRange ? creditLabel(score) : "";

  if (scoreBox.value === "") {
    rating.textContent = "";
  } else if (inRange) {
    rating.textContent = label;
  } else {
    rating.textContent = "Scores run from 300 to 850";
  }

  pin.hidden = !inRange;
  pin.style.left = ((score - lowest) / (highest - lowest)) * 100 + "%";
  scale.querySelectorAll("[data-label]").forEach(function (part) {
    part.classList.toggle("on", part.dataset.label === label);
  });
}
scoreBox.addEventListener("input", showLabel);

// 5. The five score factors. drawBars is in the site's main script.js.
const factors = [
  { name: "Payment history", percent: 35 },
  { name: "Amounts owed", percent: 30 },
  { name: "Length of credit history", percent: 15 },
  { name: "Credit mix", percent: 10 },
  { name: "New credit", percent: 10 }
];
drawBars(document.querySelector("#factors"), factors.map(function (f) {
  return { name: f.name, value: f.percent, text: f.percent + "%" };
}));

// 6. The calculator: a, op and b go in, the answer comes back
function calculate(a, op, b) {
  if (op === "+") {
    return a + b;
  } else if (op === "-") {
    return a - b;
  } else if (op === "*") {
    return a * b;
  } else {
    return a / b;
  }
}

document.getElementById("calc-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const a = Number(document.getElementById("a").value);
  const b = Number(document.getElementById("b").value);
  const op = document.getElementById("op").value;
  const result = document.getElementById("result");

  if (op === "/" && b === 0) {
    result.textContent = "You cannot divide by zero";
  } else {
    // Round away tiny errors, so 0.1 + 0.2 shows 0.3
    result.textContent = Number(calculate(a, op, b).toPrecision(12)).toLocaleString("en-US", { maximumFractionDigits: 10 });
  }
});
