// Reads the controls, walks down the tree, and shows the path it took.
const person = document.querySelector("#person");

function readPerson() {
  const region = document.querySelector("#region").value;
  return {
    age: Number(document.querySelector("#age").value),
    bmi: Number(document.querySelector("#bmi").value),
    children: Number(document.querySelector("#children").value),
    isSmoker: Number(person.elements.isSmoker.value),
    isMale: Number(person.elements.isMale.value),
    isNorthwest: region === "northwest" ? 1 : 0
  };
}

// Turns one tree question into a plain sentence
function explain(step, wentHigh) {
  if (step.ask === "isSmoker") return wentHigh ? "Smoker" : "Not a smoker";
  if (step.ask === "isMale") return wentHigh ? "Male" : "Female";
  if (step.ask === "isNorthwest") return wentHigh ? "Lives in the Northwest" : "Does not live in the Northwest";
  if (step.ask === "bmi") return wentHigh ? "BMI over " + step.limit : "BMI of " + step.limit + " or less";

  // Age and children are whole numbers, so 46.5 means "46 or younger"
  const limit = Math.floor(step.limit);
  if (step.ask === "age") return wentHigh ? "Older than " + limit : limit + " or younger";
  if (limit === 0) return wentHigh ? "Has children" : "No children";
  return wentHigh ? "More than " + limit + " child" : limit + " child or none";
}

// Start at the top and keep going until we reach a number
function predict(values) {
  let step = tree;
  const path = [];
  while (typeof step === "object") {
    const wentHigh = values[step.ask] > step.limit;
    path.push(explain(step, wentHigh));
    step = wentHigh ? step.high : step.low;
  }
  return { charges: step, path: path };
}

function update() {
  const values = readPerson();
  ["age", "bmi", "children"].forEach(function (id) {
    document.querySelector("#" + id + "-out").textContent = values[id];
  });

  const answer = predict(values);
  document.querySelector("#prediction").textContent = "$" + Math.round(answer.charges).toLocaleString("en-US");

  const pathList = document.querySelector("#path");
  pathList.textContent = "";
  answer.path.forEach(function (text) {
    const li = document.createElement("li");
    li.textContent = text;
    pathList.appendChild(li);
  });
}

person.addEventListener("input", update);
person.addEventListener("submit", function (event) { event.preventDefault(); });
update();
