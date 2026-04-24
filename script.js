// =============================================
//  RECIPE WEBSITE – script.js
//  Student project – Web Development
// =============================================

// ---- Base values (for 4 people) ----
const BASE_PEOPLE = 4;
const BASE_PREP = 15; // minutes
const BASE_COOK = 60; // minutes

// ---- Ingredients array of objects ----
// Each ingredient has: name, emoji, baseQty, unit, priceDZD, group
// group "left"  → Meat & Vegetables card
// group "right" → Canned Goods & Spices card
const ingredients = [
  // --- Left card: Meat & Vegetables ---
  {
    name: "Ground beef",
    emoji: "🥩",
    baseQty: 500,
    unit: "g",
    priceDZD: 2500,
    group: "left",
  },
  {
    name: "Onion",
    emoji: "🧅",
    baseQty: 1,
    unit: "large",
    priceDZD: 80,
    group: "left",
  },
  {
    name: "Garlic",
    emoji: "🧄",
    baseQty: 4,
    unit: "cloves",
    priceDZD: 60,
    group: "left",
  },
  {
    name: "Green bell pepper",
    emoji: "🫑",
    baseQty: 1,
    unit: "medium",
    priceDZD: 100,
    group: "left",
  },
  {
    name: "Spaghetti",
    emoji: "🍝",
    baseQty: 400,
    unit: "g",
    priceDZD: 200,
    group: "left",
  },

  // --- Right card: Canned Goods & Spices ---
  {
    name: "Canned diced tomatoes",
    emoji: "🥫",
    baseQty: 1,
    unit: "can (400g)",
    priceDZD: 250,
    group: "right",
  },
  {
    name: "Tomato sauce",
    emoji: "🥫",
    baseQty: 1,
    unit: "can (450g)",
    priceDZD: 220,
    group: "right",
  },
  {
    name: "Tomato paste",
    emoji: "🥫",
    baseQty: 2,
    unit: "tbsp",
    priceDZD: 50,
    group: "right",
  },
  {
    name: "Dried oregano",
    emoji: "🌿",
    baseQty: 2,
    unit: "tsp",
    priceDZD: 30,
    group: "right",
  },
  {
    name: "Dried basil",
    emoji: "🌿",
    baseQty: 2,
    unit: "tsp",
    priceDZD: 30,
    group: "right",
  },
  {
    name: "Salt & black pepper",
    emoji: "🧂",
    baseQty: 1,
    unit: "to taste",
    priceDZD: 10,
    group: "right",
  },
];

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
  var listLeft = document.getElementById("list-left");
  var listRight = document.getElementById("list-right");

  // Clear old content
  listLeft.innerHTML = "";
  listRight.innerHTML = "";

  // Loop through all ingredients and build list items
  for (var i = 0; i < ingredients.length; i++) {
    var item = ingredients[i];

    // Calculate new quantity and price using the scale formula
    var newQty = item.baseQty * scale;
    var newPrice = Math.round(item.priceDZD * scale);

    // Format quantity: show integer if whole number, else 1 decimal
    var qtyDisplay;
    if (newQty % 1 === 0) {
      qtyDisplay = newQty + " " + item.unit;
    } else {
      qtyDisplay = newQty.toFixed(1) + " " + item.unit;
    }

    // Build the list item HTML
    var li = document.createElement("li");
    li.innerHTML =
      '<span class="ingr-name">' +
      "<span>" +
      item.emoji +
      "</span>" +
      "<span>" +
      item.name +
      "</span>" +
      "</span>" +
      '<span class="ingr-right">' +
      '<span class="ingr-qty">' +
      qtyDisplay +
      "</span>" +
      '<span class="ingr-price">' +
      formatPrice(newPrice) +
      " DZD</span>" +
      "</span>";

    // Add to the correct card
    if (item.group === "left") {
      listLeft.appendChild(li);
    } else {
      listRight.appendChild(li);
    }
  }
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
