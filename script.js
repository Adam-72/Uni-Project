// =============================================
//  RECIPE WEBSITE – script.js
//  Student project – Web Development
// =============================================

// ---- Base values (for 4 people) ----
const BASE_PEOPLE = 4;
const BASE_PREP = 15; // minutes
const BASE_COOK = 60; // minutes
// Calculate the base total price (for 4 people)
var baseTotalPrice = 0;
for (var i = 0; i < ingredients.length; i++) {
  baseTotalPrice += ingredients[i].priceDZD;
}

// ---- Main update function ----
// Called when the user changes the number of people
function updateRecipe() {
  var input = document.getElementById("people-input");
  var nbPeople = parseInt(input.value);

  // Guard: if not a valid number, stop
  if (isNaN(nbPeople) || nbPeople < 1) return;

  // Calculate scale factor (formula from project sheet)
  var scale = nbPeople / BASE_PEOPLE;

  // ---- Update times ----
  var newPrep = Math.round(BASE_PREP * scale);
  var newCook = Math.round(BASE_COOK * scale);
  var newTotal = newPrep + newCook;

  document.getElementById("prep-time").textContent = newPrep + " min";
  document.getElementById("cook-time").textContent = newCook + " min";
  document.getElementById("total-time").textContent = newTotal + " min";

  // ---- Update total price ----
  var newTotalPrice = Math.round(baseTotalPrice * scale);
  document.getElementById("total-price").textContent =
    formatPrice(newTotalPrice) + " DZD";

  // ---- Update footer ----
  document.getElementById("footer-people").textContent = nbPeople;
  document.getElementById("footer-price").textContent =
    formatPrice(newTotalPrice) + " DZD";

  // ---- Re-render ingredient lists ----
  renderIngredients(scale);
}

// ---- Render ingredient lists ----
function renderIngredients(scale) {
  function set(idQty, idPrice, baseQty, unit, basePrice) {
    var qty = baseQty * scale;
    var price = Math.round(basePrice * scale);

    if (qty % 1 === 0) {
      qty = qty + " " + unit;
    } else {
      qty = qty.toFixed(1) + " " + unit;
    }

    document.getElementById(idQty).textContent = qty;
    document.getElementById(idPrice).textContent =
      "  " + formatPrice(price) + " DZD";
  }

  set("beef-qty", "beef-price", 500, "g", 2500);
  set("onion-qty", "onion-price", 1, "large", 80);
  set("garlic-qty", "garlic-price", 4, "cloves", 60);
  set("pepper-qty", "pepper-price", 1, "medium", 100);
  set("spaghetti-qty", "spaghetti-price", 400, "g", 200);

  set("tomatoes-qty", "tomatoes-price", 1, "can (400g)", 250);
  set("sauce-qty", "sauce-price", 1, "can (450g)", 220);
  set("paste-qty", "paste-price", 2, "tbsp", 50);
  set("oregano-qty", "oregano-price", 2, "tsp", 30);
  set("basil-qty", "basil-price", 2, "tsp", 30);
  set("salt-qty", "salt-price", 1, "to taste", 10);
}

// ---- Format number with comma separator (e.g. 7200 → "7,200") ----
function formatPrice(number) {
  return number.toLocaleString("en-US");
}

// ---- Dark / Light Theme Toggle ----
function toggleTheme() {
  var body = document.body;
  var btn = document.getElementById("theme-btn");

  if (body.classList.contains("dark-theme")) {
    // Switch to Light
    body.classList.remove("dark-theme");
    btn.textContent = "🌙 Dark";
  } else {
    // Switch to Dark
    body.classList.add("dark-theme");
    btn.textContent = "☀️ Light";
  }
}

// ---- Run on page load ----
// Initialize with default value of 4 people
updateRecipe();
