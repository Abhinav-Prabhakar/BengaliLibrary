/* The shelf is data. One array, two grids: the course and the guides. */
const BOOKS = /*BOOKS*/[];
const BN = "০১২৩৪৫৬৭৮৯";
const bn = n => String(n).replace(/\d/g, d => BN[+d]);

const $ = (s, r = document) => r.querySelector(s);

function folio(b) {
  const built = !b.soon;
  const el = document.createElement(built ? "a" : "div");
  el.className = "folio" + (built ? "" : " soon");
  el.dataset.level = b.level || "";
  if (built) el.href = b.pdf;
  el.style.setProperty("--c", b.ac);

  const cover = built
    ? `<img src="${b.cover}" alt="${b.short} cover" loading="lazy">`
    : `<span class="ghost">${bn(b.pages)}<br>পাতা</span>`;

  el.innerHTML = `
    <span class="cover">${cover}</span>
    <span class="body">
      <span class="kicker">${b.cat} · ${b.level}</span>
      <h3>${b.bn}</h3>
      <p class="en">${b.short}</p>
      <p>${b.note}</p>
      <span class="meta"><b>${bn(b.pages)}</b> pages
        ${built ? `<span class="go">পড়ুন →</span>` : `<span>প্রস্তুত হচ্ছে</span>`}</span>
    </span>
    <span class="watermark">${b.glyph}</span>`;
  return el;
}

function fill(target, list) {
  const box = $(target);
  list.forEach(b => box.appendChild(folio(b)));
}

const course = BOOKS.filter(b => b.cat === "Course");
const guides = BOOKS.filter(b => b.cat === "Picture guide");
fill("#shelf", course);
fill("#guides-shelf", guides);

const out = BOOKS.filter(b => !b.soon);
$("#s-books").textContent = bn(out.length);
$("#s-pages").textContent = bn(out.reduce((n, b) => n + b.pages, 0));
$("#s-words").textContent = bn(/*WORDS*/989);
