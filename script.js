// WORKFORCE CONNECT
let language = localStorage.getItem("wc-language") || "en";
let activeView = "";
let selectedRankingJobId = "";

// ===================================
// TRANSLATIONS
// ===================================

const copy = {
  en: {
    workerTitle: "Find a job",
    workerIntro: "Tell us a little about yourself.",
    dashboardTitle: "My Worker Dashboard",
    dashboardIntro: "Your profile and job opportunities in one place.",
    openDashboard: "Open my dashboard",
    dashboardProfile: "My profile",
    dashboardJobs: "Jobs you may be interested in",
    dashboardNoJobs: "No jobs are available yet. Please check again soon.",
    dashboardBack: "Back to my profile",
    dashboardLoading: "Loading your dashboard...",
    dashboardError: "Could not load your dashboard. Please register again or refresh.",
    dashboardScore: "Match score",
    employerTitle: "Find workers",
    employerIntro: "Post a job and find suitable workers.",
    trainingTitle: "Learn a new skill",
    trainingIntro: "Explore skills that can help you find more work.",
    businessTitle: "Grow your small business",
    businessIntro: "Take the first step towards your own business.",

    name: "Your name",
    phone: "Mobile number",
    place: "Your area / village",
    skill: "What work can you do?",
    experience: "Work experience",
    availability: "When can you work?",

    exp0: "New to this work",
    exp1: "Less than 1 year",
    exp2: "1–3 years",
    exp3: "More than 3 years",

    any: "Any time",
    day: "Day time",
    evening: "Evening",

    jobType: "Required skills",
    jobTitle: "Job title",
    company: "Company / shop name",
    pay: "Pay (example: ₹500 per day)",
    details: "Other details (optional)",
    requiredExperience: "Minimum experience required",
    preferredAvailability: "Preferred working time",

    submitProfile: "Save my details",
    postJob: "Post this job",
    viewJobs: "See available jobs",
    jobsTitle: "Available jobs",
    noJobs: "No jobs have been added yet.",

    workersTitle: "Ranked worker matches",
    noWorkers: "No worker profiles have been added yet.",
    noMatch: "No workers have registered yet.",
    back: "← Back",

    saved: "Your details have been saved!",
    posted: "Your job has been added!",
    applied: "Your interest has been recorded!",
    apply: "I'm interested",

    rankingTitle: "Worker ranking",
    rankingDescription:
      "Workers are ranked according to how well they match your job requirements.",

    score: "Match score",
    skillMatch: "Skill match",
    experienceMatch: "Experience",
    availabilityMatch: "Availability",
    locationMatch: "Location",
    profileMatch: "Profile completeness",

    matched: "Matched",
    partial: "Partial match",
    notMatched: "Not matched",

    bestMatch: "Best match",
    noJob: "Post a job first to see ranked worker profiles.",
    contact: "Contact worker",
    selectJob: "Select a job to rank workers",

    loading: "Loading...",
    loadError: "Could not load data. Please refresh and try again.",

    training: [
      "Basic computer and smartphone use",
      "Tailoring and garment work",
      "Food preparation and packing",
      "Machine operation and safety",
      "Beauty and personal care"
    ],

    business: [
      "Create a simple name and logo for your product",
      "Learn how to calculate costs and set prices",
      "Take clear photos of your products",
      "Share your products through WhatsApp"
    ]
  },

  ta: {
    workerTitle: "வேலை தேடுங்கள்",
    workerIntro: "உங்களைப் பற்றிய சில விவரங்களைச் சொல்லுங்கள்.",
    dashboardTitle: "எனது தொழிலாளர் டாஷ்போர்டு",
    dashboardIntro: "உங்கள் சுயவிவரத்தையும் வேலை வாய்ப்புகளையும் ஒரே இடத்தில் பாருங்கள்.",
    openDashboard: "எனது டாஷ்போர்டைத் திறக்கவும்",
    dashboardProfile: "எனது சுயவிவரம்",
    dashboardJobs: "உங்களுக்கு ஏற்ற வேலை வாய்ப்புகள்",
    dashboardNoJobs: "இப்போது வேலைகள் இல்லை. மீண்டும் பார்க்கவும்.",
    dashboardBack: "எனது சுயவிவரத்திற்குத் திரும்பு",
    dashboardLoading: "உங்கள் டாஷ்போர்டு ஏற்றப்படுகிறது...",
    dashboardError: "டாஷ்போர்டை ஏற்ற முடியவில்லை. மீண்டும் பதிவு செய்யவும் அல்லது புதுப்பிக்கவும்.",
    dashboardScore: "பொருத்த மதிப்பெண்",
    employerTitle: "தொழிலாளர்களைக் கண்டறியுங்கள்",
    employerIntro: "வேலையைப் பதிவிட்டு பொருத்தமான தொழிலாளர்களைக் கண்டறியுங்கள்.",
    trainingTitle: "புதிய திறனைக் கற்றுக்கொள்ளுங்கள்",
    trainingIntro: "வேலை வாய்ப்புகளை அதிகரிக்க உதவும் திறன்களைக் கற்றுக்கொள்ளுங்கள்.",
    businessTitle: "உங்கள் சிறு தொழிலை வளர்த்திடுங்கள்",
    businessIntro: "உங்கள் சொந்த தொழிலைத் தொடங்க முதல் படி எடுங்கள்.",

    name: "உங்கள் பெயர்",
    phone: "கைபேசி எண்",
    place: "உங்கள் பகுதி / கிராமம்",
    skill: "உங்களால் என்ன வேலை செய்ய முடியும்?",
    experience: "வேலை அனுபவம்",
    availability: "எப்போது வேலை செய்ய முடியும்?",

    exp0: "புதியவர்",
    exp1: "1 வருடத்திற்கும் குறைவு",
    exp2: "1–3 ஆண்டுகள்",
    exp3: "3 ஆண்டுகளுக்கு மேல்",

    any: "எந்த நேரமும்",
    day: "பகல் நேரம்",
    evening: "மாலை நேரம்",

    jobType: "தேவையான திறன்கள்",
    jobTitle: "வேலையின் பெயர்",
    company: "நிறுவனம் / கடையின் பெயர்",
    pay: "சம்பளம் (உதா: நாள் ஒன்றுக்கு ₹500)",
    details: "கூடுதல் விவரங்கள்",
    requiredExperience: "தேவையான குறைந்தபட்ச அனுபவம்",
    preferredAvailability: "விரும்பும் வேலை நேரம்",

    submitProfile: "விவரங்களைச் சேமிக்கவும்",
    postJob: "வேலையைப் பதிவிடவும்",
    viewJobs: "கிடைக்கும் வேலைகளைப் பார்க்கவும்",
    jobsTitle: "கிடைக்கும் வேலைகள்",
    noJobs: "இன்னும் வேலைகள் சேர்க்கப்படவில்லை.",

    workersTitle: "தரவரிசைப்படுத்தப்பட்ட தொழிலாளர்கள்",
    noWorkers: "இன்னும் தொழிலாளர் விவரங்கள் சேர்க்கப்படவில்லை.",
    noMatch: "இன்னும் யாரும் பதிவு செய்யவில்லை.",
    back: "← பின்செல்",

    saved: "உங்கள் விவரங்கள் சேமிக்கப்பட்டுள்ளன!",
    posted: "உங்கள் வேலை சேர்க்கப்பட்டுள்ளது!",
    applied: "உங்கள் விருப்பம் பதிவு செய்யப்பட்டுள்ளது!",
    apply: "எனக்கு விருப்பம்",

    rankingTitle: "தொழிலாளர் தரவரிசை",
    rankingDescription:
      "வேலைக்குத் தேவையான திறன்களின் அடிப்படையில் தொழிலாளர்கள் வரிசைப்படுத்தப்படுகிறார்கள்.",

    score: "பொருத்த மதிப்பெண்",
    skillMatch: "திறன் பொருத்தம்",
    experienceMatch: "அனுபவம்",
    availabilityMatch: "வேலை நேரம்",
    locationMatch: "இடம்",
    profileMatch: "சுயவிவர நிறைவு",

    matched: "பொருந்துகிறது",
    partial: "ஓரளவு பொருந்துகிறது",
    notMatched: "பொருந்தவில்லை",

    bestMatch: "சிறந்த பொருத்தம்",
    noJob: "தொழிலாளர்களின் தரவரிசையைப் பார்க்க முதலில் வேலையைப் பதிவிடவும்.",
    contact: "தொழிலாளரைத் தொடர்புகொள்ளுங்கள்",
    selectJob: "தொழிலாளர்களை வரிசைப்படுத்த வேலையைத் தேர்ந்தெடுக்கவும்",

    loading: "ஏற்றப்படுகிறது...",
    loadError: "தரவுகளை ஏற்ற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",

    training: [
      "அடிப்படை கணினி மற்றும் கைபேசி பயன்பாடு",
      "தையல் மற்றும் ஆடை தயாரிப்பு",
      "உணவு தயாரித்தல் மற்றும் பேக்கிங்",
      "இயந்திர இயக்கம் மற்றும் பாதுகாப்பு",
      "அழகு மற்றும் தனிநபர் பராமரிப்பு"
    ],

    business: [
      "உங்கள் தயாரிப்புக்கு பெயர் மற்றும் லோகோ உருவாக்குங்கள்",
      "செலவைக் கணக்கிட்டு விலை நிர்ணயிக்க கற்றுக்கொள்ளுங்கள்",
      "தயாரிப்புகளின் தெளிவான புகைப்படங்களை எடுங்கள்",
      "வாட்ஸ்அப் மூலம் தயாரிப்புகளைப் பகிருங்கள்"
    ]
  }
};


// ===================================
// TRANSLATION HELPER
// ===================================

function t(key) {
  return copy[language][key] || copy.en[key] || key;
}


// ===================================
// SUPABASE DATABASE HELPERS
// ===================================

async function getWorkersFromDB() {
  const { data, error } = await window.supabaseClient
    .from("workers")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
}


async function getJobsFromDB() {
  const { data, error } = await window.supabaseClient
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data || []).map(job => ({
    ...job,
    requiredExperience: job.required_experience
  }));
}


// ===================================
// LANGUAGE
// ===================================

function setLanguage(next) {
  language = next;

  localStorage.setItem("wc-language", language);

  document.documentElement.lang =
    language === "ta" ? "ta" : "en";

  document.querySelectorAll("[data-en][data-ta]").forEach(el => {
    el.textContent = el.dataset[language];
  });

  document.querySelectorAll(".choice-button").forEach(btn => {
    btn.classList.toggle(
      "selected",
      btn.dataset.language === language
    );
  });

  const languageButton =
    document.getElementById("languageButton");

  if (languageButton) {
    languageButton.textContent =
      language === "en" ? "தமிழ்" : "English";
  }

  if (activeView) {
    renderView(activeView);
  }
}


// ===================================
// NOTIFICATION
// ===================================

function toast(message) {
  const el = document.getElementById("toast");

  if (!el) return;

  el.textContent = message;
  el.classList.add("show");

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    el.classList.remove("show");
  }, 2600);
}


// ===================================
// SAFE HTML
// ===================================

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}


// ===================================
// WHATSAPP CONNECTION
// ===================================

function openWhatsApp(phone, message) {
  let number = String(phone || "").replace(/\D/g, "");

  if (number.length === 10) {
    number = "91" + number;
  }

  if (number.length < 11 || number.length > 15) {
    toast("Please check the WhatsApp number.");
    return;
  }

  const url =
    "https://wa.me/" + number +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}
// ===================================
// SMS CONNECTION
// ===================================

function openSMS(phone, message) {
  let number = String(phone || "").replace(/\D/g, "");

  if (number.length === 10) {
    number = "91" + number;
  }

  if (number.length < 11 || number.length > 15) {
    alert(language === "ta"
      ? "கைபேசி எண்ணைச் சரிபார்க்கவும்."
      : "Please check the mobile number.");
    return;
  }

  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
  const separator = isIOS ? "&" : "?";

  window.location.href =
    "sms:+" + number +
    separator + "body=" + encodeURIComponent(message);
}


// ===================================
function field(
  label,
  name,
  type = "text",
  required = true,
  options = null,
  full = false
) {
  let control = "";

  if (options) {
    control = `
      <select name="${name}" ${required ? "required" : ""}>
        <option value="">
          ${language === "ta" ? "தேர்வு செய்யவும்" : "Please choose"}
        </option>

        ${options.map(o => `
          <option value="${escapeHtml(o.value)}">
            ${escapeHtml(o.label)}
          </option>
        `).join("")}
      </select>
    `;
  } else if (type === "textarea") {
    control = `
      <textarea
        name="${name}"
        ${required ? "required" : ""}
      ></textarea>
    `;
  } else {
    control = `
      <input
        name="${name}"
        type="${type}"
        ${required ? "required" : ""}
        ${type === "tel"
          ? 'inputmode="numeric" maxlength="10" pattern="[0-9]{10}"'
          : ""}
      >
    `;
  }

  return `
    <div class="field ${full ? "full" : ""}">
      <label>
        ${escapeHtml(label)}${required ? " *" : ""}
      </label>

      ${control}
    </div>
  `;
}


// ===================================
// PANEL HEADER
// ===================================

function panelHeader(title, intro) {
  return `
    <div class="panel-head">

      <div>
        <h2>${title}</h2>
        <p>${intro}</p>
      </div>

      <button class="back-button" data-back type="button">
        ${t("back")}
      </button>

    </div>
  `;
}


// ===================================
// MAIN VIEWS
// ===================================

function renderView(view) {
  activeView = view;

  const panel = document.getElementById("contentPanel");

  if (!panel) return;

  panel.classList.remove("hidden");


  // WORKER REGISTRATION

  if (view === "worker") {
    panel.innerHTML = panelHeader(
      t("workerTitle"),
      t("workerIntro")
    ) + `

      <form id="workerForm">

        <div class="form-grid">

          ${field(t("name"), "name")}
          ${field(t("phone"), "phone", "tel")}
          ${field(t("place"), "place")}
          ${field(t("skill"), "skill")}

          ${field(t("experience"), "experience", "text", true, [
            { value: "New", label: t("exp0") },
            { value: "Under 1 year", label: t("exp1") },
            { value: "1–3 years", label: t("exp2") },
            { value: "3+ years", label: t("exp3") }
          ])}

          ${field(t("availability"), "availability", "text", true, [
            { value: "Any time", label: t("any") },
            { value: "Day time", label: t("day") },
            { value: "Evening", label: t("evening") }
          ])}

        </div>

        <div class="form-actions">

          <button class="primary-button" type="submit">
            ${t("submitProfile")}
          </button>

          <button
            class="secondary-button"
            type="button"
            id="showJobs"
          >
            ${t("viewJobs")}
          </button>

        </div>

      </form>

      <div id="workerFeedback"></div>
      ${localStorage.getItem("wc-worker-id") ? `
        <div class="form-actions">
          <button class="secondary-button" type="button" id="openWorkerDashboard">
            ${t("openDashboard")}
          </button>
        </div>
      ` : ""}
      <div id="jobsArea"></div>
    `;

    const dashboardButton = document.getElementById("openWorkerDashboard");
    if (dashboardButton) {
      dashboardButton.addEventListener("click", renderWorkerDashboard);
    }

    document.getElementById("workerForm")
      .addEventListener("submit", saveWorker);

    document.getElementById("showJobs")
      .addEventListener("click", showJobs);
  }


  // EMPLOYER JOB POSTING

  else if (view === "employer") {
    panel.innerHTML = panelHeader(
      t("employerTitle"),
      t("employerIntro")
    ) + `

      <form id="jobForm">

        <div class="form-grid">

          ${field(t("company"), "company")}
          ${field(t("jobTitle"), "title")}
          ${field(t("place"), "place")}
          ${field(t("pay"), "pay")}
          ${field(t("jobType"), "skill")}
          ${field(t("phone"), "phone", "tel")}

          ${field(t("requiredExperience"), "requiredExperience", "text", true, [
            { value: "New", label: t("exp0") },
            { value: "Under 1 year", label: t("exp1") },
            { value: "1–3 years", label: t("exp2") },
            { value: "3+ years", label: t("exp3") }
          ])}

          ${field(t("preferredAvailability"), "availability", "text", true, [
            { value: "Any time", label: t("any") },
            { value: "Day time", label: t("day") },
            { value: "Evening", label: t("evening") }
          ])}

          ${field(t("details"), "details", "textarea", false, null, true)}

        </div>

        <div class="form-actions">

          <button class="primary-button" type="submit">
            ${t("postJob")}
          </button>

        </div>

      </form>

      <div id="employerFeedback"></div>
      <div id="workerProfiles"></div>
    `;

    document.getElementById("jobForm")
      .addEventListener("submit", saveJob);

    renderWorkers();
  }


  // WORKER DASHBOARD

  else if (view === "dashboard") {
    renderWorkerDashboard();
    return;
  }


  // TRAINING AND BUSINESS

  else if (view === "training" || view === "business") {
    const title = view === "training"
      ? t("trainingTitle")
      : t("businessTitle");

    const intro = view === "training"
      ? t("trainingIntro")
      : t("businessIntro");

    const items = copy[language][view];

    panel.innerHTML = panelHeader(title, intro) + `

      <div class="simple-list">

        ${items.map((item, i) => `
          <div class="simple-item">

            <span class="action-icon">
              ${view === "training"
                ? ["📱", "🧵", "🥫", "⚙️", "💇"][i]
                : ["🏷️", "🧮", "📷", "📲"][i]}
            </span>

            <p>${escapeHtml(item)}</p>

          </div>
        `).join("")}

      </div>
    `;
  }

  panel.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}
// ===================================
// SAVE WORKER
// ===================================

async function saveWorker(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const data = Object.fromEntries(
    new FormData(form).entries()
  );

  const button = form.querySelector('[type="submit"]');
  button.disabled = true;

  try {
    const { data: savedWorker, error } = await window.supabaseClient
      .from("workers")
      .insert([{
        name: data.name,
        phone: data.phone,
        place: data.place,
        skill: data.skill,
        experience: data.experience,
        availability: data.availability
      }])
      .select()
      .single();

    if (error) throw error;
    if (!savedWorker || !savedWorker.id) {
      throw new Error("Worker profile was saved but its ID was not returned.");
    }

    // Simple demo access for this browser. This is not a secure login system.
    localStorage.setItem("wc-worker-id", String(savedWorker.id));

    document.getElementById("workerFeedback").innerHTML = `
      <div class="success-note">
        ✓ ${t("saved")}
      </div>
      <div class="form-actions">
        <button class="primary-button" type="button" id="savedWorkerDashboard">
          ${t("openDashboard")}
        </button>
      </div>
    `;

    document.getElementById("savedWorkerDashboard")
      .addEventListener("click", renderWorkerDashboard);

    form.reset();

  } catch (error) {
    console.error("Could not save worker:", error);
    toast("Could not save profile. Please try again.");
  } finally {
    button.disabled = false;
  }
}


// ===================================
// WORKER DASHBOARD
// ===================================

async function renderWorkerDashboard() {
  activeView = "dashboard";

  const panel = document.getElementById("contentPanel");
  if (!panel) return;

  panel.classList.remove("hidden");
  panel.innerHTML = `
    ${panelHeader(t("dashboardTitle"), t("dashboardIntro"))}
    <div class="empty-state">${t("dashboardLoading")}</div>
  `;

  const workerId = localStorage.getItem("wc-worker-id");

  if (!workerId) {
    panel.innerHTML = `
      ${panelHeader(t("dashboardTitle"), t("dashboardIntro"))}
      <div class="empty-state">${t("dashboardError")}</div>
    `;
    return;
  }

  try {
    const { data: worker, error } = await window.supabaseClient
      .from("workers")
      .select("*")
      .eq("id", workerId)
      .maybeSingle();

    if (error) throw error;
    if (!worker) {
      localStorage.removeItem("wc-worker-id");
      panel.innerHTML = `
        ${panelHeader(t("dashboardTitle"), t("dashboardIntro"))}
        <div class="empty-state">${t("dashboardError")}</div>
      `;
      return;
    }

    const jobs = await getJobsFromDB();

    panel.innerHTML = `
      ${panelHeader(t("dashboardTitle"), t("dashboardIntro"))}

      <section class="profile-card" style="margin-top:20px">
        <div style="width:100%">
          <h3>${t("dashboardProfile")}</h3>
          <h2 style="margin-top:10px">${escapeHtml(worker.name)}</h2>
          <p>${escapeHtml(worker.skill)} · ${escapeHtml(worker.place)}</p>
          <div class="form-actions" style="margin-top:12px">
            <span class="tag">${escapeHtml(worker.experience)}</span>
            <span class="tag">${escapeHtml(worker.availability)}</span>
          </div>
          <p style="margin-top:10px">${escapeHtml(worker.phone)}</p>
        </div>
      </section>

      <section style="margin-top:28px">
        <h2>${t("dashboardJobs")}</h2>
        <div id="workerDashboardJobs"></div>
      </section>

      <div class="form-actions" style="margin-top:22px">
        <button class="secondary-button" type="button" id="dashboardBackToProfile">
          ${t("dashboardBack")}
        </button>
      </div>
    `;

    const jobsArea = panel.querySelector("#workerDashboardJobs");

    if (!jobs.length) {
      jobsArea.innerHTML = `<div class="empty-state">${t("dashboardNoJobs")}</div>`;
    } else {
      const rankedJobs = jobs.map(job => ({
        ...job,
        match: calculateScore(worker, job).total
      })).sort((a, b) => b.match - a.match);

      jobsArea.innerHTML = `
        <div class="job-list">
          ${rankedJobs.map(job => `
            <article class="job-card">
              <div>
                <h3>${escapeHtml(job.title)}</h3>
                <p>${escapeHtml(job.company)} · ${escapeHtml(job.place)}</p>
                <span class="tag">${escapeHtml(job.pay)}</span>
                <p style="margin-top:8px">${escapeHtml(job.skill)}</p>
                <p style="margin-top:6px"><strong>${t("dashboardScore")}: ${job.match}/100</strong></p>
                ${job.details ? `<p style="margin-top:6px">${escapeHtml(job.details)}</p>` : ""}
              </div>
              <div class="contact-options">

  <button
    class="contact-button whatsapp-button"
    type="button"
    data-dashboard-apply="${escapeHtml(job.id)}"
    data-method="whatsapp"
  >
    💬 WhatsApp
  </button>

  <button
    class="contact-button sms-button"
    type="button"
    data-dashboard-apply="${escapeHtml(job.id)}"
    data-method="sms"
  >
    ✉️ SMS
  </button>

</div>
            </article>
          `).join("")}
        </div>
      `;

      jobsArea.querySelectorAll("[data-dashboard-apply]").forEach(button => {
        button.addEventListener("click", () => {
          const selectedJob = rankedJobs.find(
            job => String(job.id) === String(button.dataset.dashboardApply)
          );

          if (!selectedJob || !selectedJob.phone) {
            toast("Employer contact number is unavailable.");
            return;
          }

          const message = language === "ta"
            ? "வணக்கம்! Workforce Connect தளத்தில் உங்கள் வேலைவாய்ப்பைப் பார்த்தேன். இந்த வேலைக்கு விண்ணப்பிக்க விரும்புகிறேன்."
            : "Hello! I found your job on Workforce Connect. I am interested in applying for this job.";

if (button.dataset.method === "sms") {
  openSMS(selectedJob.phone, message);
} else {
  openWhatsApp(selectedJob.phone, message);
}
        });
      });
    }

    panel.querySelector("#dashboardBackToProfile")
      .addEventListener("click", () => renderView("worker"));

    panel.scrollIntoView({ behavior: "smooth", block: "start" });

  } catch (error) {
    console.error("Could not load worker dashboard:", error);
    panel.innerHTML = `
      ${panelHeader(t("dashboardTitle"), t("dashboardIntro"))}
      <div class="empty-state">${t("dashboardError")}</div>
    `;
  }
}


// ===================================
// SAVE JOB
// ===================================

async function saveJob(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const data = Object.fromEntries(
    new FormData(form).entries()
  );

  const button = form.querySelector('[type="submit"]');
  button.disabled = true;

  try {
    const { data: insertedJob, error } =
      await window.supabaseClient
        .from("jobs")
        .insert([{
          company: data.company,
          title: data.title,
          place: data.place,
          pay: data.pay,
          skill: data.skill,
          phone: data.phone,
          required_experience: data.requiredExperience,
          availability: data.availability,
          details: data.details
        }])
        .select()
        .single();

    if (error) throw error;

    selectedRankingJobId = insertedJob
      ? String(insertedJob.id)
      : "";

    document.getElementById("employerFeedback").innerHTML = `
      <div class="success-note">
        ✓ ${t("posted")}
      </div>
    `;

    form.reset();

    await renderWorkers();

  } catch (error) {
    console.error("Could not post job:", error);
    toast("Could not post job. Please try again.");
  } finally {
    button.disabled = false;
  }
}


// ===================================
// WORKER MATCHING SYSTEM
// ===================================

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ");
}


// SKILL MATCHING — 40 POINTS

function compareSkills(workerSkill, jobSkill) {
  const worker = normalize(workerSkill);
  const job = normalize(jobSkill);

  if (!worker || !job) {
    return { score: 0, status: t("notMatched") };
  }

  const workerSkills = worker.split(/[,;/]+/)
    .map(s => s.trim())
    .filter(Boolean);

  const jobSkills = job.split(/[,;/]+/)
    .map(s => s.trim())
    .filter(Boolean);

  let matches = 0;

  jobSkills.forEach(required => {
    if (workerSkills.some(skill => skill === required)) {
      matches++;
    }
  });

  const percentage = matches / jobSkills.length;
  const score = Math.round(percentage * 40);

  return {
    score,
    status: percentage === 1
      ? t("matched")
      : percentage > 0
        ? t("partial")
        : t("notMatched")
  };
}


// EXPERIENCE — 25 POINTS

function experienceYears(value) {
  const v = normalize(value);

  if (v === "new" || v === "fresher") return 0;
  if (v.includes("under 1")) return 0.5;
  if (v.includes("1-3")) return 2;
  if (v.includes("3+")) return 4;

  const number = parseFloat(v);

  return Number.isFinite(number) ? number : 0;
}


function compareExperience(workerExperience, requiredExperience) {
  const worker = experienceYears(workerExperience);
  const required = experienceYears(requiredExperience);

  if (worker >= required) {
    return { score: 25, status: t("matched") };
  }

  const ratio = required === 0 ? 1 : worker / required;
  const score = Math.round(Math.max(0, ratio) * 25);

  return {
    score,
    status: score > 0
      ? t("partial")
      : t("notMatched")
  };
}
// AVAILABILITY — 15 POINTS

function compareAvailability(workerAvailability, jobAvailability) {
  const worker = normalize(workerAvailability);
  const job = normalize(jobAvailability);

  if (!worker || !job) {
    return { score: 0, status: t("notMatched") };
  }

  if (job === "any time" || worker === job) {
    return { score: 15, status: t("matched") };
  }

  if (worker === "any time") {
    return { score: 12, status: t("partial") };
  }

  return { score: 0, status: t("notMatched") };
}


// LOCATION — 15 POINTS

function compareLocation(workerPlace, jobPlace) {
  const worker = normalize(workerPlace);
  const job = normalize(jobPlace);

  if (!worker || !job) {
    return { score: 0, status: t("notMatched") };
  }

  if (worker === job) {
    return { score: 15, status: t("matched") };
  }

  const workerParts = worker.split(/[,\s]+/);
  const jobParts = job.split(/[,\s]+/);

  const common = workerParts.filter(part =>
    part.length > 2 && jobParts.includes(part)
  );

  if (common.length > 0) {
    return { score: 8, status: t("partial") };
  }

  return { score: 0, status: t("notMatched") };
}


// PROFILE COMPLETENESS — 5 POINTS

function compareProfile(worker) {
  // Phone number is deliberately excluded:
  // workers should not receive a better score
  // just for sharing their contact number.

  const fields = [
    worker.name,
    worker.place,
    worker.skill,
    worker.experience,
    worker.availability
  ];

  const filled = fields.filter(value =>
    String(value || "").trim() !== ""
  ).length;

  const score = Math.round((filled / fields.length) * 5);

  return {
    score,
    status: score === 5
      ? t("matched")
      : t("partial")
  };
}


// FINAL MATCH SCORE — 100 POINTS

function calculateScore(worker, job) {
  const skills = compareSkills(
    worker.skill,
    job.skill
  );

  const experience = compareExperience(
    worker.experience,
    job.requiredExperience ?? job.required_experience
  );

  const availability = compareAvailability(
    worker.availability,
    job.availability
  );

  const location = compareLocation(
    worker.place,
    job.place
  );

  const profile = compareProfile(worker);

  const total =
    skills.score +
    experience.score +
    availability.score +
    location.score +
    profile.score;

  return {
    total,
    skills,
    experience,
    availability,
    location,
    profile
  };
}


// ===================================
// DISPLAY RANKED WORKERS
// ===================================

async function renderWorkers() {
  const area = document.getElementById("workerProfiles");

  if (!area) return;

  area.innerHTML = `
    <div class="empty-state">
      ${t("loading")}
    </div>
  `;

  try {
    const [workers, jobs] = await Promise.all([
      getWorkersFromDB(),
      getJobsFromDB()
    ]);

    // NO JOBS

    if (!jobs.length) {
      area.innerHTML = `
        <h3>${t("workersTitle")}</h3>

        <div class="empty-state">
          ${t("noJob")}
        </div>
      `;
      return;
    }


    // SELECT THE CURRENT JOB

    const selectedJob = jobs.find(
      job => String(job.id) === String(selectedRankingJobId)
    );

    const job = selectedJob || jobs[0];

    selectedRankingJobId = String(job.id);


    // RENDER THE JOB DROPDOWN FIRST.
    // It will remain visible even when there are no workers.

    area.innerHTML = `
      <div style="margin-top:30px">

        <h2>${t("rankingTitle")}</h2>

        <p style="color:#637381">
          ${t("rankingDescription")}
        </p>

        <div style="margin:20px 0">

          <label for="rankingJobSelect">
            <strong>${t("selectJob")}</strong>
          </label>

          <select
            id="rankingJobSelect"
            style="width:100%;padding:12px;margin-top:8px;border-radius:8px;border:1px solid #ccc"
          >

            ${jobs.map(item => `
              <option
                value="${escapeHtml(String(item.id))}"
                ${String(item.id) === String(job.id) ? "selected" : ""}
              >
                ${escapeHtml(item.title)} — ${escapeHtml(item.company)}
              </option>
            `).join("")}

          </select>

        </div>

        <div class="success-note">

          <strong>${escapeHtml(job.title)}</strong>
          <br>

          ${escapeHtml(job.company)} · ${escapeHtml(job.place)}
          <br>

          ${escapeHtml(job.pay)}

        </div>

        <div id="rankedWorkerList"></div>

      </div>
    `;


    // JOB DROPDOWN EVENT

    const jobSelector = area.querySelector("#rankingJobSelect");

    jobSelector.addEventListener("change", () => {
      selectedRankingJobId = jobSelector.value;
      renderWorkers();
    });


    // NO WORKERS

    if (!workers.length) {
      area.querySelector("#rankedWorkerList").innerHTML = `
        <div class="empty-state">
          ${t("noWorkers")}
        </div>
      `;

      return;
    }


    // CALCULATE MATCH SCORES

    const rankedWorkers = workers
      .map(worker => ({
        ...worker,
        result: calculateScore(worker, job)
      }))
      .sort((a, b) => b.result.total - a.result.total);


    // DISPLAY WORKERS

// DISPLAY WORKERS - REDESIGNED

const workerList = area.querySelector("#rankedWorkerList");

workerList.innerHTML = `
  <div class="profile-list">

    ${rankedWorkers.map((worker, index) => {

      const result = worker.result;
      const tamil = language === "ta";

      const score = Math.max(0,
        Math.min(100, Number(result.total) || 0)
      );

      const level =
        score >= 80 ? "high" :
        score >= 50 ? "medium" : "low";

      const criteria = [
        {
          label: t("skillMatch"),
          value: result.skills,
          max: 40,
          color: "mint"
        },
        {
          label: t("experienceMatch"),
          value: result.experience,
          max: 25,
          color: "blue"
        },
        {
          label: t("availabilityMatch"),
          value: result.availability,
          max: 15,
          color: "purple"
        },
        {
          label: t("locationMatch"),
          value: result.location,
          max: 15,
          color: "amber"
        },
        {
          label: t("profileMatch"),
          value: result.profile,
          max: 5,
          color: "pink"
        }
      ];

      const missing = criteria
        .filter(item => item.value.score < item.max)
        .map(item => item.label);

      const feedbackTitle =
        score >= 80
          ? (tamil ? "சிறந்த பொருத்தம்" : "High compatibility")
          : score >= 50
            ? (tamil ? "மிதமான பொருத்தம்" : "Moderate compatibility")
            : (tamil ? "குறைந்த பொருத்தம்" : "Low compatibility");

      const feedback = missing.length === 0
        ? (tamil
            ? "அனைத்து மதிப்பீட்டு அளவுகோல்களும் பொருந்துகின்றன."
            : "This candidate matches all five scoring criteria.")
        : (tamil
            ? "சரிபார்க்க வேண்டியவை: "
            : "Review these criteria: ")
          + missing.join(", ");

      return `

        <article class="profile-card ranking-card">

          <div class="ranking-inner">

            <div class="ranking-header">

              <div class="ranking-person">

                <h3>
                  ${index + 1}. ${escapeHtml(worker.name)}
                </h3>

                <p>
                  ${escapeHtml(worker.skill)}
                  ·
                  ${escapeHtml(worker.place)}
                </p>

                <div class="ranking-tags">

                  <span class="tag ranking-experience">
                    ${escapeHtml(worker.experience)}
                  </span>

                  ${index === 0 && score >= 80 ? `
                    <span class="tag ranking-best">
                      ⭐ ${t("bestMatch")}
                    </span>
                  ` : ""}

                </div>

              </div>

              <div class="ranking-score ${level}">

                <div class="score-ring"
                  style="--score:${score}%">

                  <div class="score-ring-inner">
                    <strong>${score}%</strong>
                  </div>

                </div>

                <span>${t("score")}</span>

              </div>

            </div>

            <div class="ranking-divider"></div>

            <div class="ranking-label">
              ${tamil
                ? "பொருத்த மதிப்பீடு"
                : "MATCH BREAKDOWN"}
            </div>

            <div class="ranking-breakdown">

              ${criteria.map(item => {

                const points = Math.max(0,
                  Math.min(item.max,
                    Number(item.value.score) || 0)
                );

                const percentage =
                  points / item.max * 100;

                const symbol =
                  points === item.max ? "✓" :
                  points > 0 ? "◐" : "✕";

                return `

                  <div class="ranking-criterion ${item.color}">

                    <div class="ranking-criterion-head">

                      <span>
                        <span class="criterion-symbol">
                          ${symbol}
                        </span>
                        ${item.label}
                      </span>

                      <strong>
                        ${points}/${item.max}
                      </strong>

                    </div>

                    <div class="ranking-track">

                      <div class="ranking-fill"
                        style="width:${percentage}%">
                      </div>

                    </div>

                    <small class="ranking-status">
                      ${item.value.status}
                    </small>

                  </div>

                `;
              }).join("")}

            </div>

            <div class="ranking-feedback ${level}">

              <strong>${feedbackTitle}</strong>

              <p>${escapeHtml(feedback)}</p>

            </div>

            <p class="ranking-disclaimer">
              ${tamil
                ? "பணியமர்த்துவதற்கு முன் திறன்களையும் விவரங்களையும் உறுதிப்படுத்துங்கள்."
                : "Verify skills and details before making a hiring decision."}
            </p>

            <div class="form-actions">

              <div class="contact-options">

  <button
    class="contact-button whatsapp-button"
    type="button"
    data-contact="${escapeHtml(worker.phone || "")}"
    data-method="whatsapp"
  >
    💬 WhatsApp
  </button>

  <button
    class="contact-button sms-button"
    type="button"
    data-contact="${escapeHtml(worker.phone || "")}"
    data-method="sms"
  >
    ✉️ SMS
  </button>

</div>

            </div>

          </div>

        </article>

      `;

    }).join("")}

  </div>
`;

    // WHATSAPP CONTACT BUTTONS

    area.querySelectorAll("[data-contact]").forEach(button => {

      button.addEventListener("click", () => {

        const phone = button.dataset.contact;

        const message = language === "ta"
          ? "வணக்கம்! Workforce Connect தளத்தில் உங்கள் சுயவிவரத்தைப் பார்த்தேன். உங்களிடம் ஒரு வேலைவாய்ப்பு குறித்து பேச விரும்புகிறேன்."
          : "Hello! I found your profile on Workforce Connect. I would like to discuss a job opportunity with you.";

if (button.dataset.method === "sms") {
  openSMS(phone, message);
} else {
  openWhatsApp(phone, message);
}

      });

    });

  } catch (error) {
    console.error("Could not load workers:", error);

    area.innerHTML = `
      <div class="empty-state">
        ${t("loadError")}
      </div>
    `;
  }
}
// ===================================
// DISPLAY AVAILABLE JOBS
// ===================================

async function showJobs() {
  const area = document.getElementById("jobsArea");

  if (!area) return;

  area.innerHTML = `
    <div class="empty-state">
      ${t("loading")}
    </div>
  `;

  try {
    const jobs = await getJobsFromDB();

    // NO JOBS

    if (!jobs.length) {
      area.innerHTML = `
        <h3>${t("jobsTitle")}</h3>

        <div class="empty-state">

          <div style="font-size:35px">📋</div>

          <h3>
            ${language === "ta"
              ? "இப்போது வேலைகள் எதுவும் இல்லை"
              : "No jobs posted yet"}
          </h3>

          <p>
            ${language === "ta"
              ? "புதிய வேலைவாய்ப்புகள் விரைவில் இங்கே தோன்றும்!"
              : "New job opportunities will appear here once employers post them!"}
          </p>

        </div>
      `;

      return;
    }


    // DISPLAY JOBS

    area.innerHTML = `
      <h3>${t("jobsTitle")}</h3>

      <div class="job-list">

        ${jobs.map(job => `

          <article class="job-card">

            <div>

              <h3>${escapeHtml(job.title)}</h3>

              <p>
                ${escapeHtml(job.company)}
                ·
                ${escapeHtml(job.place)}
              </p>

              <span class="tag">
                ${escapeHtml(job.pay)}
              </span>

              <p>
                ${escapeHtml(job.skill)}
              </p>

              ${job.details ? `
                <p>${escapeHtml(job.details)}</p>
              ` : ""}

            </div>

           <div class="contact-options">

  <button
    class="contact-button whatsapp-button"
    type="button"
    data-apply="${escapeHtml(job.id)}"
    data-method="whatsapp"
  >
    💬 WhatsApp
  </button>

  <button
    class="contact-button sms-button"
    type="button"
    data-apply="${escapeHtml(job.id)}"
    data-method="sms"
  >
    ✉️ SMS
  </button>

</div>

          </article>

        `).join("")}

      </div>
    `;


    // APPLY THROUGH WHATSAPP

    area.querySelectorAll("[data-apply]").forEach(button => {

      button.addEventListener("click", () => {

        const selectedJob = jobs.find(
          job => String(job.id) === String(button.dataset.apply)
        );

        if (!selectedJob || !selectedJob.phone) {
          toast("Employer contact number is unavailable.");
          return;
        }

        const message = language === "ta"

          ? "வணக்கம்! Workforce Connect தளத்தில் உங்கள் வேலைவாய்ப்பைப் பார்த்தேன்.\n\n" +
            "வேலை: " + selectedJob.title + "\n" +
            "நிறுவனம்: " + selectedJob.company + "\n\n" +
            "இந்த வேலைக்கு விண்ணப்பிக்க விரும்புகிறேன். மேலும் விவரங்களைப் பகிரவும்."

          : "Hello! I found your job on Workforce Connect.\n\n" +
            "Job: " + selectedJob.title + "\n" +
            "Company: " + selectedJob.company + "\n\n" +
            "I am interested in applying for this job. Please share more details.";

if (button.dataset.method === "sms") {
  openSMS(selectedJob.phone, message);
} else {
  openWhatsApp(selectedJob.phone, message);
}

      });

    });


    area.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  } catch (error) {
    console.error("Could not load jobs:", error);

    area.innerHTML = `
      <div class="empty-state">
        ${t("loadError")}
      </div>
    `;
  }
}


// ===================================
// BUTTON EVENTS
// ===================================


// START BUTTON

document.getElementById("startButton")
  .addEventListener("click", () => {

    document.getElementById("welcomeScreen")
      .classList.add("hidden");

    document.getElementById("appScreen")
      .classList.remove("hidden");

  });


// LANGUAGE BUTTON

document.getElementById("languageButton")
  .addEventListener("click", () => {

    setLanguage(language === "en" ? "ta" : "en");

  });


// LANGUAGE CHOICES

document.querySelectorAll(".choice-button")
  .forEach(button => {

    button.addEventListener("click", () => {

      setLanguage(button.dataset.language);

    });

  });


// HOME SCREEN CARDS

document.querySelectorAll("[data-view]")
  .forEach(button => {

    button.addEventListener("click", () => {

      renderView(button.dataset.view);

    });

  });


// BACK BUTTON

document.getElementById("contentPanel")
  .addEventListener("click", event => {

    if (event.target.closest("[data-back]")) {

      activeView = "";

      document.getElementById("contentPanel")
        .classList.add("hidden");

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    }

  });


// ===================================
// INITIAL SETUP
// ===================================

setLanguage(language);

const WHATSAPP_NUMBER = "917200348120";

const message = encodeURIComponent(
  "Hello! I want to register as a worker on Workforce Connect. I would like to register in my preferred language."
);

const whatsappLink =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

document.addEventListener("DOMContentLoaded", function () {

  const registerButton = document.getElementById(
    "whatsappRegisterButton"
  );

  const qrContainer = document.getElementById("whatsappQR");

  if (registerButton) {
    registerButton.href = whatsappLink;
  }

  if (qrContainer && typeof QRCode !== "undefined") {
    new QRCode(qrContainer, {
      text: whatsappLink,
      width: 180,
      height: 180,
      correctLevel: QRCode.CorrectLevel.H
    });
  }

});

// =========================
// DARK MODE FUNCTIONALITY
// =========================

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

    // Restore previously selected theme
    const savedTheme = localStorage.getItem("theme");

    const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    applyTheme(
        savedTheme
            ? savedTheme === "dark"
            : prefersDark
    );

    // Switch theme when button is clicked
    themeToggle.addEventListener("click", function () {

        const isDark = document.body.classList.contains(
            "dark-mode"
        );

        applyTheme(!isDark);
    });

})();

/* =========================================
   WHATSAPP AND SMS CONTACT BUTTONS
========================================= */

.contact-options {
  display: flex;
  gap: 12px;
  width: 100%;
  flex-wrap: wrap;
}

.job-card .contact-options {
  width: auto;
  flex-shrink: 0;
}

.contact-button {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  gap: 8px;
  min-height: 46px;
  padding: 12px 18px;
  border: 1px solid transparent;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 750;
  cursor: pointer;
  transition: background-color .25s ease,
              box-shadow .25s ease,
              transform .25s ease;
}

/* LIGHT MODE */

.whatsapp-button {
  background: #DCFCE7;
  color: #166534;
  border-color: #86EFAC;
}

.whatsapp-button:hover {
  background: #BBF7D0;
  box-shadow: 0 0 18px #22C55E40;
  transform: translateY(-2px);
}

.sms-button {
  background: #E0F2FE;
  color: #075985;
  border-color: #7DD3FC;
}

.sms-button:hover {
  background: #BAE6FD;
  box-shadow: 0 0 18px #38BDF840;
  transform: translateY(-2px);
}

/* DARK MODE */

.dark-mode .whatsapp-button {
  background: #20533F;
  color: #6EE7B7;
  border-color: #6EE7B7;
}

.dark-mode .whatsapp-button:hover {
  background: #286B50;
  box-shadow: 0 0 22px #6EE7B755;
}

.dark-mode .sms-button {
  background: #204B68;
  color: #7DD3FC;
  border-color: #7DD3FC;
}

.dark-mode .sms-button:hover {
  background: #285F80;
  box-shadow: 0 0 22px #7DD3FC55;
}

/* MOBILE RESPONSIVENESS */

@media (max-width: 600px) {

  .contact-options,
  .job-card .contact-options {
    width: 100%;
  }

  .contact-button {
    flex: 1;
    padding: 12px;
  }

}

/* ACCESSIBILITY */

@media (prefers-reduced-motion: reduce) {

  .contact-button {
    transition: none;
    transform: none !important;
  }

}
