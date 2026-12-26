/* =========================================================
   MOBILERIA LEANDRA — main.js
   Gjithë JavaScript-i i faqes. Çdo pjesë kontrollon fillimisht
   nëse elementi ekziston në faqe, që skripta të punojë në çdo faqe.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSlider();
  initReveal();
  initCounters();
  initKatalogu();
  initKategoria();
  initBallinaProduktet();
  initDetajet();
  initFavoritet();
  initLightbox();
  initDeshmite();
  initFaq();
  initTabs();
  initKalkulatori();
  initKontakti();
  initNewsletter();
  initTopBtn();
  initMedia();
  perditesoNumrinEFavoriteve();
  const viti = document.getElementById('viti');
  if (viti) viti.textContent = new Date().getFullYear();
});

/* ================= NAVBAR ================= */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
  }

  // Nën-menytë (dropdown) hapen me klikim në celular
  document.querySelectorAll('.has-dropdown > .dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', e => {
      if (window.innerWidth <= 1100) {
        e.preventDefault();
        toggle.parentElement.classList.toggle('open');
      }
    });
  });

  // Shëno linkun aktiv sipas faqes ku jemi
  const faqja = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .dropdown-menu a').forEach(link => {
    if (link.getAttribute('href') === faqja) {
      link.classList.add('active');
      const prind = link.closest('.has-dropdown');
      if (prind) prind.querySelector('.dropdown-toggle').classList.add('active');
    }
  });
}

/* ================= SLIDER NË BALLINË ================= */
function initSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.getElementById('sliderDots');
  if (!slides.length || !dots) return;

  let aktual = 0;
  let intervali;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Fotoja ' + (i + 1));
    dot.addEventListener('click', () => { shko(i); rinis(); });
    dots.appendChild(dot);
  });

  function shko(i) {
    slides[aktual].classList.remove('active');
    dots.children[aktual].classList.remove('active');
    aktual = (i + slides.length) % slides.length;
    slides[aktual].classList.add('active');
    dots.children[aktual].classList.add('active');
  }
  function rinis() {
    clearInterval(intervali);
    intervali = setInterval(() => shko(aktual + 1), 5000);
  }

  const prev = document.getElementById('prevSlide');
  const next = document.getElementById('nextSlide');
  if (prev) prev.addEventListener('click', () => { shko(aktual - 1); rinis(); });
  if (next) next.addEventListener('click', () => { shko(aktual + 1); rinis(); });
  rinis();
}

/* ================= ANIMACION GJATË SCROLL ================= */
function initReveal() {
  const elementet = document.querySelectorAll('.reveal');
  if (!elementet.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.15 });
  elementet.forEach(el => obs.observe(el));
}

/* ================= NUMRATORËT (STATISTIKAT) ================= */
function initCounters() {
  const numrat = document.querySelectorAll('.counter');
  if (!numrat.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const synimi = +el.dataset.target;
      const kohezgjatja = 1600;
      const fillimi = performance.now();
      function hap(koha) {
        const p = Math.min((koha - fillimi) / kohezgjatja, 1);
        el.textContent = Math.floor(p * synimi);
        if (p < 1) requestAnimationFrame(hap);
        else el.textContent = synimi;
      }
      requestAnimationFrame(hap);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  numrat.forEach(n => obs.observe(n));
}

/* ================= FAVORITET (localStorage) ================= */
function merrFavoritet() {
  try { return JSON.parse(localStorage.getItem('favoritet')) || []; }
  catch (e) { return []; }
}
function ruajFavoritet(lista) {
  try { localStorage.setItem('favoritet', JSON.stringify(lista)); } catch (e) {}
}
function eshteFavorit(id) { return merrFavoritet().includes(id); }
function nderroFavorit(id) {
  let lista = merrFavoritet();
  if (lista.includes(id)) {
    lista = lista.filter(x => x !== id);
    shfaqNjoftim('U hoq nga favoritet');
  } else {
    lista.push(id);
    shfaqNjoftim('U shtua te favoritet ♥');
  }
  ruajFavoritet(lista);
  perditesoNumrinEFavoriteve();
}
function perditesoNumrinEFavoriteve() {
  const n = merrFavoritet().length;
  document.querySelectorAll('.fav-count').forEach(el => {
    el.textContent = n;
    el.style.display = n ? 'inline-flex' : 'none';
  });
}

/* Njoftim i vogël (toast) poshtë djathtas */
function shfaqNjoftim(teksti) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
  }
  toast.textContent = teksti;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* ================= KARTELA E PRODUKTIT ================= */
function kartelaProduktit(p) {
  const kat = KATEGORITE[p.kat];
  const fav = eshteFavorit(p.id);
  return `
    <article class="pr-card reveal" data-cat="${p.kat}">
      <a href="produkti.html?id=${p.id}" class="pr-img">
        <img src="${p.img}" alt="${p.emri}" loading="lazy" />
        ${p.eRe ? '<span class="pr-badge">E re</span>' : ''}
      </a>
      <button class="pr-fav ${fav ? 'active' : ''}" data-id="${p.id}" aria-label="Shto te favoritet" title="Favorit">
        ${fav ? '♥' : '♡'}
      </button>
      <div class="pr-info">
        <a href="${kat.faqja}" class="pr-cat">${kat.emri}</a>
        <h3><a href="produkti.html?id=${p.id}">${p.emri}</a></h3>
        <p>${p.materiali}</p>
        <a href="produkti.html?id=${p.id}" class="pr-link">Shiko detajet →</a>
      </div>
    </article>`;
}

function shfaqProduktet(kontejneri, lista) {
  if (!lista.length) {
    kontejneri.innerHTML = '<p class="bosh">Nuk u gjet asnjë produkt. Provoni një kërkim tjetër.</p>';
    return;
  }
  kontejneri.innerHTML = lista.map(kartelaProduktit).join('');
  lidhButonatFavorit(kontejneri);
  initReveal();
}

function lidhButonatFavorit(kontejneri, pasNdryshimit) {
  kontejneri.querySelectorAll('.pr-fav').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = +btn.dataset.id;
      nderroFavorit(id);
      const fav = eshteFavorit(id);
      btn.classList.toggle('active', fav);
      btn.textContent = fav ? '♥' : '♡';
      if (pasNdryshimit) pasNdryshimit();
    });
  });
}

/* ================= KATALOGU (produktet.html) ================= */
function initKatalogu() {
  const grid = document.getElementById('katalogGrid');
  if (!grid) return;

  const kerkimi = document.getElementById('kerkimi');
  const renditja = document.getElementById('renditja');
  const vetemTeReja = document.getElementById('vetemTeReja');
  const numri = document.getElementById('numriRezultateve');
  const butonat = document.querySelectorAll('.filter-btn');

  // Nëse vjen nga një link si produktet.html?kat=kuzhina
  let filtri = new URLSearchParams(location.search).get('kat') || 'all';

  function perditeso() {
    const teksti = kerkimi.value.trim().toLowerCase();
    let lista = PRODUKTET.filter(p =>
      (filtri === 'all' || p.kat === filtri) &&
      (!vetemTeReja.checked || p.eRe) &&
      (p.emri.toLowerCase().includes(teksti) ||
       p.materiali.toLowerCase().includes(teksti) ||
       p.ngjyra.toLowerCase().includes(teksti))
    );
    if (renditja.value === 'a-z') lista.sort((a, b) => a.emri.localeCompare(b.emri, 'sq'));
    if (renditja.value === 'z-a') lista.sort((a, b) => b.emri.localeCompare(a.emri, 'sq'));
    if (renditja.value === 'te-rejat') lista.sort((a, b) => b.eRe - a.eRe);
    numri.textContent = lista.length;
    shfaqProduktet(grid, lista);
  }

  butonat.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filtri);
    btn.addEventListener('click', () => {
      butonat.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filtri = btn.dataset.filter;
      perditeso();
    });
  });
  kerkimi.addEventListener('input', perditeso);
  renditja.addEventListener('change', perditeso);
  vetemTeReja.addEventListener('change', perditeso);
  perditeso();
}

/* ================= FAQET E KATEGORIVE ================= */
function initKategoria() {
  const grid = document.getElementById('kategoriaGrid');
  if (!grid) return;
  const lista = PRODUKTET.filter(p => p.kat === grid.dataset.kat);
  shfaqProduktet(grid, lista);
  const n = document.getElementById('numriKategorise');
  if (n) n.textContent = lista.length;
}

/* ================= PRODUKTET NË BALLINË ================= */
function initBallinaProduktet() {
  const grid = document.getElementById('ballinaGrid');
  if (!grid) return;
  shfaqProduktet(grid, PRODUKTET.filter(p => p.eRe).slice(0, 6));
}

/* ================= DETAJET E PRODUKTIT (produkti.html?id=..) ================= */
function initDetajet() {
  const vendi = document.getElementById('detajet');
  if (!vendi) return;

  const id = +new URLSearchParams(location.search).get('id') || 1;
  const p = PRODUKTET.find(x => x.id === id) || PRODUKTET[0];
  const kat = KATEGORITE[p.kat];
  document.title = p.emri + ' — Mobileria Leandra';

  document.getElementById('breadcrumbKat').innerHTML = `<a href="${kat.faqja}">${kat.emri}</a>`;
  document.getElementById('breadcrumbEmri').textContent = p.emri;

  // Fotot e tjera nga e njëjta kategori shërbejnë si galeri e vogël
  const fotot = [p.img, ...PRODUKTET.filter(x => x.kat === p.kat && x.id !== p.id).slice(0, 3).map(x => x.img)];

  vendi.innerHTML = `
    <div class="det-galeria">
      <figure class="det-foto-kryesore">
        <img id="fotoKryesore" src="${p.img}" alt="${p.emri}" />
        <button class="det-zoom" id="detZoom" aria-label="Zmadho">⤢</button>
      </figure>
      <div class="det-thumbs">
        ${fotot.map((f, i) => `<button class="det-thumb ${i === 0 ? 'active' : ''}" data-src="${f}"><img src="${f}" alt="Foto ${i + 1}" /></button>`).join('')}
      </div>
    </div>
    <div class="det-info">
      <span class="section-tag">${kat.emri}</span>
      <h1 class="section-title">${p.emri}</h1>
      <div class="divider"></div>
      <p class="det-pershkrimi">${p.pershkrimi}</p>
      <dl class="det-specs">
        <div><dt>Materiali</dt><dd>${p.materiali}</dd></div>
        <div><dt>Ngjyra</dt><dd>${p.ngjyra}</dd></div>
        <div><dt>Përmasat</dt><dd>Sipas matjeve tuaja</dd></div>
        <div><dt>Garancia</dt><dd>5 vjet</dd></div>
      </dl>
      <h3 class="det-nentitull">Veçoritë</h3>
      <ul class="det-vecorite">${p.vecorite.map(v => `<li>${v}</li>`).join('')}</ul>
      <div class="det-butonat">
        <a href="kontakti.html?produkti=${encodeURIComponent(p.emri)}" class="btn-primary">Kërko ofertë</a>
        <button class="btn-outline" id="detFav"></button>
        <a href="kalkulatori.html" class="btn-secondary">Llogarit çmimin</a>
      </div>
    </div>`;

  // Ndërrimi i fotos kryesore
  const kryesore = document.getElementById('fotoKryesore');
  vendi.querySelectorAll('.det-thumb').forEach(t => {
    t.addEventListener('click', () => {
      vendi.querySelectorAll('.det-thumb').forEach(x => x.classList.remove('active'));
      t.classList.add('active');
      kryesore.style.opacity = 0;
      setTimeout(() => { kryesore.src = t.dataset.src; kryesore.style.opacity = 1; }, 200);
    });
  });
  document.getElementById('detZoom').addEventListener('click', () => hapLightbox([kryesore.src], 0));

  // Butoni i favoritit
  const favBtn = document.getElementById('detFav');
  const vendosTekstin = () => favBtn.textContent = eshteFavorit(p.id) ? '♥ Në favoritet' : '♡ Shto te favoritet';
  vendosTekstin();
  favBtn.addEventListener('click', () => { nderroFavorit(p.id); vendosTekstin(); });

  // Produkte të ngjashme
  const ngjashme = document.getElementById('teNgjashme');
  if (ngjashme) shfaqProduktet(ngjashme, PRODUKTET.filter(x => x.kat === p.kat && x.id !== p.id).slice(0, 3));
}

/* ================= FAQJA E FAVORITEVE ================= */
function initFavoritet() {
  const grid = document.getElementById('favoritetGrid');
  if (!grid) return;
  const bosh = document.getElementById('favoritetBosh');
  const pastro = document.getElementById('pastroFavoritet');

  function shfaq() {
    const lista = PRODUKTET.filter(p => merrFavoritet().includes(p.id));
    bosh.style.display = lista.length ? 'none' : 'block';
    pastro.style.display = lista.length ? 'inline-flex' : 'none';
    grid.innerHTML = lista.map(kartelaProduktit).join('');
    lidhButonatFavorit(grid, shfaq);
    initReveal();
  }
  pastro.addEventListener('click', () => {
    if (confirm('A jeni të sigurt që doni t\'i fshini të gjitha favoritet?')) {
      ruajFavoritet([]);
      perditesoNumrinEFavoriteve();
      shfaq();
    }
  });
  shfaq();
}

/* ================= LIGHTBOX (galeria e projekteve) ================= */
let lbFotot = [], lbIndeksi = 0;

function hapLightbox(fotot, indeksi, titujt) {
  let lb = document.getElementById('lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.innerHTML = `
      <button class="lb-mbyll" aria-label="Mbyll">✕</button>
      <button class="lb-prev" aria-label="Para">‹</button>
      <figure><img alt="" /><figcaption></figcaption></figure>
      <button class="lb-next" aria-label="Pas">›</button>`;
    document.body.appendChild(lb);
    lb.querySelector('.lb-mbyll').onclick = mbyllLightbox;
    lb.querySelector('.lb-prev').onclick = () => levizLightbox(-1);
    lb.querySelector('.lb-next').onclick = () => levizLightbox(1);
    lb.addEventListener('click', e => { if (e.target === lb) mbyllLightbox(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') mbyllLightbox();
      if (e.key === 'ArrowLeft') levizLightbox(-1);
      if (e.key === 'ArrowRight') levizLightbox(1);
    });
  }
  lbFotot = fotot.map((src, i) => ({ src, titull: titujt ? titujt[i] : '' }));
  lbIndeksi = indeksi;
  const kaShume = lbFotot.length > 1;
  lb.querySelector('.lb-prev').style.display = kaShume ? '' : 'none';
  lb.querySelector('.lb-next').style.display = kaShume ? '' : 'none';
  vendosLightbox();
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function vendosLightbox() {
  const lb = document.getElementById('lightbox');
  const f = lbFotot[lbIndeksi];
  lb.querySelector('img').src = f.src;
  lb.querySelector('figcaption').textContent =
    (f.titull ? f.titull + ' — ' : '') + (lbIndeksi + 1) + ' / ' + lbFotot.length;
}
function levizLightbox(d) {
  lbIndeksi = (lbIndeksi + d + lbFotot.length) % lbFotot.length;
  vendosLightbox();
}
function mbyllLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function initLightbox() {
  const grupi = document.querySelectorAll('[data-lightbox]');
  if (!grupi.length) return;

  const filtrat = document.querySelectorAll('.galeri-filter');
  filtrat.forEach(btn => btn.addEventListener('click', () => {
    filtrat.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    grupi.forEach(el => {
      const shfaq = btn.dataset.filter === 'all' || el.dataset.cat === btn.dataset.filter;
      el.classList.toggle('hidden', !shfaq);
    });
  }));

  grupi.forEach(el => {
    el.addEventListener('click', () => {
      const teDukshme = [...grupi].filter(x => !x.classList.contains('hidden'));
      hapLightbox(
        teDukshme.map(x => x.querySelector('img').src),
        teDukshme.indexOf(el),
        teDukshme.map(x => x.dataset.titull)
      );
    });
  });
}

/* ================= DËSHMITË E KLIENTËVE (slider) ================= */
function initDeshmite() {
  const deshmite = document.querySelectorAll('.deshmi');
  if (!deshmite.length) return;
  let i = 0;
  const pikat = document.getElementById('deshmiPikat');
  deshmite.forEach((_, k) => {
    const b = document.createElement('button');
    b.className = 'slider-dot' + (k === 0 ? ' active' : '');
    b.setAttribute('aria-label', 'Dëshmia ' + (k + 1));
    b.onclick = () => shfaq(k);
    pikat.appendChild(b);
  });
  function shfaq(k) {
    deshmite[i].classList.remove('active');
    pikat.children[i].classList.remove('active');
    i = k;
    deshmite[i].classList.add('active');
    pikat.children[i].classList.add('active');
  }
  setInterval(() => shfaq((i + 1) % deshmite.length), 6000);
}

/* ================= FAQ — ACCORDION + KËRKIM ================= */
function initFaq() {
  const pyetjet = document.querySelectorAll('.faq-item');
  if (!pyetjet.length) return;

  // Kur hapet njëra pyetje, mbyllen të tjerat
  pyetjet.forEach(p => {
    p.addEventListener('toggle', () => {
      if (p.open) pyetjet.forEach(x => { if (x !== p) x.open = false; });
    });
  });

  const kerko = document.getElementById('faqKerko');
  const asnje = document.getElementById('faqAsnje');
  if (kerko) {
    kerko.addEventListener('input', () => {
      const t = kerko.value.trim().toLowerCase();
      let gjetur = 0;
      pyetjet.forEach(p => {
        const ka = p.textContent.toLowerCase().includes(t);
        p.style.display = ka ? '' : 'none';
        if (ka) gjetur++;
      });
      asnje.style.display = gjetur ? 'none' : 'block';
    });
  }
}

/* ================= TABS (sherbimet.html) ================= */
function initTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  if (!tabs.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });
}

/* ================= KALKULATORI I ÇMIMIT ================= */
function initKalkulatori() {
  const forma = document.getElementById('kalkulatoriForm');
  if (!forma) return;

  // Çmime orientuese për metër (ndryshojini sipas nevojës)
  const cmimiBaze = { kuzhina: 380, garderobe: 320, 'dhoma-gjumi': 290, ndenjes: 250 };
  const shtesaMateriali = { laminat: 1, mdf: 1.25, akrilik: 1.45, dru: 1.8 };

  const gjatesia = document.getElementById('gjatesia');
  const gjatesiaVlera = document.getElementById('gjatesiaVlera');
  const rezultati = document.getElementById('rezultati');
  const shiriti = document.getElementById('shiritiCmimit');

  function llogarit() {
    const lloji = forma.lloji.value;
    const materiali = forma.materiali.value;
    const m = +gjatesia.value;
    gjatesiaVlera.textContent = m.toFixed(1) + ' m';

    let totali = cmimiBaze[lloji] * m * shtesaMateriali[materiali];
    const shtesat = [];
    forma.querySelectorAll('input[name="shtesa"]:checked').forEach(ch => {
      totali += +ch.dataset.cmimi;
      shtesat.push(ch.parentElement.textContent.trim());
    });
    if (forma.montimi.checked) shtesat.push('Montim falas');

    const min = Math.round(totali * 0.9 / 10) * 10;
    const max = Math.round(totali * 1.1 / 10) * 10;
    rezultati.innerHTML = `
      <span class="rez-label">Çmimi orientues</span>
      <strong>${min.toLocaleString('de-DE')} € – ${max.toLocaleString('de-DE')} €</strong>
      <small>${shtesat.length ? 'Përfshin: ' + shtesat.join(', ') : 'Pa shtesa'}</small>`;
    shiriti.value = Math.min(totali, 10000);
  }

  forma.addEventListener('input', llogarit);
  forma.addEventListener('reset', () => setTimeout(llogarit, 0));
  forma.addEventListener('submit', e => {
    e.preventDefault();
    const teksti = encodeURIComponent(
      forma.lloji.options[forma.lloji.selectedIndex].text + ', ' + gjatesia.value + ' m');
    location.href = 'kontakti.html?produkti=' + teksti;
  });
  llogarit();
}

/* ================= FORMULARI I KONTAKTIT ================= */
function initKontakti() {
  const forma = document.getElementById('contactForm');
  if (!forma) return;

  // Nëse vjen nga faqja e produktit, plotësohet fusha "Projekti"
  const nga = new URLSearchParams(location.search).get('produkti');
  if (nga) forma.project.value = nga;

  const mesazhi = forma.message;
  const numeruesi = document.getElementById('numeruesi');
  mesazhi.addEventListener('input', () => {
    numeruesi.textContent = mesazhi.value.length + ' / 500';
  });

  const rregullat = {
    name: v => v.length >= 3 || 'Shkruani emrin dhe mbiemrin (të paktën 3 shkronja).',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Shkruani një email të vlefshëm.',
    number: v => /^\+?[0-9\s]{8,15}$/.test(v) || 'Numri duhet të ketë 8–15 shifra.',
    project: v => v.length > 0 || 'Zgjidhni ose shkruani projektin.',
    message: v => v.length >= 10 || 'Mesazhi duhet të ketë të paktën 10 shkronja.'
  };

  function kontrollo(emri) {
    const fusha = forma[emri];
    const rez = rregullat[emri](fusha.value.trim());
    const gabimi = document.getElementById(emri + 'Error');
    if (rez === true) {
      gabimi.textContent = '';
      fusha.classList.remove('invalid');
      return true;
    }
    gabimi.textContent = rez;
    fusha.classList.add('invalid');
    return false;
  }

  Object.keys(rregullat).forEach(emri => {
    forma[emri].addEventListener('blur', () => kontrollo(emri));
  });

  forma.addEventListener('submit', e => {
    e.preventDefault();
    const teMira = Object.keys(rregullat).map(kontrollo).every(Boolean);
    const sukses = document.getElementById('formSuccess');
    if (!teMira) {
      sukses.style.display = 'none';
      return;
    }
    // Mesazhi ruhet në shfletues (pa server)
    try {
      const mesazhet = JSON.parse(localStorage.getItem('mesazhet') || '[]');
      mesazhet.push({
        emri: forma.name.value.trim(), email: forma.email.value.trim(),
        numri: forma.number.value.trim(), projekti: forma.project.value.trim(),
        mesazhi: mesazhi.value.trim(), data: new Date().toLocaleString('sq-AL')
      });
      localStorage.setItem('mesazhet', JSON.stringify(mesazhet));
    } catch (err) {}

    sukses.textContent = `✓ Faleminderit, ${forma.name.value.trim().split(' ')[0]}! Mesazhi u pranua. Do t'ju kontaktojmë së shpejti.`;
    sukses.style.display = 'block';
    forma.reset();
    numeruesi.textContent = '0 / 500';
  });
}

/* ================= NEWSLETTER NË FOOTER ================= */
function initNewsletter() {
  document.querySelectorAll('.newsletter-form').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      const email = f.querySelector('input').value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        shfaqNjoftim('Shkruani një email të vlefshëm');
        return;
      }
      shfaqNjoftim('U regjistruat me sukses!');
      f.reset();
    });
  });
}

/* ================= BUTONI "NË FILLIM" ================= */
function initTopBtn() {
  const btn = document.getElementById('topBtn');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.style.display = window.scrollY > 300 ? 'block' : 'none';
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ================= MEDIA TE PROJEKTET ================= */
function initMedia() {
  const mediat = document.querySelectorAll('#media video, #media audio');
  if (!mediat.length) return;

  // Kur niset njëra (video ose audio), ndalen të tjerat
  mediat.forEach(m => m.addEventListener('play', () => {
    mediat.forEach(tjeter => { if (tjeter !== m) tjeter.pause(); });
  }));

  // Disku rrotullohet vetëm sa luan muzika
  const muzika = document.getElementById('muzika');
  const disku = document.getElementById('disku');
  if (muzika && disku) {
    muzika.addEventListener('play', () => disku.classList.add('luan'));
    ['pause', 'ended'].forEach(ng => muzika.addEventListener(ng, () => disku.classList.remove('luan')));
  }
}
