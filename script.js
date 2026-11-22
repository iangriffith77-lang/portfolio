// Checklist 2: the array. Replace the sample data with 4 or more items of your own.
const skills = ["HTML", "CSS", "JavaScript", "Excel", "Cyber security analysis"];

// Checklist 4: querySelector finds the empty <ul id="list">. The # means id, as in CSS.
const list = document.querySelector("#list");

// The list is only on the home page, so only build it if it is there.
if (list) {
  // Checklist 3: forEach runs this function once for each item.
  skills.forEach(function (skill) {
    // Checklist 4: createElement makes a new, empty <li>. It is NOT on the page yet.
    const li = document.createElement("li");
    // textContent puts the item's words inside the new <li>.
    li.textContent = skill;
    // appendChild adds the <li> to the end of the list. NOW it shows on the page.
    list.appendChild(li);
  });

  // Checklist 5: getElementById finds the empty <p id="count">. It takes the id with no #.
  const count = document.getElementById("count");
  // textContent writes the sentence. skills.length counts the items.
  count.textContent = "I have " + skills.length + " skills.";
}

const darkBtn = document.querySelector("#dark-btn");

darkBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});

// Contact form: only on the contact page.
const form = document.querySelector("#contact-form");

if (form) {
  form.addEventListener("submit", function (event) {
    // Stop the page from reloading. There is no server to send to.
    event.preventDefault();

    const message = document.querySelector("#message");
    const formMessage = document.querySelector("#form-message");

    // My rule: the message needs at least 20 characters.
    if (message.value.trim().length < 20) {
      formMessage.textContent = "Please write at least 20 characters.";
    } else {
      formMessage.textContent = "Thank you! Your message was sent.";
      form.reset();
    }
  });
}
