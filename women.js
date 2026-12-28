
// =====================================
// WOMENRISE - BILINGUAL SUPABASE VERSION
// =====================================

const womenDB = window.supabaseClient;

let womenLanguage = localStorage.getItem("wc-language") || "en";

const translations = {
  en: {
    languageButton: "தமிழ்",
    loading: "Loading women-led businesses...",
    loadError: "Could not load businesses. Please refresh and try again.",
    empty: "No businesses listed yet. Be the first to create one! 🌸",
    selectSkill: "Please select a skill first!",
    creating: "Creating profile...",
    createButton: "Create My Business Profile",
    success: "Your business profile has been created successfully! 🌸",
    saveError: "Could not create profile. Please try again.",
    databaseError: "Database connection not available.",
    generalError: "Something went wrong. Please try again.",
    contact: "Contact Owner",
    join: "Join This Business",
    partner: "Find a Partner",
    support: "Offer Support",
    owner: "Owner",
    category: "Category",
    price: "Starting Price",
    location: "Location",
    looking: "Looking for",
    supportNeeded: "Support needed",
    noSupport: "None",
    no: "No, not currently",
    yes: "Yes, I need team members",
    partners: "I want business partners",
    marketing: "Marketing and customers",
    funding: "Funding information",
    training: "Business training",
    equipment: "Equipment and materials",
    guidance: "Business guidance",
    food: "Food and Baking",
    tailoringCategory: "Tailoring and Clothing",
    handmade: "Handmade Products",
    beautyCategory: "Beauty Services",
    teachingCategory: "Teaching",
    other: "Other Services",

careerTitle: "Explore Career Opportunities",
jobLoading: "Loading job opportunities...",
jobEmpty: "No job opportunities available yet.",
jobError: "Could not load jobs. Please try again.",
apply: "Apply Now",
experience: "Experience",
salary: "Salary",
  },

  ta: {
    languageButton: "English",
    loading: "பெண்களின் தொழில்கள் ஏற்றப்படுகின்றன...",
    loadError: "தொழில்களை ஏற்ற முடியவில்லை. மீண்டும் புதுப்பிக்கவும்.",
    empty: "இதுவரை தொழில்கள் எதுவும் இல்லை. முதலில் உங்கள் தொழிலைப் பதிவு செய்யுங்கள்! 🌸",
    selectSkill: "முதலில் ஒரு திறமையைத் தேர்ந்தெடுக்கவும்!",
    creating: "சுயவிவரம் உருவாக்கப்படுகிறது...",
    createButton: "எனது தொழில் சுயவிவரத்தை உருவாக்கவும்",
    success: "உங்கள் தொழில் சுயவிவரம் வெற்றிகரமாக உருவாக்கப்பட்டது! 🌸",
    saveError: "சுயவிவரத்தை உருவாக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    databaseError: "தரவுத்தள இணைப்பு கிடைக்கவில்லை.",
    generalError: "ஏதோ தவறு ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.",
    contact: "உரிமையாளரைத் தொடர்புகொள்ளவும்",
    join: "இந்தத் தொழிலில் இணையுங்கள்",
    partner: "கூட்டாளியாக இணையுங்கள்",
    support: "ஆதரவு வழங்குங்கள்",
    owner: "உரிமையாளர்",
    category: "வகை",
    price: "தொடக்க விலை",
    location: "இடம்",
    looking: "தேவை",
    supportNeeded: "தேவையான ஆதரவு",
    noSupport: "தேவையில்லை",
    no: "இல்லை, தற்போது தேவையில்லை",
    yes: "ஆம், குழு உறுப்பினர்கள் தேவை",
    partners: "தொழில் கூட்டாளர்கள் தேவை",
    marketing: "சந்தைப்படுத்தல் மற்றும் வாடிக்கையாளர்கள்",
    funding: "நிதி உதவி பற்றிய தகவல்",
    training: "தொழில் பயிற்சி",
    equipment: "உபகரணங்கள் மற்றும் பொருட்கள்",
    guidance: "தொழில் வழிகாட்டுதல்",
    food: "உணவு மற்றும் பேக்கிங்",
    tailoringCategory: "தையல் மற்றும் ஆடைகள்",
    handmade: "கைவினைப் பொருட்கள்",
    beautyCategory: "அழகுப் பராமரிப்பு சேவைகள்",
    teachingCategory: "கற்பித்தல்",
    other: "மற்ற சேவைகள்",

careerTitle: "வேலை வாய்ப்புகளைக் கண்டறியுங்கள்",
jobLoading: "வேலை வாய்ப்புகள் ஏற்றப்படுகின்றன...",
jobEmpty: "தற்போது வேலை வாய்ப்புகள் இல்லை.",
jobError: "வேலை வாய்ப்புகளை ஏற்ற முடியவில்லை.",
apply: "இப்போதே விண்ணப்பிக்கவும்",
experience: "அனுபவம்",
salary: "சம்பளம்",
  }
};


// =====================================
// BUSINESS IDEA SUGGESTIONS
// =====================================

const ideaSuggestions = {
  tailoring: {
    en: "Start a tailoring service, clothing alterations or a custom stitching business.",
    ta: "தையல் சேவை, ஆடை திருத்தம் அல்லது விருப்பத்திற்கேற்ற ஆடை தைக்கும் தொழிலைத் தொடங்கலாம்."
  },
  cooking: {
    en: "Start a homemade food, snacks, catering or baking business.",
    ta: "வீட்டில் தயாரிக்கும் உணவு, தின்பண்டங்கள், கேட்டரிங் அல்லது பேக்கிங் தொழிலைத் தொடங்கலாம்."
  },
  crafts: {
    en: "Sell handmade jewellery, decorations, gifts or craft products.",
    ta: "கையால் செய்த நகைகள், அலங்காரப் பொருட்கள், பரிசுகள் அல்லது கைவினைப் பொருட்களை விற்கலாம்."
  },
  beauty: {
    en: "Offer home-based beauty, makeup or grooming services.",
    ta: "வீட்டிலிருந்தே அழகு, மேக்கப் அல்லது பராமரிப்பு சேவைகளை வழங்கலாம்."
  },
  teaching: {
    en: "Start tuition classes or online learning sessions.",
    ta: "டியூஷன் வகுப்புகள் அல்லது இணையவழிக் கற்றல் வகுப்புகளைத் தொடங்கலாம்."
  },
  other: {
    en: "Turn your special skills into a service or small business.",
    ta: "உங்கள் தனித்துவமான திறமைகளை ஒரு சேவையாக அல்லது சிறு தொழிலாக மாற்றலாம்."
  }
};


// =====================================
// LANGUAGE SYSTEM
// =====================================

function applyWomenLanguage() {
  const language = womenLanguage;

  document.documentElement.lang = language;

  document.querySelectorAll("[data-en][data-ta]").forEach(element => {
    element.textContent = element.dataset[language];
  });

  document.querySelectorAll("[data-placeholder-en][data-placeholder-ta]").forEach(element => {
    element.placeholder = element.dataset[
      language === "ta" ? "placeholderTa" : "placeholderEn"
    ];
  });

  document.querySelectorAll("option[data-en][data-ta]").forEach(option => {
    option.textContent = option.dataset[language];
  });

  const languageButton = document.getElementById("languageButton");

  if (languageButton) {
    languageButton.textContent = translations[language].languageButton;
  }

  localStorage.setItem("wc-language", language);

  // Refresh dynamic business directory in the selected language
  renderBusinesses();
  
async function renderWomenJobs() {
  const jobList = document.getElementById("womenJobs");

  if (!jobList) return;

  jobList.innerHTML = `<p>${t("jobLoading")}</p>`;

  const jobs = await getWomenJobs();

  if (jobs === null) {
    jobList.innerHTML = `<p>${t("jobError")}</p>`;
    return;
  }

  if (jobs.length === 0) {
    jobList.innerHTML = `<p>${t("jobEmpty")}</p>`;
    return;
  }

  jobList.innerHTML = jobs.map(job => {
    const message = womenLanguage === "ta"
      ? `வணக்கம்! WomenRise-இல் ${job.title} வேலை வாய்ப்பைப் பார்த்தேன். விண்ணப்பிக்க விரும்புகிறேன்.`
      : `Hello! I found the ${job.title} job at ${job.company} on WomenRise. I would like to apply.`;

    return `
      <div class="card business-card">
        <h3>${escapeHTML(job.title)}</h3>

        <p><b>Company:</b> ${escapeHTML(job.company)}</p>
        <p><b>Location:</b> ${escapeHTML(job.place)}</p>
        <p><b>Skill:</b> ${escapeHTML(job.skill)}</p>
        <p><b>Pay:</b> ${escapeHTML(job.pay)}</p>
        <p><b>Experience:</b> ${escapeHTML(job.required_experience)}</p>
        <p><b>Availability:</b> ${escapeHTML(job.availability)}</p>
        <p>${escapeHTML(job.details)}</p>

        <a href="${whatsappLink(job.phone, message)}"
           target="_blank" rel="noopener">
          <button type="button">${t("apply")}</button>
        </a>
      </div>
    `;
  }).join("");
}

}


function toggleWomenLanguage() {
  womenLanguage = womenLanguage === "en" ? "ta" : "en";
  applyWomenLanguage();
}


// =====================================
// HELPER FUNCTIONS
// =====================================

function t(key) {
  return translations[womenLanguage][key] ||
    translations.en[key] ||
    key;
}


function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}


function whatsappLink(phone, message) {
  let number = String(phone ?? "").replace(/\D/g, "");

  if (number.length === 10) {
    number = "91" + number;
  }

  return "https://wa.me/" + number +
    "?text=" + encodeURIComponent(message);
}


function translateDatabaseValue(value) {
  const map = {
    "No": t("no"),
    "Yes": t("yes"),
    "Partners": t("partners"),
    "None": t("noSupport"),
    "Marketing": t("marketing"),
    "Funding": t("funding"),
    "Training": t("training"),
    "Equipment": t("equipment"),
    "Guidance": t("guidance"),
    "Food and Baking": t("food"),
    "Tailoring and Clothing": t("tailoringCategory"),
    "Handmade Products": t("handmade"),
    "Beauty Services": t("beautyCategory"),
    "Teaching": t("teachingCategory"),
    "Other Services": t("other")
  };

  return map[value] || escapeHTML(value);
}


// =====================================
// BUSINESS IDEA SUGGESTIONS
// =====================================

function suggestIdea() {
  const skill = document.getElementById("skill").value;
  const ideaElement = document.getElementById("idea");

  if (!skill) {
    ideaElement.textContent = t("selectSkill");
    return;
  }

  const suggestion = ideaSuggestions[skill] || ideaSuggestions.other;

  ideaElement.textContent = suggestion[womenLanguage];
}

window.suggestIdea = suggestIdea;


// =====================================
// GET BUSINESSES FROM SUPABASE
// =====================================

async function getBusinesses() {
  if (!womenDB) {
    console.error("WomenRise: Supabase client not found.");
    return null;
  }

  try {
    const { data, error } = await womenDB
      .from("women_businesses")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading businesses:", error);
      return null;
    }

    return data || [];

  } catch (error) {
    console.error("Database loading failed:", error);
    return null;
  }
}

// =====================================
// GET JOBS FROM WORKFORCE CONNECT
// =====================================

async function getWomenJobs() {
  if (!womenDB) return null;

  try {
    const { data, error } = await womenDB
      .from("jobs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("WomenRise job loading error:", error);
      return null;
    }

    return data || [];

  } catch (error) {
    console.error("Could not fetch jobs:", error);
    return null;
  }
}


// =====================================
// DISPLAY CAREER OPPORTUNITIES
// =====================================

async function renderWomenJobs() {
  const jobList = document.getElementById("womenJobs");

  if (!jobList) return;

  jobList.innerHTML = `<p>${t("jobLoading")}</p>`;

  const jobs = await getWomenJobs();

  if (jobs === null) {
    jobList.innerHTML = `<p>${t("jobError")}</p>`;
    return;
  }

  if (jobs.length === 0) {
    jobList.innerHTML = `<p>${t("jobEmpty")}</p>`;
    return;
  }

  jobList.innerHTML = jobs.map(job => `
    <div class="card business-card">

      <h3>${escapeHTML(job.title || job.job_title || "Job Opportunity")}</h3>

      <p><b>${t("location")}:</b>
        ${escapeHTML(job.location || job.place || "Not specified")}
      </p>

      <p><b>${t("experience")}:</b>
        ${escapeHTML(job.required_experience ?? job.experience ?? "Not specified")}
      </p>

      <p>${escapeHTML(job.description || "")}</p>

    </div>
  `).join("");
}
// =====================================
// REGISTER A BUSINESS
// =====================================

async function handleBusinessRegistration(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const message = document.getElementById("message");
  const submitButton = document.getElementById("submitBusiness");

  if (!womenDB) {
    message.textContent = t("databaseError");
    return;
  }

  const business = {
    owner: document.getElementById("owner").value.trim(),
    business: document.getElementById("business").value.trim(),
    category: document.getElementById("category").value,
    description: document.getElementById("description").value.trim(),
    price: Number(document.getElementById("price").value),
    area: document.getElementById("area").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    looking_for: document.getElementById("lookingFor").value,
    support_needed: document.getElementById("supportNeeded").value
  };

  submitButton.disabled = true;
  submitButton.textContent = t("creating");
  message.textContent = "";

  try {
    const { error } = await womenDB
      .from("women_businesses")
      .insert([business]);

    if (error) {
      console.error("Registration error:", error);
      message.textContent = t("saveError");
      return;
    }

    message.textContent = t("success");

    form.reset();

    await renderBusinesses();

  } catch (error) {
    console.error("Registration failed:", error);
    message.textContent = t("generalError");

  } finally {
    submitButton.disabled = false;
    submitButton.textContent = t("createButton");
  }
}


// =====================================
// DISPLAY BUSINESS PROFILES
// =====================================

async function renderBusinesses() {
  const businessList = document.getElementById("businessList");

  if (!businessList) return;

  businessList.innerHTML = "<p>" + t("loading") + "</p>";

  const businesses = await getBusinesses();

  if (businesses === null) {
    businessList.innerHTML = "<p>" + t("loadError") + "</p>";
    return;
  }

  if (businesses.length === 0) {
    businessList.innerHTML = "<p>" + t("empty") + "</p>";
    return;
  }

  businessList.innerHTML = businesses.map(b => {
    const contactMessage = womenLanguage === "ta"
      ? "வணக்கம்! WomenRise-இல் உங்கள் தொழிலைப் பார்த்தேன். மேலும் விவரங்கள் தெரிந்துகொள்ள விரும்புகிறேன்."
      : "Hello! I found your business on WomenRise. I would like to know more.";

    let actions = `
      <a href="${whatsappLink(b.phone, contactMessage)}"
         target="_blank" rel="noopener">
        <button type="button">${t("contact")}</button>
      </a>
    `;

    if (b.looking_for === "Yes") {
      const message = womenLanguage === "ta"
        ? "வணக்கம்! உங்கள் தொழில் குழுவில் இணைய விரும்புகிறேன்."
        : "Hello! I am interested in joining your business team.";

      actions += `
        <a href="${whatsappLink(b.phone, message)}"
           target="_blank" rel="noopener">
          <button type="button">${t("join")}</button>
        </a>
      `;
    }

    if (b.looking_for === "Partners") {
      const message = womenLanguage === "ta"
        ? "வணக்கம்! உங்கள் தொழிலில் கூட்டாளியாக இணைய விரும்புகிறேன்."
        : "Hello! I am interested in becoming your business partner.";

      actions += `
        <a href="${whatsappLink(b.phone, message)}"
           target="_blank" rel="noopener">
          <button type="button">${t("partner")}</button>
        </a>
      `;
    }

    if (b.support_needed && b.support_needed !== "None") {
      const message = womenLanguage === "ta"
        ? "வணக்கம்! உங்கள் தொழிலுக்கு ஆதரவு வழங்க விரும்புகிறேன்."
        : "Hello! I may be able to support your business.";

      actions += `
        <a href="${whatsappLink(b.phone, message)}"
           target="_blank" rel="noopener">
          <button type="button">${t("support")}</button>
        </a>
      `;
    }

    return `
      <div class="card business-card">

        <h3>${escapeHTML(b.business)}</h3>

        <p><b>${t("owner")}:</b> ${escapeHTML(b.owner)}</p>

        <p><b>${t("category")}:</b> ${translateDatabaseValue(b.category)}</p>

        <p>${escapeHTML(b.description)}</p>

        <p><b>${t("price")}:</b> ₹${escapeHTML(b.price)}</p>

        <p><b>${t("location")}:</b> ${escapeHTML(b.area)}</p>

        <p><b>${t("looking")}:</b> ${translateDatabaseValue(b.looking_for)}</p>

        <p><b>${t("supportNeeded")}:</b> ${translateDatabaseValue(b.support_needed)}</p>

        <div class="business-actions">
          ${actions}
        </div>

      </div>
    `;
  }).join("");
}


// =====================================
// INITIALIZE WOMENRISE
// =====================================

function initializeWomenRise() {
  console.log("WomenRise JavaScript loaded.");

  const languageButton = document.getElementById("languageButton");

  if (languageButton) {
    languageButton.addEventListener("click", toggleWomenLanguage);
  }

  const businessForm = document.getElementById("businessForm");

  if (businessForm) {
    businessForm.addEventListener(
      "submit",
      handleBusinessRegistration
    );
  }

  // Use the language already selected on Workforce Connect
  applyWomenLanguage();

  if (!womenDB) {
    console.error("Supabase client not found. Check script loading order.");
  }
}

document.addEventListener("DOMContentLoaded", initializeWomenRise);

// =====================================
// WOMENRISE DARK MODE
// =====================================

(function () {

    const themeToggle =
        document.getElementById("themeToggle");

    if (!themeToggle) return;

    function applyTheme(isDark) {

        document.body.classList.toggle(
            "dark-mode", isDark
        );

        themeToggle.textContent =
            isDark ? "☀️" : "🌙";

        themeToggle.setAttribute(
            "aria-pressed", String(isDark)
        );

        localStorage.setItem(
            "theme", isDark ? "dark" : "light"
        );
    }

    const savedTheme = localStorage.getItem("theme");

    const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    applyTheme(
        savedTheme
            ? savedTheme === "dark"
            : prefersDark
    );

    themeToggle.addEventListener("click", function () {

        const isDark = document.body.classList.contains(
            "dark-mode"
        );

        applyTheme(!isDark);
    });

})();

/* =========================================
   WOMENRISE BUSINESS CALCULATOR
   ========================================= */

function initialiseBusinessCalculator() {

    const costInput =
        document.getElementById("productCost");

    const priceInput =
        document.getElementById("sellingPrice");

    const salesInput =
        document.getElementById("monthlySales");

    if (!costInput || !priceInput || !salesInput) {
        return;
    }

    const currency = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    });

    function displayResult(id, value, formatted) {

        const element = document.getElementById(id);

        element.textContent = formatted;

        element.classList.toggle("loss", value < 0);
    }

    function calculateBusinessProfit() {

        const inputs = [costInput, priceInput, salesInput];

        if (inputs.some(input =>
            input.value === "" || !input.validity.valid
        )) {
            [
                "profitPerProduct",
                "profitMargin",
                "monthlyRevenue",
                "monthlyProfit"
            ].forEach(id => displayResult(id, 0, "—"));

            return;
        }

        const cost = Number(costInput.value);
        const price = Number(priceInput.value);
        const sales = Number(salesInput.value);

        const profitPerProduct = price - cost;

        const profitMargin =
            price > 0
                ? (profitPerProduct / price) * 100
                : null;

        const monthlyRevenue = price * sales;

        const monthlyProfit =
            profitPerProduct * sales;

        displayResult(
            "profitPerProduct",
            profitPerProduct,
            currency.format(profitPerProduct)
        );

        displayResult(
            "profitMargin",
            profitMargin ?? 0,
            profitMargin === null
                ? "—"
                : profitMargin.toFixed(1) + "%"
        );

        displayResult(
            "monthlyRevenue",
            monthlyRevenue,
            currency.format(monthlyRevenue)
        );

        displayResult(
            "monthlyProfit",
            monthlyProfit,
            currency.format(monthlyProfit)
        );
    }

    costInput.addEventListener(
        "input", calculateBusinessProfit
    );

    priceInput.addEventListener(
        "input", calculateBusinessProfit
    );

    salesInput.addEventListener(
        "input", calculateBusinessProfit
    );

    calculateBusinessProfit();
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initialiseBusinessCalculator
    );
} else {
    initialiseBusinessCalculator();
}

