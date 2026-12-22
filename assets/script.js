// USTAWIENIA
const EMAIL = 'biuro.kompleksowesprzatanie@gmail.com';

// Opinie z Google wczytają się same po wpisaniu klucza Places API (New).
// Klucz MUSI być w Google Cloud ograniczony do domeny strony i do Places API,
// bo każdy może go zobaczyć w kodzie. Instrukcja: README.md.
const GOOGLE_API_KEY = '';
const PLACE_ID = 'ChIJoYKd_iK4HkcR0qbj3pf8Bfg';

// Okno ze ściągaczką
const wipe = document.querySelector('.wipe');
const pane = document.querySelector('.window');
if (wipe && pane) {
  const hint = pane.querySelector('.window-hint');
  let frame = 0;
  // Pozycja jest zapisana tylko w przeglądarce gościa i tylko do północy.
  // Pierwsze wejście danego dnia zaczyna się od brudnego okna.
  const KEY = 'sciagaczka';
  const today = () => new Date().toLocaleDateString('sv-SE');
  let day = today();
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify({ day: today(), value: Number(wipe.value) })); } catch { /* brak dostępu do pamięci */ }
  };
  const load = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && saved.day === today() && saved.value >= 0 && saved.value <= 100) return saved.value;
      localStorage.removeItem(KEY);
    } catch { /* brak dostępu do pamięci */ }
    return 0;
  };
  const draw = () => {
    frame = 0;
    pane.style.setProperty('--p', wipe.value / 100);
    const text = wipe.value > 96 ? 'Gotowe. Teraz Twoje okna?' : 'Przesuń ściągaczkę';
    if (hint.textContent !== text) hint.textContent = text;
  };
  const resetAtMidnight = () => {
    if (day === today()) return;
    day = today();
    wipe.value = load();
    draw();
  };
  setInterval(resetAtMidnight, 15000);
  document.addEventListener('visibilitychange', resetAtMidnight);
  window.addEventListener('pageshow', resetAtMidnight);
  wipe.addEventListener('change', save);
  // Najwyżej jedno rysowanie na klatkę ekranu
  wipe.addEventListener('input', () => { if (!frame) frame = requestAnimationFrame(draw); });
  // Strzałki przesuwają o 5%, a mysz i palec płynnie
  wipe.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key];
    if (!step) return;
    e.preventDefault();
    wipe.value = Number(wipe.value) + step;
    wipe.dispatchEvent(new Event('input'));
    save();
  });
  wipe.value = load();
  draw();
}

// Wybór rodzaju miejsca. Bez JavaScriptu widać wszystkie opisy.
const tabs = document.querySelector('.tabs');
const panels = [...document.querySelectorAll('.panel')];
if (tabs) {
  const show = (id) => {
    panels.forEach((p) => { p.hidden = p.id !== id; });
    tabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.panel === id)));
  };
  tabs.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) show(b.dataset.panel);
  });
  tabs.hidden = false;
  show(panels[0].id);
}

// Przyciski „Zapytaj” ustawiają temat w formularzu
const form = document.querySelector('.form');
document.querySelectorAll('[data-topic]').forEach((a) => {
  a.addEventListener('click', () => { if (form) form.elements.usluga.value = a.dataset.topic; });
});

// Formularz: sprawdza dane i otwiera gotową wiadomość w programie pocztowym
if (form) {
  const setError = (field, text) => {
    field.setAttribute('aria-invalid', String(Boolean(text)));
    document.getElementById(field.getAttribute('aria-describedby')).textContent = text;
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { usluga, imie, telefon, szczegoly } = form.elements;
    const status = form.querySelector('.status');
    const digits = telefon.value.replace(/\D/g, '').replace(/^(00)?48(?=\d{9}$)/, '');
    const badName = !imie.value.trim();
    const badPhone = digits.length !== 9;
    setError(imie, badName ? 'Wpisz imię.' : '');
    setError(telefon, badPhone ? 'Wpisz 9 cyfr, na przykład 600 100 200.' : '');
    status.hidden = true;
    if (badName) { imie.focus(); return; }
    if (badPhone) { telefon.focus(); return; }
    const body = [
      `Co sprzątamy: ${usluga.value}`,
      `Imię: ${imie.value.trim()}`,
      `Telefon: ${telefon.value.trim()}`,
      `Szczegóły: ${szczegoly.value.trim() || 'brak'}`
    ].join('\r\n');
    status.hidden = false;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Bezpłatna wizja: ' + usluga.value)}&body=${encodeURIComponent(body)}`;
  });
}

// Opinie z Google
async function loadReviews() {
  const list = document.querySelector('.review-list');
  if (!GOOGLE_API_KEY || !list) return;
  const res = await fetch(`https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=pl`, {
    headers: { 'X-Goog-Api-Key': GOOGLE_API_KEY, 'X-Goog-FieldMask': 'rating,userRatingCount,reviews' }
  });
  if (!res.ok) throw new Error(`Google Places: ${res.status}`);
  const place = await res.json();
  if (place.rating && place.userRatingCount) {
    const rating = place.rating.toLocaleString('pl-PL', { minimumFractionDigits: 1 });
    document.querySelector('.score-number').textContent = rating;
    document.querySelector('.score-count').textContent = `Liczba opinii: ${place.userRatingCount}`;
    document.querySelector('.score svg').toggleAttribute('hidden', place.rating < 4.95);
  }
  const add = (parent, tag, text, cls) => {
    const el = document.createElement(tag);
    el.textContent = text;
    if (cls) el.className = cls;
    parent.append(el);
    return el;
  };
  (place.reviews || []).forEach((r) => {
    const li = document.createElement('li');
    const author = r.authorAttribution || {};
    add(li, 'p', `Ocena: ${r.rating} na 5`);
    add(li, 'p', (r.originalText || r.text || {}).text || '');
    const by = add(li, 'p', '', 'author');
    const a = add(by, 'a', author.displayName || 'Użytkownik Google');
    if (/^https:\/\//.test(author.uri || '')) { a.href = author.uri; a.target = '_blank'; a.rel = 'noopener'; }
    add(li, 'p', r.relativePublishTimeDescription || '');
    list.append(li);
  });
  list.hidden = !list.children.length;
}
loadReviews().catch((err) => console.warn(err));
