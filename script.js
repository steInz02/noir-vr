const form = document.getElementById("reservationForm");
const world = document.getElementById("world");
const worldLimit = document.getElementById("worldLimit");
const errorMessage = document.getElementById("errorMessage");
const confirmation = document.getElementById("confirmation");

const limits = { "The Void": 2, Eclipse: 4, Obsidian: 6 };
const dateInput = document.getElementById("date");
const today = new Date();
const minimumDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")].join("-");
dateInput.min = minimumDate;

world.addEventListener("change", () => {
  const selectedWorld = world.value;
  worldLimit.textContent = selectedWorld
    ? `Maximum of ${limits[selectedWorld]} guests for ${selectedWorld}.`
    : "Select a world to view its guest limit.";
});

document.querySelectorAll("[data-select-world]").forEach((link) => {
  link.addEventListener("click", () => {
    world.value = link.dataset.selectWorld;
    world.dispatchEvent(new Event("change"));
  });
});

form.addEventListener("input", () => {
  errorMessage.hidden = true;
  confirmation.hidden = true;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const selectedWorld = world.value;
  const date = dateInput.value;
  const time = document.getElementById("time").value;
  const guests = Number(document.getElementById("guests").value);

  errorMessage.hidden = true;
  confirmation.hidden = true;

  if (!fullName || !email || !selectedWorld || !date || !time) {
    showError("Please complete every field before continuing.");
    return;
  }
  if (date < minimumDate) {
    showError("Please choose today or a future date.");
    return;
  }
  if (!Number.isInteger(guests) || guests < 1) {
    showError("Enter a whole number of guests greater than zero.");
    return;
  }
  if (guests > limits[selectedWorld]) {
    showError(`${selectedWorld} accommodates a maximum of ${limits[selectedWorld]} guests. Reduce the guest count and submit again.`);
    return;
  }

  const formattedDate = new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric"
  });
  const accessCode = `NOIR-${Date.now().toString(36).slice(-6).toUpperCase()}`;
  document.getElementById("passName").textContent = fullName;
  document.getElementById("passWorld").textContent = selectedWorld;
  document.getElementById("passDate").textContent = formattedDate;
  document.getElementById("passTime").textContent = time;
  document.getElementById("passGuests").textContent = String(guests);
  document.getElementById("passCode").textContent = accessCode;
  confirmation.hidden = false;
  confirmation.scrollIntoView({ behavior: "smooth", block: "center" });
});

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  confirmation.hidden = true;
}
