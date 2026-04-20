/* ============ Tracklist data ============ */
// Canonical Lemon Pound Cake (2023) tracklist + Spotify track IDs.
// Most album tracks do not have standalone YouTube videos, so clicks open
// the Spotify track page in a new tab. The "Lemon Pound Cake" music video
// stays embedded in the #watch section below.
const TRACKS = [
  { n: 1,  title: "The Police Raid",                    spotify: "3ebjkDc8J5y44Hj1ftK6MT" },
  { n: 2,  title: "Lemon Pound Cake",                   spotify: "21nC1okP6wB2jxXt2IMkoM", highlight: true },
  { n: 3,  title: "Why You Disconnecting My Video Camera", spotify: "5Qysfm8IFcxnzBjey7Vnmx" },
  { n: 4,  title: "I'm A Have A Good Time",             spotify: "1cLI2wDvnse1bzlXqRf65J" },
  { n: 5,  title: "Sign My Titties",                    spotify: "0sRRw5nko0DuCNEm15KRtp" },
  { n: 6,  title: "Wet Tight Energy",                   spotify: "679zLMarH2Fxz6Hei9XTEb" },
  { n: 7,  title: "H.A.D. (Hard Ass Dicc)",             spotify: "17IulTwoUcNnYJrMRJ93Wu" },
  { n: 8,  title: "I Need $",                           spotify: "1NPBJskMRK0hZkG6pto5i5" },
  { n: 9,  title: "Will You Help Me Repair My Door",    spotify: "0qMkclbAhnpIojnfbgm29i" },
  { n: 10, title: "48 Hrs",                             spotify: "1lwVTKhQdIx6XOHMP9yERh" },
  { n: 11, title: "It's All Right",                     spotify: "6bUdAgCJ8ddbxaleQffOJL" },
  { n: 12, title: "Holding On",                         spotify: "37I84RsF8DdYddGnm4YJJ8" },
  { n: 13, title: "It Never Works",                     spotify: "74tYL3dC8WjeqJAWd8zCyN" },
  { n: 14, title: "Some Days When Your Life is Hard",   spotify: "0rfZbwfUZpoaC8CnAM9vcd" },
];

/* ============ Render tracklist ============ */
function renderTracks() {
  const list = document.getElementById("tracklist");
  list.innerHTML = TRACKS.map(t => {
    const href = `https://open.spotify.com/track/${t.spotify}`;
    const star = t.highlight ? ' <span style="color:var(--accent); font-size:14px;">★</span>' : "";
    return `
      <a class="track" href="${href}" target="_blank" rel="noopener" data-n="${t.n}">
        <span class="track-num">${String(t.n).padStart(2, "0")}</span>
        <span class="track-title">${t.title}${star}</span>
        <span class="track-play" aria-label="Play on Spotify">
          <svg width="10" height="10" viewBox="0 0 10 10"><polygon points="2,1 9,5 2,9" fill="currentColor"/></svg>
        </span>
      </a>
    `;
  }).join("");
}
renderTracks();

/* ============ Tweaks ============ */
function applyPalette(p) {
  document.body.dataset.palette = p;
  document.querySelectorAll(".palette-chip").forEach(c => {
    c.classList.toggle("active", c.dataset.palette === p);
  });
}
function applyVariant(v) {
  document.body.dataset.variant = v;
  document.querySelectorAll(".variant-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.variant === v);
  });
}

// Hook up buttons
document.querySelectorAll(".palette-chip").forEach(c => {
  c.addEventListener("click", () => {
    applyPalette(c.dataset.palette);
    postEdit({ palette: c.dataset.palette });
  });
});
document.querySelectorAll(".variant-btn").forEach(b => {
  b.addEventListener("click", () => {
    applyVariant(b.dataset.variant);
    postEdit({ variant: b.dataset.variant });
  });
});

// Apply defaults on load
applyPalette(TWEAK_DEFAULTS.palette || "liberty");
applyVariant(TWEAK_DEFAULTS.variant || "safe");

/* ============ Tweaks host integration ============ */
window.addEventListener("message", (e) => {
  const d = e.data || {};
  if (d.type === "__activate_edit_mode") {
    document.getElementById("tweaksPanel").classList.add("open");
  } else if (d.type === "__deactivate_edit_mode") {
    document.getElementById("tweaksPanel").classList.remove("open");
  }
});

function postEdit(edits) {
  try {
    window.parent.postMessage({ type: "__edit_mode_set_keys", edits }, "*");
  } catch (e) {}
}

function closeTweaks() {
  document.getElementById("tweaksPanel").classList.remove("open");
}
window.closeTweaks = closeTweaks;

// Announce availability AFTER the listener is wired
try {
  window.parent.postMessage({ type: "__edit_mode_available" }, "*");
} catch (e) {}
