// English version of the Training Mapping Matrix (matrix-en.html).
//
// Same logic as the German matrix in app.js, but it loads the ENG variants
// of each training from the ARLO Public API (codes like "PROMENG-009").
// The `trainings` arrays below are only the offline fallback. They hold the
// German titles from data.js (as of 17.08.2026), because the English titles
// are only available live from ARLO.

const CATEGORIES_EN = [
  {
    id: "kommunikation",
    icon: "message-circle",
    name: "Communication",
    diagnose: "Is it mainly about human interaction? (misunderstandings, conversations, impact)",
    problem: "Misunderstandings, unspoken conflicts, uncertainty in conversations",
    loesung: "Clear messages, confident presence, respectful and effective communication",
    trainings: [
      { title: "Konfliktlösung – Meistere schwierige Gespräche", trainer: "Maximilian Gracz" },
      { title: "Wie du deutliches Feedback selbstbewusst vermittelst", trainer: "Maik Frank" },
      { title: "Spontan reden, souverän begeistern – ganz ohne Skript", trainer: "Michael Geerdts" },
      { title: "Überzeugen & motivieren mit respektvoller Kommunikation", trainer: "Martin Schaible" },
      { title: "Wer fragt, der führt – Fragetechniken aus dem NLP", trainer: "Johannes Mödl" },
    ],
  },
  {
    id: "leadership",
    icon: "compass",
    name: "Leadership",
    diagnose: "Are decisions left pending? Is little responsibility being taken? Is someone moving into a leadership role? Is a feedback culture missing?",
    problem: "Operational overload, micromanagement, uncertainty in the leadership role",
    loesung: "Clear responsibility, relieved leaders, effective and modern collaboration",
    trainings: [
      { title: "Leadership Kickstart: Fit für die erste Führungsrolle", trainer: "Franziska Seidel" },
      { title: "Kernkompetenzen erfolgreicher Führung: Wirksam & praxisnah", trainer: "Michael Krautwald" },
      { title: "Lead smart: Delegieren statt überlasten", trainer: "Michael Krautwald" },
      { title: "Coachen als Führungskraft: Wie du jeden coachen kannst", trainer: "Maik Frank" },
      { title: "Female Leadership: Souverän auftreten & kommunizieren", trainer: "Eva Baumgartner" },
      { title: "Change gestalten: Systematisch, wirksam, persönlich", trainer: "Maximilian Gracz" },
    ],
  },
  {
    id: "ai-skills",
    icon: "bot",
    name: "AI Skills",
    diagnose: "Is it about working with AI, tools or new ways of working? Hesitant to use AI?",
    problem: "Time lost on manual routines, uncertainty with AI tools",
    loesung: "Confident use of AI, smart automation, noticeable efficiency in daily work",
    trainings: [
      { title: "Smart statt hart: Wie KI dir die Arbeit vereinfacht", trainer: "Jan-Philipp Krum" },
      { title: "Co-Pilot Control: KI-Upgrade für Word, Excel & Outlook", trainer: "Martin Schaible" },
      { title: "KI-Agenten in Aktion: Vom Hype zur praktischen Anwendung", trainer: "Nikolaj Ivanov" },
      { title: "Prompt like a Pro! Schreib KI so, dass sie dich versteht", trainer: "Jan-Philipp Krum" },
      { title: "Superhuman durch KI – Dein Upgrade für den Joballtag", trainer: "Martin Schaible" },
      { title: "KI für Präsentationen – Visuell überzeugen in Minuten", trainer: "Jan-Philipp Krum" },
    ],
  },
  {
    id: "mental-health",
    icon: "heart-pulse",
    name: "Mental Health",
    diagnose: "Is it about reducing stress, building resilience or finding inner balance?",
    problem: "Constant stress, risk of burnout, lack of boundaries, mental overload",
    loesung: "Inner calm, resilience, clear boundaries, noticeable relief",
    trainings: [
      { title: "Resilienz – Gelassenheit bei Stress und Ärger", trainer: "Luka Faradsch" },
      { title: "Stressfrei im Job: Achtsamkeit für Fokus & Gelassenheit", trainer: "Sandra Mederer" },
      { title: "Reset nach der Arbeit: Resilienz-Strategien für innere Ruhe", trainer: "Johannes Mödl" },
      { title: "Einführung in Meditation – Ruhe & Klarheit statt Stress", trainer: "Johannes Mödl" },
      { title: "Nein sagen & Grenzen setzen: Schluss mit People Pleasing", trainer: "Luka Faradsch" },
      { title: "Mental Load managen & reduzieren: Für spürbare Entlastung", trainer: "Aurelia Hack" },
    ],
  },
  {
    id: "persoenliche-entwicklung",
    icon: "sprout",
    name: "Personal Development",
    diagnose: "Is it about self-confidence, mindset or personal growth?",
    problem: "Self-doubt, imposter syndrome, limiting beliefs, lack of clarity",
    loesung: "Self-confidence, growth mindset, clear strengths, inner security",
    trainings: [
      { title: "Overcoming Self-Doubt: Challenging Your Inner Critic", trainer: "Helen Barnes" },
      { title: "Mindset: Mehr Motivation, Klarheit und Selbstvertrauen", trainer: "Johannes Mödl" },
      { title: "Growth Mindset: Wie dein Denken über Erfolg entscheidet", trainer: "Thekla Piper" },
      { title: "Entdecke deine Stärken – arbeite leichter & besser", trainer: "Sandra Dettweiler" },
      { title: "Selbstwert erkennen: Mehr Selbstvertrauen und Resilienz", trainer: "Johannes Mödl" },
    ],
  },
  {
    id: "produktivitaet",
    icon: "zap",
    name: "Productivity",
    diagnose: "Is it about time management, focus or efficiency?",
    problem: "Wasted time, lack of focus, distractions, chaos in daily work",
    loesung: "Clear priorities, full concentration, noticeable efficiency, inner order",
    trainings: [
      { title: "Priorisieren & Fokussieren – zwei Produktivitätsbooster", trainer: "Jan-Philipp Krum" },
      { title: "Fokus statt Chaos: Selbstmanagement im hektischen Alltag", trainer: "Anna Wörner" },
      { title: "Endlich konzentriert arbeiten – trotz Mails & Smartphone", trainer: "Sandra Mederer" },
      { title: "Selbstmanagement: Zeit gewinnen & Stress reduzieren", trainer: "Michael Krautwald" },
    ],
  },
  {
    id: "sales-verhandlungen",
    icon: "handshake",
    name: "Sales & Negotiation",
    diagnose: "Is it about selling, negotiating or persuading?",
    problem: "Weak negotiation results, lack of persuasiveness, unresolved objections",
    loesung: "Confident negotiations, strong presence, win-win solutions, persuasive communication",
    trainings: [
      { title: "Cold Calling Mastery: Qualifizierte Leads generieren", trainer: "Benedikt Meuthen" },
      { title: "Überzeugen & motivieren mit respektvoller Kommunikation", trainer: "Martin Schaible" },
      { title: "Verhandlungen meistern: Strategien und Techniken", trainer: "Rodney Younce" },
      { title: "Storytelling – Verkaufen durch Faszination statt Fakten", trainer: "Martin Schaible" },
    ],
  },
];

// ---------- Live training data (ARLO Public API, ENG variants) ----------
const ARLO_PLATFORM_EN = "lotaro-mvp";
const ARLO_EVENTSEARCH_URL_EN = `https://${ARLO_PLATFORM_EN}.arlo.co/api/2012-02-01/pub/resources/eventsearch/`;

const ARLO_CATEGORY_MAP_EN = {
  Communication: "kommunikation",
  Leadership: "leadership",
  "AI Skills": "ai-skills",
  "Mental Health": "mental-health",
  "Personal Development": "persoenliche-entwicklung",
  Productivity: "produktivitaet",
  "Sales & Negotiation": "sales-verhandlungen",
};

function isEnglishEvent(event) {
  return /ENG-\d+$/.test(event.Code || "");
}

const LOW_PLACES_THRESHOLD_EN = 3;

function arloAvailabilityEn(event) {
  if (event.IsFull) return { label: "Fully booked", cls: "full" };
  if (typeof event.PlacesRemaining === "number" && event.PlacesRemaining <= LOW_PLACES_THRESHOLD_EN) {
    return { label: "Few spots left", cls: "low" };
  }
  return { label: "Spots available", cls: "open" };
}

async function fetchArloTrainingsEn() {
  const trainingsByCategory = {};
  let skip = 0;
  const pageSize = 100;

  for (let page = 0; page < 5; page++) {
    const url = `${ARLO_EVENTSEARCH_URL_EN}?format=json&top=${pageSize}&skip=${skip}&fields=Name,Code,Presenters,Categories,ViewUri,EventID,IsFull,PlacesRemaining`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Arlo API ${res.status}`);
    const data = await res.json();
    const items = data.Items || [];

    for (const event of items) {
      if (!isEnglishEvent(event)) continue;
      const categoryId = ARLO_CATEGORY_MAP_EN[event.Categories?.[0]?.Name];
      if (!categoryId) continue;

      const list = (trainingsByCategory[categoryId] ??= new Map());
      if (!list.has(event.Name)) {
        const trainer = (event.Presenters || []).map((p) => p.Name).join(" & ") || "—";
        const catalogUrl = event.ViewUri
          ? `${event.ViewUri.replace("/courses/", "/w/events/")}/${event.EventID}`
          : null;
        list.set(event.Name, { title: event.Name, trainer, url: catalogUrl, status: arloAvailabilityEn(event) });
      }
    }

    if (items.length < pageSize) break;
    skip += pageSize;
  }

  return trainingsByCategory;
}

async function loadLiveTrainingsEn() {
  try {
    const trainingsByCategory = await fetchArloTrainingsEn();
    for (const cat of CATEGORIES_EN) {
      const live = trainingsByCategory[cat.id];
      // No ENG dates in this category right now: show a note instead of
      // the German fallback titles.
      cat.trainings = live && live.size > 0
        ? [...live.values()].sort((a, b) => a.title.localeCompare(b.title, "en"))
        : [];
    }
    renderMatrixEn();
    if (window.lucide) lucide.createIcons();
  } catch (err) {
    console.warn("Arlo live data not available, showing offline fallback:", err);
  }
}

// ---------- Rendering ----------
function renderMatrixEn() {
  const el = document.getElementById("matrix-grid");
  el.innerHTML = CATEGORIES_EN.map(
    (cat) => `
    <div class="card matrix-card">
      <div class="cat-header">
        <div class="icon-badge"><i data-lucide="${cat.icon}"></i></div>
        <h3>${cat.name}</h3>
      </div>
      <p class="diagnose">"${cat.diagnose}"</p>
      <div class="problem-loesung">
        <div class="problem"><div class="label">Less</div><div>${cat.problem}</div></div>
        <div class="loesung"><div class="label">More</div><div>${cat.loesung}</div></div>
      </div>
      <ul class="training-list">
        ${cat.trainings.length === 0
          ? `<li><div class="training-title"><span>No English dates scheduled at the moment. Please check back soon.</span></div></li>`
          : ""}
        ${cat.trainings
          .map(
            (t) => `<li>
              <div class="training-title">
                ${t.url ? `<a href="${t.url}" target="_blank" rel="noopener">${t.title}</a>` : `<span>${t.title}</span>`}
              </div>
              <div class="training-meta">
                ${t.status ? `<span class="status-pill status-${t.status.cls}">${t.status.label}</span>` : ""}
                <span class="trainer">${t.trainer}</span>
              </div>
            </li>`
          )
          .join("")}
      </ul>
    </div>`
  ).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderMatrixEn();
  if (window.lucide) lucide.createIcons();
  loadLiveTrainingsEn();
});
