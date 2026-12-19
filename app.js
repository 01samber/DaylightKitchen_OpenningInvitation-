const WHATSAPP_NUMBER = "96178800398";
const MAX_GUESTS = 20;
const MAX_SALADS = 20;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const SALADS = [
  {
    id: "tropical",
    name: "Tropical Crab Salad",
    note: "Crab, mango and citrus",
    icon: `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="32" cy="50" rx="18" ry="5" fill="#D7EAF3"/>
        <path d="M16 36c2 10 9 16 16 16s14-6 16-16H16Z" fill="#F7FCFE" stroke="#4F87A0" stroke-width="2"/>
        <ellipse cx="32" cy="30" rx="11" ry="8" fill="#E38B6A"/>
        <circle cx="27" cy="28" r="1.6" fill="#fff"/>
        <circle cx="37" cy="28" r="1.6" fill="#fff"/>
        <path d="M20 26c-4-2-6-6-4-9M44 26c4-2 6-6 4-9" stroke="#E38B6A" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M22 34c-5 1-8 4-8 7M42 34c5 1 8 4 8 7" stroke="#E38B6A" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="22" cy="40" r="3.2" fill="#F0C75A"/>
        <circle cx="42" cy="40" r="3" fill="#7EADC4"/>
      </svg>
    `,
  },
  {
    id: "caesar",
    name: "Chicken Caesar Salad",
    note: "Chicken, romaine and parmesan",
    icon: `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="32" cy="50" rx="18" ry="5" fill="#D7EAF3"/>
        <path d="M16 36c2 10 9 16 16 16s14-6 16-16H16Z" fill="#F7FCFE" stroke="#4F87A0" stroke-width="2"/>
        <path d="M18 34c3-12 10-16 16-8 4-8 12-7 14 4-7 1-12 6-15 11-3-4-9-6-15-7Z" fill="#6FA3B8"/>
        <path d="M24 30c3-6 8-8 12-3" stroke="#4F87A0" stroke-width="1.8"/>
        <rect x="35" y="27" width="9" height="6" rx="2" fill="#E8C98A"/>
        <circle cx="27" cy="36" r="2.4" fill="#F0C75A"/>
      </svg>
    `,
  },
  {
    id: "bbq",
    name: "Smokey BBQ Mango Chicken Salad",
    note: "Chicken, mango and smoke",
    icon: `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="32" cy="50" rx="18" ry="5" fill="#D7EAF3"/>
        <path d="M16 36c2 10 9 16 16 16s14-6 16-16H16Z" fill="#F7FCFE" stroke="#4F87A0" stroke-width="2"/>
        <ellipse cx="38" cy="30" rx="9" ry="10" fill="#F0C75A"/>
        <path d="M38 20c2-3 5-4 7-3" stroke="#C9A24A" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M20 34c3-8 9-10 13-5 1 4-2 8-6 10-4-1-7-3-7-5Z" fill="#6FA3B8"/>
        <path d="M23 22c1-3 0-6-1-8M28 21c1-3 0-6-1-8" stroke="#9BB8C4" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `,
  },
  {
    id: "cobb",
    name: "Shrimp Cobb Salad",
    note: "Shrimp, egg and avocado",
    icon: `
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="32" cy="50" rx="18" ry="5" fill="#D7EAF3"/>
        <path d="M16 36c2 10 9 16 16 16s14-6 16-16H16Z" fill="#F7FCFE" stroke="#4F87A0" stroke-width="2"/>
        <path d="M20 33c4-9 11-11 15-5 3 5-1 10-7 12-5-1-8-4-8-7Z" fill="#6FA3B8"/>
        <path d="M36 24c6 0 10 4 9 9-4 2-8 1-11-2 0-3 1-6 2-7Z" fill="#E38B6A"/>
        <circle cx="26" cy="28" r="3.6" fill="#F4E2A8"/>
        <circle cx="26" cy="28" r="1.6" fill="#F0C75A"/>
        <ellipse cx="33" cy="35" rx="4" ry="2.6" fill="#8FBF7A"/>
      </svg>
    `,
  },
];

const state = {
  guests: 1,
  salads: Object.fromEntries(SALADS.map((salad) => [salad.id, 0])),
};

const screens = {
  cover: document.getElementById("screen-cover"),
  invite: document.getElementById("screen-invite"),
  rsvp: document.getElementById("screen-rsvp"),
};

const guestCountEl = document.getElementById("guestCount");
const saladListEl = document.getElementById("saladList");
const orderTotalEl = document.getElementById("orderTotal");
const guestSummaryEl = document.getElementById("guestSummary");
const formNoteEl = document.getElementById("formNote");
const sendOverlay = document.getElementById("sendOverlay");
const veil = document.getElementById("veil");

let currentScreen = "cover";
let transitioning = false;

function popOutput(el) {
  if (!el) return;
  el.classList.remove("is-pop");
  void el.offsetWidth;
  el.classList.add("is-pop");
}

function revealLetter() {
  const items = [...document.querySelectorAll(".letter .fade-up")];
  items.forEach((item, index) => {
    item.classList.remove("is-in");
    item.style.transitionDelay = reduceMotion ? "0ms" : `${120 + index * 80}ms`;
  });

  window.requestAnimationFrame(() => {
    items.forEach((item) => item.classList.add("is-in"));
  });
}

function playVeil() {
  if (reduceMotion) return;
  veil.classList.remove("is-on");
  void veil.offsetWidth;
  veil.classList.add("is-on");
}

function showScreen(name) {
  if (transitioning || name === currentScreen) return;

  const next = screens[name];
  const current = screens[currentScreen];
  transitioning = true;
  playVeil();

  current.classList.remove("is-active");
  current.classList.add("is-leaving");

  next.hidden = false;
  next.classList.remove("is-leaving");

  window.setTimeout(() => {
    next.classList.add("is-active");
    current.hidden = true;
    current.classList.remove("is-leaving");
    currentScreen = name;
    transitioning = false;
    window.scrollTo(0, 0);
    if (name === "invite") {
      document.querySelector(".invite-scroll").scrollTop = 0;
      revealLetter();
      inviteGlass.refresh();
    }
    if (name === "rsvp") {
      rsvpGlass.refresh();
    }
  }, reduceMotion ? 0 : 180);
}

function saladTotal() {
  return Object.values(state.salads).reduce((sum, qty) => sum + qty, 0);
}

function renderSalads() {
  saladListEl.innerHTML = SALADS.map(
    (salad) => `
      <li class="salad-item" data-item="${salad.id}">
        <span class="salad-icon">${salad.icon}</span>
        <div class="salad-copy">
          <h4>${salad.name}</h4>
          <p>${salad.note}</p>
        </div>
        <div class="stepper" data-salad="${salad.id}">
          <button type="button" class="step-btn" data-dir="-1" aria-label="Fewer ${salad.name}">−</button>
          <output aria-live="polite">${state.salads[salad.id]}</output>
          <button type="button" class="step-btn" data-dir="1" aria-label="More ${salad.name}">+</button>
        </div>
      </li>
    `
  ).join("");
  updateTotals();
}

function updateTotals() {
  guestCountEl.textContent = String(state.guests);
  guestSummaryEl.textContent =
    state.guests === 1 ? "1 guest" : `${state.guests} guests`;
  const total = saladTotal();
  orderTotalEl.textContent =
    total === 1 ? "1 salad selected" : `${total} salads selected`;

  SALADS.forEach((salad) => {
    const item = saladListEl.querySelector(`[data-item="${salad.id}"]`);
    if (item) item.classList.toggle("is-chosen", state.salads[salad.id] > 0);
  });
}

function changeGuests(delta) {
  state.guests = Math.min(MAX_GUESTS, Math.max(1, state.guests + delta));
  showNote("");
  updateTotals();
  popOutput(guestCountEl);
}

function changeSalad(id, delta) {
  const next = Math.min(MAX_SALADS, Math.max(0, state.salads[id] + delta));
  state.salads[id] = next;
  const output = saladListEl.querySelector(`[data-salad="${id}"] output`);
  if (output) output.textContent = String(next);
  showNote("");
  updateTotals();
  popOutput(output);
}

function buildMessage() {
  const lines = [
    "Hello Daylight Kitchen,",
    "",
    "Yes, I will be attending the official opening!",
    "",
    "Saturday, December 19th | 6:00 PM",
    `Number of people attending: ${state.guests}`,
    "",
    "Pre-order:",
  ];

  SALADS.forEach((salad) => {
    lines.push(`${salad.name} -----> x${state.salads[salad.id]}`);
  });

  lines.push("", "See you on the sunny side!");
  return lines.join("\n");
}

function showNote(message) {
  formNoteEl.hidden = !message;
  formNoteEl.textContent = message || "";
}

function sendReservation() {
  if (state.guests < 1) {
    showNote("Please add the number of people attending.");
    return;
  }
  if (saladTotal() < 1) {
    showNote("Please choose at least one salad for your pre-order.");
    formNoteEl.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  showNote("");
  sendOverlay.hidden = false;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
  window.setTimeout(() => {
    window.location.assign(url);
  }, reduceMotion ? 200 : 800);
}

function bindGlassScroll(scroller, rail) {
  if (!scroller || !rail) return;

  const thumb = rail.querySelector(".glass-thumb");
  let hideTimer = 0;

  function update(show) {
    const maxScroll = scroller.scrollHeight - scroller.clientHeight;
    if (maxScroll <= 4) {
      rail.classList.remove("is-visible", "is-scrolling");
      return;
    }

    const track = rail.clientHeight;
    const thumbHeight = Math.max(42, (scroller.clientHeight / scroller.scrollHeight) * track);
    const top = (scroller.scrollTop / maxScroll) * (track - thumbHeight);
    thumb.style.height = `${thumbHeight}px`;
    thumb.style.transform = `translateY(${top}px)`;

    if (!show) return;

    rail.classList.add("is-visible", "is-scrolling");
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      rail.classList.remove("is-scrolling");
      rail.classList.remove("is-visible");
    }, 1100);
  }

  scroller.addEventListener("scroll", () => update(true), { passive: true });
  scroller.addEventListener("touchstart", () => update(true), { passive: true });
  window.addEventListener("resize", () => update(false));
  update(false);

  return {
    refresh() {
      update(false);
    },
  };
}

function startDust() {
  const canvas = document.getElementById("dust");
  if (!canvas || reduceMotion) return;

  const ctx = canvas.getContext("2d");
  const particles = [];

  function resize() {
    canvas.width = canvas.clientWidth * devicePixelRatio;
    canvas.height = canvas.clientHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  function spawn() {
    particles.length = 0;
    const count = Math.round((canvas.clientWidth * canvas.clientHeight) / 14000);
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * canvas.clientWidth,
        y: Math.random() * canvas.clientHeight,
        r: Math.random() * 1.8 + 0.4,
        s: Math.random() * 0.38 + 0.08,
        a: Math.random() * 0.4 + 0.12,
        hue: Math.random() > 0.35 ? "79, 135, 160" : "201, 162, 74",
      });
    }
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    particles.forEach((p) => {
      p.y -= p.s;
      p.x += Math.sin((p.y + p.r) / 28) * 0.15;
      if (p.y < -4) {
        p.y = canvas.clientHeight + 4;
        p.x = Math.random() * canvas.clientWidth;
      }
      ctx.beginPath();
      ctx.fillStyle = `rgba(${p.hue}, ${p.a})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(tick);
  }

  resize();
  spawn();
  tick();
  window.addEventListener("resize", () => {
    resize();
    spawn();
  });
}

document.getElementById("openInvitation").addEventListener("click", () => {
  showScreen("invite");
});

document.getElementById("attendBtn").addEventListener("click", (event) => {
  event.currentTarget.classList.add("is-pressed");
  window.setTimeout(() => showScreen("rsvp"), reduceMotion ? 0 : 280);
});

document.getElementById("backBtn").addEventListener("click", () => {
  showScreen("invite");
});

document.querySelector('[data-stepper="guests"]').addEventListener("click", (event) => {
  const button = event.target.closest("[data-dir]");
  if (!button) return;
  changeGuests(Number(button.dataset.dir));
});

saladListEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-dir]");
  const stepper = event.target.closest("[data-salad]");
  if (!button || !stepper) return;
  changeSalad(stepper.dataset.salad, Number(button.dataset.dir));
});

document.getElementById("sendBtn").addEventListener("click", sendReservation);

renderSalads();
const inviteGlass = bindGlassScroll(
  document.querySelector(".invite-scroll"),
  document.querySelector('.glass-rail[data-scroll="invite"]')
);
const rsvpGlass = bindGlassScroll(
  document.querySelector(".rsvp-scroll"),
  document.querySelector('.glass-rail[data-scroll="rsvp"]')
);
startDust();
