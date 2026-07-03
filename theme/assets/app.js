/*
 * Project Pulse — shared client-side behaviour for the static showcase.
 * Handles theme toggling, the app shell (top bar + nav), and small render helpers.
 */

/* ------------------------------------------------------------------ */
/* Theme                                                               */
/* ------------------------------------------------------------------ */

function applyStoredTheme() {
  const stored = localStorage.getItem("pp-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const dark = stored ? stored === "dark" : prefersDark;
  document.documentElement.classList.toggle("dark", dark);
}

function toggleTheme() {
  const dark = !document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem("pp-theme", dark ? "dark" : "light");
  updateThemeButtons();
}

function updateThemeButtons() {
  const dark = document.documentElement.classList.contains("dark");
  document.querySelectorAll("[data-theme-icon]").forEach((el) => {
    el.innerHTML = dark ? ICONS.sun : ICONS.moon;
  });
}

/* ------------------------------------------------------------------ */
/* Icons (inline SVG, Apple-ish line style)                            */
/* ------------------------------------------------------------------ */

const ICONS = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" class="h-5 w-5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  summary: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6"><path d="M3 13h8V3H3zM13 21h8V11h-8zM13 3v6h8V3zM3 17v4h8v-4z"/></svg>',
  features: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6"><path d="M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  issues: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
  documents: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
  paperclip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
  logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
};

/* ------------------------------------------------------------------ */
/* App shell (top bar + bottom/desktop nav)                            */
/* ------------------------------------------------------------------ */

const NAV_ITEMS = [
  { key: "summary", label: "Summary", href: "index.html", icon: "summary" },
  { key: "features", label: "Features", href: "features.html", icon: "features" },
  { key: "issues", label: "Issues", href: "issues.html", icon: "issues" },
  { key: "documents", label: "Documents", href: "documents.html", icon: "documents" },
];

function renderShell(active) {
  const topNav = NAV_ITEMS.map((item) => {
    const on = item.key === active;
    return `<a href="${item.href}" class="rounded-full px-4 py-2 text-sm font-medium transition ${
      on
        ? "bg-white/70 text-neutral-900 shadow-glass ring-1 ring-white/50 backdrop-blur-glass dark:bg-white/15 dark:text-white dark:ring-white/15 dark:shadow-glass-dark"
        : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
    }">${item.label}</a>`;
  }).join("");

  const bottomNav = NAV_ITEMS.map((item) => {
    const on = item.key === active;
    return `<a href="${item.href}" class="flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-medium transition ${
      on ? "text-brand-600 dark:text-brand-400" : "text-neutral-400 dark:text-neutral-500"
    }">${ICONS[item.icon]}<span>${item.label}</span></a>`;
  }).join("");

  const header = document.getElementById("app-header");
  if (header) {
    header.innerHTML = `
      <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a href="index.html" class="flex items-center gap-2">
          <span class="grid h-9 w-9 place-items-center rounded-2xl bg-brand-600 text-white shadow-glass ring-1 ring-white/30">${ICONS.logo}</span>
          <span class="text-[17px] font-semibold tracking-tight">Project Pulse</span>
        </a>
        <div class="flex items-center gap-2">
          <nav class="hidden items-center gap-1 md:flex">${topNav}</nav>
          <button onclick="toggleTheme()" aria-label="Toggle theme"
            class="grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-white/40 text-neutral-600 shadow-glass backdrop-blur-glass transition hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:text-neutral-300 dark:shadow-glass-dark dark:hover:bg-white/10">
            <span data-theme-icon></span>
          </button>
        </div>
      </div>`;
  }

  const nav = document.getElementById("app-bottomnav");
  if (nav) {
    nav.innerHTML = `
      <div class="mx-auto flex max-w-5xl items-stretch px-2">${bottomNav}</div>`;
  }

  updateThemeButtons();
}

/* ------------------------------------------------------------------ */
/* Status / priority helpers                                           */
/* ------------------------------------------------------------------ */

const STATUS_STYLES = {
  "Not Started": "bg-neutral-100 text-neutral-500 ring-neutral-200 dark:bg-neutral-800 dark:text-neutral-400 dark:ring-neutral-700",
  "In Progress": "bg-sky-50 text-sky-600 ring-sky-200 dark:bg-sky-500/10 dark:text-sky-400 dark:ring-sky-500/20",
  "Completed": "bg-emerald-50 text-emerald-600 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20",
};

// Feature status is derived from completion % (no stored status).
//   0 -> Not Started, 1..99 -> In Progress, 100 -> Completed
function deriveFeatureStatus(pct) {
  if (pct <= 0) return "Not Started";
  if (pct >= 100) return "Completed";
  return "In Progress";
}

const PRIORITY_STYLES = {
  High: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400",
  Medium: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  Low: "bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400",
};

const ISSUE_STATUS_STYLES = {
  Created: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  Accepted: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  Rejected: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400",
};

// Issue types with a dot colour + badge styling.
const ISSUE_TYPES = [
  { name: "Bug Report", hint: "Something is broken or not working as expected.", dot: "bg-rose-500", badge: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400" },
  { name: "Change Request", hint: "An enhancement or change to existing behaviour.", dot: "bg-indigo-500", badge: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400" },
  { name: "Task", hint: "A piece of work that needs doing.", dot: "bg-sky-500", badge: "bg-sky-50 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400" },
  { name: "Improvement", hint: "Optimize or refine an existing feature.", dot: "bg-emerald-500", badge: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" },
  { name: "Question / Investigation", hint: "A question or something to look into.", dot: "bg-amber-500", badge: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400" },
];

function typeMeta(name) {
  return ISSUE_TYPES.find((t) => t.name === name) || ISSUE_TYPES[1];
}

function typePill(name) {
  const t = typeMeta(name);
  return `<span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${t.badge}"><span class="h-1.5 w-1.5 rounded-full ${t.dot}"></span>${name}</span>`;
}

function progressColor(pct) {
  if (pct >= 80) return "bg-emerald-500";
  if (pct >= 50) return "bg-sky-500";
  if (pct >= 25) return "bg-amber-500";
  return "bg-rose-500";
}

function statusPill(status) {
  return `<span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${STATUS_STYLES[status] || ""}">${status}</span>`;
}

// Pill for a feature's derived status (from its completion %).
function featureStatusPill(pct) {
  return statusPill(deriveFeatureStatus(pct));
}

// Small neutral label pill (feature tags).
function tagPill(tag) {
  return `<span class="inline-flex items-center rounded-md bg-neutral-900/5 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-500 ring-1 ring-inset ring-neutral-900/5 dark:bg-white/10 dark:text-neutral-300 dark:ring-white/10">${tag}</span>`;
}

function progressBar(pct) {
  return `<div class="h-2 w-full overflow-hidden rounded-full bg-neutral-900/10 dark:bg-white/10">
      <div class="h-full rounded-full ${progressColor(pct)}" style="width:${pct}%"></div>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* Threaded comments (shared by feature + issue detail)                */
/* Max 2 layers: a top-level comment + one level of replies.           */
/* Demo only — not persisted.                                          */
/* ------------------------------------------------------------------ */

function mountComments(targetId, mountSelector) {
  const mount = typeof mountSelector === "string" ? document.querySelector(mountSelector) : mountSelector;
  if (!mount) return;

  const seed = (typeof COMMENTS !== "undefined" && COMMENTS[targetId]) || [];
  // Deep-ish clone so the demo's edits don't mutate the shared sample data.
  let data = seed.map((c) => ({ ...c, replies: (c.replies || []).map((r) => ({ ...r })) }));

  const today = () => new Date().toISOString().slice(0, 10);
  const initials = (name) => name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  const avatar = (c) => `<div class="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-semibold ${
    c.system
      ? "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400"
      : "bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400"
  }">${c.system ? "!" : initials(c.author)}</div>`;

  const bubble = (c) => `<div class="min-w-0 flex-1 rounded-2xl rounded-tl-sm bg-white/55 p-3.5 shadow-glass backdrop-blur-glass backdrop-saturate-150 ring-1 ring-white/40 dark:bg-neutral-900/45 dark:shadow-glass-dark dark:ring-white/10">
      <div class="flex flex-wrap items-center gap-x-2 gap-y-0.5">
        <span class="text-sm font-semibold">${c.author}</span>
        <span class="rounded-full bg-neutral-100 px-1.5 py-0.5 text-[10px] font-medium text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">${c.role}</span>
        <span class="text-xs text-neutral-400">${c.date}</span>
        ${c.system ? `<span class="rounded-full bg-rose-50 px-1.5 py-0.5 text-[10px] font-medium text-rose-500 dark:bg-rose-500/10 dark:text-rose-400">system</span>` : ""}
      </div>
      <p class="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">${c.body}</p>
    </div>`;

  function template() {
    const count = data.reduce((n, c) => n + 1 + c.replies.length, 0);
    const thread = data.length
      ? data
          .map(
            (c, i) => `
      <div class="space-y-3">
        <div class="flex gap-3">
          ${avatar(c)}
          <div class="min-w-0 flex-1">
            ${bubble(c)}
            ${c.system ? "" : `<button type="button" data-reply="${i}" class="mt-1 ml-1 text-xs font-medium text-brand-600 hover:underline dark:text-brand-400">Reply</button>`}
            <form data-replyform="${i}" class="mt-2 hidden items-center gap-2">
              <input data-replyname placeholder="Your name" class="w-28 shrink-0 rounded-lg border border-white/40 bg-white/40 px-2 py-1.5 text-xs outline-none backdrop-blur-glass focus:border-brand-500 dark:border-white/10 dark:bg-white/5" />
              <input data-replybody placeholder="Write a reply…" class="min-w-0 flex-1 rounded-lg border border-white/40 bg-white/40 px-2 py-1.5 text-xs outline-none backdrop-blur-glass focus:border-brand-500 dark:border-white/10 dark:bg-white/5" />
              <button type="submit" class="shrink-0 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700">Reply</button>
            </form>
          </div>
        </div>
        ${
          c.replies.length
            ? `<div class="ml-12 space-y-3 border-l border-white/40 pl-4 dark:border-white/10">
          ${c.replies.map((r) => `<div class="flex gap-3">${avatar(r)}${bubble(r)}</div>`).join("")}
        </div>`
            : ""
        }
      </div>`
          )
          .join("")
      : `<p class="rounded-2xl border border-dashed border-neutral-300 p-6 text-center text-sm text-neutral-400 dark:border-neutral-700">No comments yet. Be the first to share feedback.</p>`;

    return `
      <h2 class="mb-4 flex items-center gap-2 text-sm font-semibold">Feedback &amp; comments
        <span class="rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">${count}</span>
      </h2>
      <div class="space-y-4">${thread}</div>
      <form data-newcomment class="mt-5 rounded-2xl border border-white/40 bg-white/55 p-4 shadow-glass backdrop-blur-glass backdrop-saturate-150 dark:border-white/10 dark:bg-neutral-900/45 dark:shadow-glass-dark">
        <label class="text-xs font-medium text-neutral-400">Your name</label>
        <input data-name type="text" placeholder="e.g. Aisha Rahman" class="mt-1 mb-3 w-full rounded-xl border border-white/40 bg-white/40 px-3 py-2 text-sm outline-none backdrop-blur-glass focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/5" />
        <label class="text-xs font-medium text-neutral-400">Comment</label>
        <textarea data-body rows="3" placeholder="Share your feedback…" class="mt-1 w-full resize-none rounded-xl border border-white/40 bg-white/40 px-3 py-2 text-sm outline-none backdrop-blur-glass focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 dark:border-white/10 dark:bg-white/5"></textarea>
        <div class="mt-3 flex items-center justify-between">
          <p class="text-xs text-neutral-400">Replies are limited to two levels. Demo only — not saved.</p>
          <button type="submit" class="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 active:scale-95">Post</button>
        </div>
      </form>`;
  }

  function render() {
    mount.innerHTML = template();

    mount.querySelector("[data-newcomment]").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = mount.querySelector("[data-name]").value.trim() || "Guest";
      const body = mount.querySelector("[data-body]").value.trim();
      if (!body) return;
      data = data.concat([{ author: name, role: "Stakeholder", date: today(), body, replies: [] }]);
      render();
    });

    mount.querySelectorAll("[data-reply]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const form = mount.querySelector(`[data-replyform="${btn.dataset.reply}"]`);
        form.classList.toggle("hidden");
        form.classList.toggle("flex");
        const inp = form.querySelector("[data-replybody]");
        if (inp) inp.focus();
      });
    });

    mount.querySelectorAll("[data-replyform]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const i = +form.dataset.replyform;
        const name = form.querySelector("[data-replyname]").value.trim() || "Guest";
        const body = form.querySelector("[data-replybody]").value.trim();
        if (!body) return;
        data[i].replies = data[i].replies.concat([{ author: name, role: "Stakeholder", date: today(), body }]);
        render();
      });
    });
  }

  render();
}

/* ------------------------------------------------------------------ */
/* Boot                                                                */
/* ------------------------------------------------------------------ */

applyStoredTheme();
window.addEventListener("DOMContentLoaded", () => {
  const active = document.body.getAttribute("data-active");
  renderShell(active);
});
