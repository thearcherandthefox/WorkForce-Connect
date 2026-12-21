
// =====================================
// WOMENRISE - WORKFORCE CONNECT
// =====================================

// Business ideas based on skills
const ideaSuggestions = {
  tailoring: "Start a tailoring service, clothing alterations or a custom stitching business.",
  cooking: "Start a homemade food, snacks, catering or baking business.",
  crafts: "Sell handmade jewellery, decorations, gifts or craft products.",
  beauty: "Offer home-based beauty, makeup or grooming services.",
  teaching: "Start tuition classes or online learning sessions.",
  other: "Turn your special skills into a service or small business."
};

// Get saved businesses
function getBusinesses() {
  try {
    return JSON.parse(localStorage.getItem("womenRiseBusinesses")) || [];
  } catch (error) {
    return [];
  }
}

// Save businesses
function saveBusinesses(businesses) {
  localStorage.setItem("womenRiseBusinesses", JSON.stringify(businesses));
}

// Prevent HTML injection when displaying user input
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// Suggest a business idea
function suggestIdea() {
  const skill = document.getElementById("skill").value;
  const idea = document.getElementById("idea");

  if (!skill) {
    idea.textContent = "Please select a skill first!";
    return;
  }

  idea.textContent = ideaSuggestions[skill] || ideaSuggestions.other;
}

// Create WhatsApp link
function whatsappLink(phone, message) {
  let number = String(phone).replace(/\D/g, "");

  // Add India's country code for 10-digit numbers
  if (number.length === 10) {
    number = "91" + number;
  }

  return "https://wa.me/" + number +
    "?text=" + encodeURIComponent(message);
}

// Create a new business profile
document.getElementById("businessForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const business = {
    id: Date.now().toString(),
    owner: document.getElementById("owner").value.trim(),
    business: document.getElementById("business").value.trim(),
    category: document.getElementById("category").value,
    description: document.getElementById("description").value.trim(),
    price: document.getElementById("price").value,
    area: document.getElementById("area").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    lookingFor: document.getElementById("lookingFor").value,
    supportNeeded: document.getElementById("supportNeeded").value
  };

  const businesses = getBusinesses();
  businesses.push(business);
  saveBusinesses(businesses);

  document.getElementById("message").textContent =
    "Your business profile has been created successfully! 🌸";

  this.reset();

  renderBusinesses();
});

// Display business profiles
function renderBusinesses() {
  const businessList = document.getElementById("businessList");
  const businesses = getBusinesses();

  if (businesses.length === 0) {
    businessList.innerHTML =
      "<p>No businesses listed yet. Be the first to create one! 🌸</p>";
    return;
  }

  businessList.innerHTML = businesses.map((b, index) => {
    const message = "Hello! I found your business on WomenRise. I would like to know more.";

    let actions = `
      <a href="${whatsappLink(b.phone, message)}" target="_blank" rel="noopener">
        <button type="button">Contact Owner</button>
      </a>
    `;

    if (b.lookingFor === "Yes") {
      actions += `
        <a href="${whatsappLink(b.phone, "Hello! I am interested in joining your business team.")}" target="_blank" rel="noopener">
          <button type="button">Join This Business</button>
        </a>
      `;
    }

    if (b.lookingFor === "Partners") {
      actions += `
        <a href="${whatsappLink(b.phone, "Hello! I am interested in becoming your business partner.")}" target="_blank" rel="noopener">
          <button type="button">Find a Partner</button>
        </a>
      `;
    }

    if (b.supportNeeded !== "None") {
      actions += `
        <a href="${whatsappLink(b.phone, "Hello! I may be able to support your business with " + b.supportNeeded + ".")}" target="_blank" rel="noopener">
          <button type="button">Offer Support</button>
        </a>
      `;
    }

    return `
      <div class="card business-card">
        <h3>${escapeHTML(b.business)}</h3>

        <p><b>Owner:</b> ${escapeHTML(b.owner)}</p>
        <p><b>Category:</b> ${escapeHTML(b.category)}</p>
        <p>${escapeHTML(b.description)}</p>
        <p><b>Starting Price:</b> ₹${escapeHTML(b.price)}</p>
        <p><b>Location:</b> ${escapeHTML(b.area)}</p>
        <p><b>Looking for:</b> ${escapeHTML(b.lookingFor)}</p>
        <p><b>Support needed:</b> ${escapeHTML(b.supportNeeded)}</p>

        <div class="business-actions">
          ${actions}
          <button type="button" class="secondary"
            onclick="deleteBusiness('${escapeHTML(b.id || index)}')">
            Delete Profile
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// Delete a business profile
function deleteBusiness(id) {
  const businesses = getBusinesses();

  const updatedBusinesses = businesses.filter((business, index) => {
    return String(business.id || index) !== String(id);
  });

  saveBusinesses(updatedBusinesses);
  renderBusinesses();
}

// Display saved profiles when page opens
renderBusinesses();
