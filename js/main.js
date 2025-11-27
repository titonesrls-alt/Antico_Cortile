document.addEventListener('DOMContentLoaded', () => {
  // i18n dictionary
  const dict = {
    it: {
      'site.title': 'Casa vacanze Antico Cortile',
      'site.subtitle': 'Un angolo di relax nel cuore della città',
      'tabs.structure': 'Struttura',
      'tabs.rooms': 'Stanze',
      'tabs.checkin': 'Check-in',
      'tabs.contacts': 'Contatti',
      'structure.title': 'La nostra struttura',
      'structure.description': "Placeholder: inserisci qui un testo descrittivo della struttura e della città (storia, attrazioni, servizi...)",
      'structure.gallery1': 'Facciata e ingresso',
      'structure.gallery2': 'Hall e aree comuni',
      'structure.gallery3': 'Panorama della città',
      'rooms.title': 'Le nostre camere',
      'rooms.subtitle': 'Seleziona una scheda per visualizzare le foto e i dettagli.',
      'rooms.ciclamino': 'Ciclamino',
      'rooms.ciclaminoDesc': 'Camera matrimoniale con vista.',
      'rooms.gelsomino': 'Gelsomino',
      'rooms.gelsominoDesc': 'Camera doppia confortevole.',
      'contacts.title': 'Contatti',
      'contacts.name': 'Casa Vacanze Antico Cortile',
      'contacts.address1': 'Via Francesco Angileri 32',
      'contacts.address2': '91025 Marsala (TP)',
      'contacts.phoneLabel': '+39 331 232 3632',
      'contacts.emailLabel': 'info@antico-cortile.com',
      'footer.text': 'Casa vacanze Antico Cortile — Tutti i diritti riservati',
      'carousel.prev': 'Immagine precedente',
      'carousel.next': 'Immagine successiva',
      'gallery.empty': 'Nessuna immagine disponibile.'
    },
    en: {
      'site.title': 'Antico Cortile Holiday Home',
      'site.subtitle': 'A relaxing retreat in the heart of the city',
      'tabs.structure': 'Property',
      'tabs.rooms': 'Rooms',
      'tabs.checkin': 'Check-in',
      'tabs.contacts': 'Contacts',
      'structure.title': 'Our property',
      'structure.description': 'Placeholder: add a descriptive text about the property and the city (history, attractions, services...)',
      'structure.gallery1': 'Facade and entrance',
      'structure.gallery2': 'Lobby and common areas',
      'structure.gallery3': 'City panorama',
      'rooms.title': 'Our rooms',
      'rooms.subtitle': 'Select a tab to view photos and details.',
      'rooms.ciclamino': 'Cyclamen',
      'rooms.ciclaminoDesc': 'Double room with a view.',
      'rooms.gelsomino': 'Jasmine',
      'rooms.gelsominoDesc': 'Comfortable twin room.',
      'contacts.title': 'Contacts',
      'contacts.name': 'Antico Cortile Holiday Home',
      'contacts.address1': 'Via Francesco Angileri 32',
      'contacts.address2': '91025 Marsala (TP)',
      'contacts.phoneLabel': '+39 331 232 3632',
      'contacts.emailLabel': 'info@antico-cortile.com',
      'footer.text': 'Antico Cortile Holiday Home — All rights reserved',
      'carousel.prev': 'Previous image',
      'carousel.next': 'Next image',
      'gallery.empty': 'No images available.'
    }
  };

  function applyLang(lang) {
    const strings = dict[lang] || dict.it;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (strings[key] !== undefined) el.textContent = strings[key];
    });
    document.querySelectorAll('.carousel-button.prev').forEach(b => b.setAttribute('aria-label', strings['carousel.prev']));
    document.querySelectorAll('.carousel-button.next').forEach(b => b.setAttribute('aria-label', strings['carousel.next']));
  }

  // language switcher
  const toggle = document.getElementById('lang-toggle');
  const menu = document.getElementById('lang-menu');
  const currentFlag = document.getElementById('current-flag');
  function setCurrentUI(lang) {
    if (currentFlag) currentFlag.textContent = lang === 'en' ? '🇬🇧' : '🇮🇹';
    menu.querySelectorAll('li').forEach(li => li.setAttribute('aria-selected', li.dataset.lang === lang ? 'true' : 'false'));
  }
  toggle?.addEventListener('click', e => { e.stopPropagation(); menu.classList.toggle('open'); toggle.setAttribute('aria-expanded', menu.classList.contains('open')); });
  document.addEventListener('click', () => menu.classList.remove('open'));
  menu?.addEventListener('click', e => { const li = e.target.closest('li'); if (!li) return; const lang = li.dataset.lang; localStorage.setItem('lang', lang); setCurrentUI(lang); applyLang(lang); menu.classList.remove('open'); });
  const savedLang = localStorage.getItem('lang') || 'it'; setCurrentUI(savedLang); applyLang(savedLang);

  // tabs
  const tabs = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');
  function activateTab(btn) { tabs.forEach(t => t.setAttribute('aria-selected', 'false')); panels.forEach(p => p.setAttribute('data-active', 'false')); btn.setAttribute('aria-selected', 'true'); const target = document.getElementById(btn.dataset.target); if (target) target.setAttribute('data-active', 'true'); }
  tabs.forEach(btn => btn.addEventListener('click', () => activateTab(btn)));

  // room selection + carousel
  const roomCards = document.querySelectorAll('.room-card');
  const gallery = document.getElementById('room-gallery');
  const rooms = {
    ciclamino: ['images/rooms/ciclamino-1.jpg','images/rooms/ciclamino-2.jpg','images/rooms/ciclamino-3.jpg'],
    gelsomino: ['images/rooms/gelsomino-1.jpg','images/rooms/gelsomino-2.jpg','images/rooms/gelsomino-3.jpg']
  };
  function showRoom(roomKey, cardEl) {
    roomCards.forEach(c => c.classList.remove('selected')); if (cardEl) cardEl.classList.add('selected'); const imgs = rooms[roomKey] || []; gallery.innerHTML = ''; if (imgs.length === 0) { const p = document.createElement('p'); p.setAttribute('data-i18n', 'gallery.empty'); p.textContent = (document.documentElement.lang === 'en') ? 'No images available.' : 'Nessuna immagine disponibile.'; gallery.appendChild(p); return; }
    let index = 0; const carousel = document.createElement('div'); carousel.className = 'carousel'; carousel.setAttribute('role','region'); carousel.setAttribute('aria-roledescription','carousel'); carousel.setAttribute('tabindex','0');
    const btnPrev = document.createElement('button'); btnPrev.className = 'carousel-button prev'; btnPrev.setAttribute('aria-label', (document.documentElement.lang === 'en') ? 'Previous image' : 'Immagine precedente'); btnPrev.innerHTML = '‹';
    const btnNext = document.createElement('button'); btnNext.className = 'carousel-button next'; btnNext.setAttribute('aria-label', (document.documentElement.lang === 'en') ? 'Next image' : 'Immagine successiva'); btnNext.innerHTML = '›';
    const fig = document.createElement('figure'); const img = document.createElement('img'); img.alt = `${roomKey} foto 1`; img.src = imgs[index]; const caption = document.createElement('figcaption'); caption.textContent = `1 di ${imgs.length}`; fig.appendChild(img); fig.appendChild(caption);
    function update(){ img.src = imgs[index]; img.alt = `${roomKey} foto ${index+1}`; caption.textContent = `${index+1} di ${imgs.length}`; }
    btnPrev.addEventListener('click', ()=>{ index = (index - 1 + imgs.length) % imgs.length; update(); });
    btnNext.addEventListener('click', ()=>{ index = (index + 1) % imgs.length; update(); });
    carousel.addEventListener('keydown', (e)=>{ if(e.key === 'ArrowLeft') { e.preventDefault(); btnPrev.click(); } if(e.key === 'ArrowRight') { e.preventDefault(); btnNext.click(); } });
    carousel.appendChild(btnPrev); carousel.appendChild(fig); carousel.appendChild(btnNext); gallery.appendChild(carousel);
  }
  roomCards.forEach(card=>{ card.addEventListener('click', ()=> showRoom(card.dataset.room, card)); card.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showRoom(card.dataset.room, card); } }); });

  // set year
  const y = new Date().getFullYear(); const yearEl = document.getElementById('year'); if(yearEl) yearEl.textContent = y;

  // --- Check-in form handling (backend via fetch multipart) ---
  const API_BASE = (window.APP_CONFIG && window.APP_CONFIG.API_BASE_URL)
    ? window.APP_CONFIG.API_BASE_URL.replace(/\/+$/, '')
    : '';
  const CHECKIN_ENDPOINT = `${API_BASE}/api/checkin`;

  const checkinForm = document.getElementById('checkinForm');
  const checkinStatus = document.getElementById('checkinStatus');
  const guestsCountEl = document.getElementById('guestsCount');
  const guestDetailsContainer = document.getElementById('guestDetailsContainer');

  function renderGuestFields(count){
    guestDetailsContainer.innerHTML = '';
    const attachmentsContainer = document.getElementById('attachmentsContainer'); if(attachmentsContainer) attachmentsContainer.innerHTML = '';
    const n = Math.max(1, Math.min(20, Number(count)||1));
    for(let i=1;i<=n;i++){
      const wrapper = document.createElement('div'); wrapper.className = 'guest-row'; wrapper.innerHTML = `\n        <label>Nome ospite ${i}\n          <input type="text" name="guest_${i}_firstname" required>\n        </label>\n        <label>Cognome ospite ${i}\n          <input type="text" name="guest_${i}_lastname" required>\n        </label>\n      `; guestDetailsContainer.appendChild(wrapper);
      if(attachmentsContainer){ const fileRow = document.createElement('div'); fileRow.className = 'guest-file-row'; fileRow.innerHTML = `\n          <label>Documento ospite ${i}\n            <input type="file" name="guest_${i}_id" id="guest_${i}_id" accept="image/*,.pdf" required>\n          </label>\n        `; attachmentsContainer.appendChild(fileRow); }
    }
  }

  if(guestsCountEl && guestDetailsContainer){ renderGuestFields(guestsCountEl.value || 1); guestsCountEl.addEventListener('change', ()=> renderGuestFields(guestsCountEl.value)); }

  if(checkinForm){
    checkinForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      checkinStatus.textContent = 'Invio in corso…';
      try{
        const formData = new FormData(checkinForm);
        // Invio diretto multipart: gli <input type="file"> includono automaticamente i file
        // Timeout di 35s per attendere il cold start del backend su Render
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 35000);
        const resp = await fetch(CHECKIN_ENDPOINT, { 
          method: 'POST', 
          body: formData,
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        const data = await resp.json().catch(()=>({}));
        if(!resp.ok || !data.ok){
          const msg = data && data.error ? data.error : `HTTP ${resp.status}`;
          throw new Error(msg);
        }
        checkinStatus.textContent = 'Invio avvenuto con successo. Grazie.';
        checkinForm.reset();
        renderGuestFields(1);
      }catch(err){
        if(err.name === 'AbortError'){
          checkinStatus.textContent = 'Invio fallito: timeout connessione. Il server sta iniziando. Riprova tra qualche istante.';
        }else{
          console.error('Invio check-in fallito', err);
          checkinStatus.textContent = `Errore durante l'invio: ${err.message || 'Sconosciuto'}`;
        }
      }
    });
  }
});
