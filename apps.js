// ====================================================
//  EDIT THIS LIST to change the apps shown on the site.
//  status: "Live" | "Beta" | "Coming Soon" | "Soon!"
//  url:    the website for that app (opens in a new tab).
//          Leave as "" and the card shows "Site coming soon".
// ====================================================
const APPS = [
  { name: "Haunt.IOS", icon: "👻", status: "Soon!", url: "https://bypassr888.github.io/Haunt.IOS/",
    desc: "A fast, lightweight Apple location Changer. It works for any app that also has your location, for example, Snapchat. NEEDS A COMPUTER AND A CABLE WITH APPLE DEVELOPER MODE ON!",
    tags: ["Windows", "Apple"] },
  { name: "Mimic", icon: "⌨️", status: "Soon!", url: "",
    desc: "a program that types for you but types like a human! it can make mistakes and fix them for a more real feel!",
    tags: ["Automatic", "Windows"] },
  { name: "Bypassr Notes", icon: "📝", status: "Beta", url: "",
    desc: "Clean, distraction-free notes with instant search and quick capture.",
    tags: ["Web", "Mobile"] },
  { name: "Bypassr Tasks", icon: "✅", status: "Beta", url: "",
    desc: "A simple task manager that stays out of your way and keeps you moving.",
    tags: ["Web", "Productivity"] },
  { name: "Bypassr Clips", icon: "✂️", status: "Coming Soon", url: "",
    desc: "Capture, trim, and share screen clips in seconds.",
    tags: ["Windows", "Media"] },
  { name: "Bypassr Studio", icon: "🎨", status: "Coming Soon", url: "",
    desc: "A creative toolkit for building, editing, and publishing your projects.",
    tags: ["Desktop", "Creative"] },
];

// Makes sure a link goes to the real website.
// "bypassr888.github.io/Haunt.IOS/" becomes "https://bypassr888.github.io/Haunt.IOS/"
function fixUrl(url) {
  url = (url || "").trim();
  if (!url) return "";
  if (/^(https?:)?\/\//i.test(url) || /^(mailto|tel):/i.test(url)) return url;
  return "https://" + url;
}

function renderApps(targetId, limit) {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = APPS.slice(0, limit || APPS.length).map(a => {
    const link = fixUrl(a.url);
    const inner = `
      <div class="icon">${a.icon}</div>
      <h3>${a.name}</h3>
      <p>${a.desc}</p>
      <div class="tags">
        <span class="tag ${a.status === "Live" ? "live" : ""}">${a.status}</span>
        ${a.tags.map(t => `<span class="tag">${t}</span>`).join("")}
      </div>
      <div class="visit">${link ? "Visit site <span>↗</span>" : "Site coming soon"}</div>`;
    return link
      ? `<a class="card card-link" href="${link}" target="_blank" rel="noopener noreferrer" aria-label="${a.name} (opens in a new tab)">${inner}</a>`
      : `<article class="card">${inner}</article>`;
  }).join("");
}
