/* The shelf is data. The vowels are a small lesson the page gives for free. */

const BOOKS  = /*BOOKS*/[];
const ART    = /*ART*/{};
const VOWELS = /*VOWELS*/[];
const DRAW   = /*DRAW*/[];

const BN = "০১২৩৪৫৬৭৮৯";
const bn = n => String(n).replace(/\d/g, d => BN[+d]);
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const course = BOOKS.filter(b => b.cat === "Course");
const guides = BOOKS.filter(b => b.cat === "Picture guide");

/* ---------------- the vowels ---------------- */
let vpick = 0;
function drawVowels() {
  const grid = $("#vowels");
  grid.innerHTML = "";
  VOWELS.forEach((v, i) => {
    const b = document.createElement("button");
    b.className = i === vpick ? "on" : "";
    b.textContent = v.l;
    b.setAttribute("aria-label", `${v.l} — ${v.r}`);
    b.addEventListener("click", () => { vpick = i; drawVowels(); });
    grid.appendChild(b);
  });
  const v = VOWELS[vpick];
  $("#vdetail").innerHTML = `
    <div class="big">${v.l}</div>
    <div>
      <div class="ro">${v.r}</div>
      <div class="w"><span class="wl">${v.w}</span> <span class="ro">${v.rw}</span></div>
      <div class="g">${v.g}</div>
    </div>`;
}
if (VOWELS.length) drawVowels();

/* ---------------- the word strip ---------------- */
let wlast = -1;
function drawWord() {
  if (!DRAW.length) return;
  let i = Math.floor(Math.random() * DRAW.length);
  if (DRAW.length > 1 && i === wlast) i = (i + 1) % DRAW.length;
  wlast = i;
  const w = DRAW[i];
  $("#wword").textContent = w.w;
  $("#wroman").textContent = w.r;
  $("#wgloss").textContent = w.g;
}
$("#wnext").addEventListener("click", drawWord);
drawWord();

/* ---------------- the plate ---------------- */
if (ART.hero) {
  const fig = $("#plate");
  $("#plateImg").src = ART.hero;
  $("#plateImg").alt = ART.alt || "";
  if (ART.caption) fig.querySelector("figcaption").innerHTML = ART.caption;
  fig.hidden = false;
}

/* ---------------- the leaves ---------------- */
const ROMAN = ["প্রথম", "দ্বিতীয়", "তৃতীয়", "চতুর্থ", "পঞ্চম", "ষষ্ঠ"];

function leaf(b, i) {
  const built = !b.soon;
  const el = document.createElement(built ? "a" : "div");
  el.className = "leaf" + (built ? "" : " soon");
  el.style.setProperty("--c", b.ac);
  if (built) el.href = b.pdf;
  const cover = built
    ? `<img src="${b.cover}" alt="${b.short} cover" loading="lazy">`
    : `<span class="ghost">${bn(b.pages)}<br>পাতা</span>`;
  el.innerHTML = `
    <div class="medal">${bn(i + 1)}</div>
    <div class="body">
      <h3>${b.bn}</h3>
      <div class="en">${ROMAN[i]} খণ্ড · ${b.short} · CEFR ${b.level}</div>
      <p>${b.note}</p>
      <div class="meta">
        <span><b>${bn(b.pages)}</b> পাতা · <b>${bn(36)}</b> অধ্যায় · <b>${bn(4)}</b> টেস্ট</span>
        ${built ? `<span class="go">পড়ুন →</span>` : `<span>প্রস্তুত হচ্ছে</span>`}
      </div>
    </div>
    <div class="cover">${cover}</div>`;
  return el;
}
course.forEach((b, i) => $("#shelf").appendChild(leaf(b, i)));

/* ---------------- the guides ---------------- */
const SAY = {
  g1: "এক কাপ চা।",
  g2: "এক কেজি আলু।",
  g3: "মেট্রো কোথায়?",
  g4: "ঝাল কম।",
  g5: "সাহায্য দরকার।",
};
guides.forEach((b, i) => {
  const built = !b.soon;
  const el = document.createElement(built ? "a" : "div");
  el.className = "folio";
  el.style.setProperty("--c", b.ac);
  if (built) el.href = b.pdf;
  el.innerHTML = `
    <div class="n">${bn(i + 1)}</div>
    <h3>${b.bn}</h3>
    <div class="en">${b.short} · ${b.level}</div>
    <div class="say">${SAY[b.id] || ""}</div>
    <div class="pg">${bn(b.pages)} পাতা${built ? " · PDF" : ""}</div>`;
  $("#guides-shelf").appendChild(el);
});

/* ---------------- the two sheets ---------------- */
const refs = BOOKS.filter(b => b.cat === "Reference");
refs.forEach((b, i) => {
  const el = document.createElement("a");
  el.className = "folio ref";
  el.style.setProperty("--c", b.ac);
  el.href = b.pdf;
  el.innerHTML = `
    <div class="n">${bn(i + 1)}</div>
    <h3>${b.bn}</h3>
    <div class="en">${b.short} · ${bn(b.pages)} pages</div>
    <div class="say">${b.note}</div>
    <div class="pg">${bn(b.pages)} পাতা · PDF</div>`;
  $("#ref-shelf").appendChild(el);
});

/* ---------------- stats ---------------- */
const out = BOOKS.filter(b => !b.soon);
$("#s-books").textContent = bn(out.length);
$("#s-books").nextElementSibling.textContent = out.length === 1 ? "book out" : "books out";
$("#s-pages").textContent = bn(out.reduce((n, b) => n + b.pages, 0));
$("#s-words").textContent = bn(/*WORDS*/987);
$("#chip").textContent = `${bn(6)} খণ্ড`;
