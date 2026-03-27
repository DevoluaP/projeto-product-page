const colors = [
  { name: "Midnight Black", bg: "#111", emoji: "👟" },
  { name: "Cloud White", bg: "#f5f5f5", emoji: "👟" },
  { name: "Ocean Blue", bg: "#1e40af", emoji: "👟" },
  { name: "Sunset Red", bg: "#991b1b", emoji: "👟" },
  { name: "Forest Green", bg: "#166534", emoji: "👟" },
];

const sizes = ["38", "39", "40", "41", "42", "43", "44", "45"];
const outSizes = ["38", "45"];
let selColor = 0, selSize = null, qty = 1, cartCount = 2, wished = false;

const colorEl = document.getElementById("colorOpts");
colors.forEach((c, i) => {
  const el = document.createElement("div");
  el.className = "color-opt" + (i === 0 ? " active" : "");
  el.style.cssText = `background:${c.bg};border-color:${i === 0 ? "#111" : "transparent"}`;
  el.title = c.name;

  el.addEventListener("click", () => {
    selColor = i;

    document.querySelectorAll(".color-opt").forEach((o, j) => {
      o.classList.toggle("active", j === i);
      o.style.borderColor = j === i ? "#111" : "transparent";
    });

    document.getElementById("colorName").textContent = c.name;
  });

  colorEl.appendChild(el);
});

const sizeEl = document.getElementById("sizeOpts");
sizes.forEach((s) => {
  const el = document.createElement("button");
  el.className = "size-opt" + (outSizes.includes(s) ? " out" : "");
  el.textContent = s;
  el.disabled = outSizes.includes(s);

  el.addEventListener("click", () => {
    if (outSizes.includes(s)) return;
    selSize = s;
    document
      .querySelectorAll(".size-opt:not(.out)")
      .forEach((o) => o.classList.remove("active"));

    el.classList.add("active");
    document.getElementById("sizeName").textContent = `EU ${s}`;
  });

  sizeEl.appendChild(el);
});

const thumbData = [
  { emoji: "👟", bg: "linear-gradient(135deg,#f0f0f5,#e0e0ea)" },
  { emoji: "🏃", bg: "linear-gradient(135deg,#e8f0fe,#d0e0ff)" },
  { emoji: "✨", bg: "linear-gradient(135deg,#fef9e7,#fde68a)" },
  { emoji: "🔍", bg: "linear-gradient(135deg,#f0fdf4,#bbf7d0)" },
];

const thumbsRow = document.getElementById("thumbsRow");
thumbData.forEach((t, i) => {
  const el = document.createElement("div");
  el.className = "thumb" + (i === 0 ? " active" : "");
  el.style.background = t.bg;
  el.textContent = t.emoji;

  el.addEventListener("click", () => {
    document
      .querySelectorAll(".thumb")
      .forEach((th) => th.classList.remove("active"));

    el.classList.add("active");
    document.getElementById("mainEmoji").textContent = t.emoji;
  });

  thumbsRow.appendChild(el);
});

document.getElementById("qtyMinus").addEventListener("click", () => {
  if (qty > 1) {
    qty--;
    document.getElementById("qtyNum").textContent = qty;
  }
});

document.getElementById("qtyPlus").addEventListener("click", () => {
  qty++;
  document.getElementById("qtyNum").textContent = qty;
});

document.getElementById("addToCart").addEventListener("click", () => {
  cartCount += qty;
  document.getElementById("cartBadge").textContent = cartCount;
  
  const btn = document.getElementById("addToCart");
  btn.textContent = "✓ Added!";
  btn.style.background = "#10b981";

  setTimeout(() => {
    btn.textContent = "Add to Cart 🛒";
    btn.style.background = "";
  }, 2000);
});

document.getElementById("wishBtn").addEventListener("click", function () {
  wished = !wished;
  this.textContent = wished ? "❤️" : "🤍";
});

function switchTab(id, btn) {
  document
    .querySelectorAll(".tab-content")
    .forEach((t) => t.classList.remove("active"));

  document
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));

  document.getElementById("tab-" + id).classList.add("active");
  btn.classList.add("active");
}
