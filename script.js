
// ===================================
// WORKFORCE CONNECT
// No email login or password required
// ===================================

let language = localStorage.getItem("wc-language") || "en";
let activeView = "";

const storageKeys = {
  workers: "wc-workers",
  jobs: "wc-jobs"
};


// ===================================
// TRANSLATIONS
// ===================================

const copy = {
  en: {
    workerTitle: "Find a job",
    workerIntro: "Tell us a little about yourself.",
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
    rankingDescription: "Workers are ranked according to how well they match your job requirements.",
    score: "Match score",
    skillMatch: "Skill match",
    experienceMatch: "Experience",
    availabilityMatch: "Availability",
    locationMatch: "Location",
    matched: "Matched",
    partial: "Partial match",
    notMatched: "Not matched",
    bestMatch: "Best match",
    noJob: "Post a job first to see ranked worker profiles.",
    contact: "Contact worker",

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
    back: "← திரும்ப",

    saved: "உங்கள் விவரங்கள் சேமிக்கப்பட்டுள்ளன!",
    posted: "உங்கள் வேலை சேர்க்கப்பட்டுள்ளது!",
    applied: "உங்கள் விருப்பம் பதிவு செய்யப்பட்டுள்ளது!",
    apply: "எனக்கு விருப்பம்",

    rankingTitle: "தொழிலாளர் தரவரிசை",
    rankingDescription: "வேலைக்குத் தேவையான திறன்களின் அடிப்படையில் தொழிலாளர்கள் வரிசைப்படுத்தப்படுகிறார்கள்.",
    score: "பொருத்த மதிப்பெண்",
    skillMatch: "திறன் பொருத்தம்",
    experienceMatch: "அனுபவம்",
    availabilityMatch: "வேலை நேரம்",
    locationMatch: "இடம்",
    matched: "பொருந்துகிறது",
    partial: "ஓரளவு பொருந்துகிறது",
    notMatched: "பொருந்தவில்லை",
    bestMatch: "சிறந்த பொருத்தம்",
    noJob: "தொழிலாளர்களின் தரவரிசையைப் பார்க்க முதலில் வேலையைப் பதிவிடவும்.",
    contact: "தொழிலாளரைத் தொடர்புகொள்ளுங்கள்",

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


function t(key) {
  return copy[language][key] || copy.en[key] || key;
}


// ===================================
// STORAGE
// ===================================

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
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
  return data;
}

async function getJobsFromDB() {
  const { data, error } = await window.supabaseClient
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data.map(job => ({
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

  document.getElementById("languageButton").textContent =
    language === "en" ? "தமிழ்" : "English";

  if (activeView) {
    renderView(activeView);
  }
}


// ===================================
// NOTIFICATION
// ===================================

function toast(message) {
  const el = document.getElementById("toast");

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
// FORM FIELD CREATION
// ===================================

function field(label, name, type = "text", required = true, options = null, full = false) {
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
      <textarea name="${name}" ${required ? "required" : ""}></textarea>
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
            {value:"New",label:t("exp0")},
            {value:"Under 1 year",label:t("exp1")},
            {value:"1–3 years",label:t("exp2")},
            {value:"3+ years",label:t("exp3")}
          ])}

          ${field(t("availability"), "availability", "text", true, [
            {value:"Any time",label:t("any")},
            {value:"Day time",label:t("day")},
            {value:"Evening",label:t("evening")}
          ])}

        </div>

        <div class="form-actions">

          <button class="primary-button" type="submit">
            ${t("submitProfile")}
          </button>

          <button class="secondary-button"
            type="button" id="showJobs">
            ${t("viewJobs")}
          </button>

        </div>

      </form>

      <div id="workerFeedback"></div>
      <div id="jobsArea"></div>
    `;

    document.getElementById("workerForm")
      .addEventListener("submit", saveWorker);

    document.getElementById("showJobs")
      .addEventListener("click", showJobs);
  }


  // EMPLOYER JOB POSTING

  if (view === "employer") {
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
            {value:"New",label:t("exp0")},
            {value:"Under 1 year",label:t("exp1")},
            {value:"1–3 years",label:t("exp2")},
            {value:"3+ years",label:t("exp3")}
          ])}

          ${field(t("preferredAvailability"), "availability", "text", true, [
            {value:"Any time",label:t("any")},
            {value:"Day time",label:t("day")},
            {value:"Evening",label:t("evening")}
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


  // TRAINING AND BUSINESS

  if (view === "training" || view === "business") {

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
                ? ["📱","🧵","🥫","⚙️","💇"][i]
                : ["🏷️","🧮","📷","📲"][i]}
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
  const data = Object.fromEntries(new FormData(form).entries());

  const { error } = await window.supabaseClient
    .from("workers")
    .insert([{
      name: data.name,
      phone: data.phone,
      place: data.place,
      skill: data.skill,
      experience: data.experience,
      availability: data.availability
    }]);

  if (error) {
    console.error(error);
    toast("Could not save profile. Please try again.");
    return;
  }

  document.getElementById("workerFeedback").innerHTML = `
    <div class="success-note">✓ ${t("saved")}</div>
  `;

  form.reset();
}


// ===================================
// SAVE JOB
// ===================================
async function saveJob(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form).entries());

  const { error } = await window.supabaseClient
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
    }]);

  if (error) {
    console.error(error);
    toast("Could not post job. Please try again.");
    return;
  }

  toast("Job posted successfully!");
  form.reset();
  await renderWorkers();
}

// ===================================
// WORKER RANKING SYSTEM
// ===================================

function experienceLevel(value) {
  const levels = {
    "New": 0,
    "Under 1 year": 1,
    "1–3 years": 2,
    "1-3 years": 2,
    "3+ years": 3
  };

  return levels[value] ?? 0;
}


function compareSkills(workerSkill, jobSkill) {
  const worker = String(workerSkill || "").toLowerCase().trim();
  const job = String(jobSkill || "").toLowerCase().trim();

  if (!worker || !job) {
    return {score: 0, status: t("notMatched")};
  }

  const workerWords = worker.split(/[,;\/\s]+/).filter(Boolean);
  const jobWords = job.split(/[,;\/\s]+/).filter(Boolean);

  const matches = jobWords.filter(word =>
    workerWords.some(w =>
      w === word || w.includes(word) || word.includes(w)
    )
  );

  const percentage = matches.length / jobWords.length;

  if (worker === job || worker.includes(job) || job.includes(worker)) {
    return {score: 50, status: t("matched")};
  }

  if (percentage >= 0.5) {
    return {score: 35, status: t("partial")};
  }

  if (matches.length > 0) {
    return {score: 20, status: t("partial")};
  }

  return {score: 0, status: t("notMatched")};
}


function compareExperience(workerExperience, requiredExperience) {
  const worker = experienceLevel(workerExperience);
  const required = experienceLevel(requiredExperience);

  if (worker >= required) {
    return {score: 30, status: t("matched")};
  }

  if (required - worker === 1) {
    return {score: 15, status: t("partial")};
  }

  return {score: 0, status: t("notMatched")};
}


function compareAvailability(workerAvailability, jobAvailability) {
  if (
    !jobAvailability ||
    jobAvailability === "Any time" ||
    workerAvailability === "Any time" ||
    workerAvailability === jobAvailability
  ) {
    return {score: 10, status: t("matched")};
  }

  return {score: 0, status: t("notMatched")};
}


function compareLocation(workerPlace, jobPlace) {
  const worker = String(workerPlace || "").toLowerCase().trim();
  const job = String(jobPlace || "").toLowerCase().trim();

  if (!worker || !job) {
    return {score: 0, status: t("notMatched")};
  }

  if (
    worker === job ||
    worker.includes(job) ||
    job.includes(worker)
  ) {
    return {score: 10, status: t("matched")};
  }

  return {score: 0, status: t("notMatched")};
}


function calculateScore(worker, job) {
  const skills = compareSkills(worker.skill, job.skill);

  const experience = compareExperience(
    worker.experience,
    job.requiredExperience
  );

  const availability = compareAvailability(
    worker.availability,
    job.availability
  );

  const location = compareLocation(
    worker.place,
    job.place
  );

  const total =
    skills.score +
    experience.score +
    availability.score +
    location.score;

  return {
    total,
    skills,
    experience,
    availability,
    location
  };
}


// ===================================
// DISPLAY RANKED WORKERS
// ===================================


async function renderWorkers() {
  const area = document.getElementById("workerProfiles");

  if (!area) return;

  area.innerHTML = `
    <div class="empty-state">Loading worker profiles...</div>
  `;

  try {
    const [workers, jobs] = await Promise.all([
      getWorkersFromDB(),
      getJobsFromDB()
    ]);

    if (!workers.length) {
      area.innerHTML = `
        <h3>${t("workersTitle")}</h3>
        <div class="empty-state">
          ${t("noWorkers")}
        </div>
      `;
      return;
    }

    if (!jobs.length) {
      area.innerHTML = `
        <h3>${t("workersTitle")}</h3>
        <div class="empty-state">
          ${t("noJob")}
        </div>
      `;
      return;
    }

    const job = jobs[0];

    const rankedWorkers = workers
      .map(worker => ({
        ...worker,
        result: calculateScore(worker, job)
      }))
      .sort((a, b) => b.result.total - a.result.total);

    area.innerHTML = `
      <div style="margin-top:30px">

        <h2>${t("rankingTitle")}</h2>

        <p style="color:#637381">
          ${t("rankingDescription")}
        </p>

        <div class="success-note">
          <strong>${escapeHtml(job.title)}</strong>
          <br>
          ${escapeHtml(job.company)} · ${escapeHtml(job.place)}
          <br>
          ${escapeHtml(job.pay)}
        </div>

        <div class="profile-list">

          ${rankedWorkers.map((worker, index) => {
            const result = worker.result;

            return `
              <article class="profile-card">
                <div style="width:100%">

                  <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">

                    <div>
                      <h3>
                        ${index + 1}. ${escapeHtml(worker.name)}
                      </h3>

                      <p>
                        ${escapeHtml(worker.skill)}
                        ·
                        ${escapeHtml(worker.place)}
                      </p>

                      <span class="tag">
                        ${escapeHtml(worker.experience)}
                      </span>

                      ${index === 0 ? `
                        <span class="tag">
                          ⭐ ${t("bestMatch")}
                        </span>
                      ` : ""}
                    </div>

                    <div style="text-align:right">
                      <strong style="font-size:25px;color:#176b87">
                        ${result.total}/100
                      </strong>
                      <p>${t("score")}</p>
                    </div>

                  </div>

                  <div style="margin-top:16px;line-height:1.9;font-size:14px">

                    <div>
                      ✓ ${t("skillMatch")}: ${result.skills.status}
                      (+${result.skills.score}/50)
                    </div>

                    <div>
                      ✓ ${t("experienceMatch")}: ${result.experience.status}
                      (+${result.experience.score}/30)
                    </div>

                    <div>
                      ✓ ${t("availabilityMatch")}: ${result.availability.status}
                      (+${result.availability.score}/10)
                    </div>

                    <div>
                      ✓ ${t("locationMatch")}: ${result.location.status}
                      (+${result.location.score}/10)
                    </div>

                  </div>

                  <div class="form-actions">
                    <button
                      class="small-button"
                      type="button"
                      data-contact="${escapeHtml(worker.phone || "")}">
                      ${t("contact")}
                    </button>
                  </div>

                </div>
              </article>
            `;
          }).join("")}

        </div>
      </div>
    `;

    area.querySelectorAll("[data-contact]").forEach(button => {
      button.addEventListener("click", () => {
        const phone = button.dataset.contact;

        const message = language === "ta"
          ? "வணக்கம்! Workforce Connect தளத்தில் உங்கள் சுயவிவரத்தைப் பார்த்தேன். உங்களிடம் ஒரு வேலைவாய்ப்பு குறித்து பேச விரும்புகிறேன்."
          : "Hello! I found your profile on Workforce Connect. I would like to discuss a job opportunity with you.";

        openWhatsApp(phone, message);
      });
    });

  } catch (error) {
    console.error("Could not load workers:", error);

    area.innerHTML = `
      <div class="empty-state">
        Could not load worker profiles. Please refresh and try again.
      </div>
    `;
  }
}



// ===================================
// SAMPLE JOBS
// ===================================

const sampleJobs = [
  {
    id: "sample1",
    title: "Tailoring Assistant",
    company: "Local Garment Unit",
    place: "Coimbatore",
    pay: "₹500 / day",
    phone: ""
  },
  {
    id: "sample2",
    title: "Packing Worker",
    company: "Food Products Unit",
    place: "Coimbatore",
    pay: "₹450 / day",
    phone: ""
  },
  {
    id: "sample3",
    title: "Machine Operator",
    company: "Small Manufacturing Unit",
    place: "Coimbatore",
    pay: "₹650 / day",
    phone: ""
  }
];


// ===================================
// DISPLAY JOBS
// ===================================


async function showJobs() {
  const area = document.getElementById("jobsArea");

  if (!area) return;

  area.innerHTML = `
    <div class="empty-state">Loading jobs...</div>
  `;

  try {
    const databaseJobs = await getJobsFromDB();

    const jobs = [
      ...sampleJobs,
      ...databaseJobs
    ];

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
            </div>

            <button class="small-button"
              type="button"
              data-apply="${escapeHtml(job.id)}">
              ${t("apply")}
            </button>

          </article>
        `).join("")}

      </div>
    `;

    area.querySelectorAll("[data-apply]").forEach(btn => {
      btn.addEventListener("click", () => {

        const selectedJob = jobs.find(
          job => String(job.id) === String(btn.dataset.apply)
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

        openWhatsApp(selectedJob.phone, message);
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
        Could not load jobs. Please refresh and try again.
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
  .forEach(btn => {
    btn.addEventListener("click", () => {
      setLanguage(btn.dataset.language);
    });
  });


// HOME SCREEN CARDS

document.querySelectorAll("[data-view]")
  .forEach(btn => {
    btn.addEventListener("click", () => {
      renderView(btn.dataset.view);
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
