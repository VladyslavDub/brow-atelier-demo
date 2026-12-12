(function () {
  'use strict';

  /* ---------- Translations ---------- */
  var I18N = {
    cs: {
      demo_bar: 'Ukázkový návrh webu pro Brow Atelier. Texty, ceny a fotky jsou orientační.',
      nav_services: 'Služby', nav_halal: 'Halal péče', nav_results: 'Výsledky', nav_contact: 'Kontakt',
      cta_book: 'Objednat se', cta_services: 'Ceník služeb',
      hero_eyebrow: 'Praha 1 · Nové Město',
      hero_title: 'Your eyebrows,<br><em>but better.</em>',
      hero_lead: 'Islámská úprava obočí, laminace, řasy a depilace v klidném prostředí v centru Prahy. Mluvíme česky, rusky a anglicky.',
      badge_rating: 'hodnocení na firmy.cz', badge_top: 'firma 2025',
      services_eyebrow: 'Služby', services_title: 'Co u nás můžete získat',
      services_note: 'Ukázkové ceny. Konečný ceník doplní salon.', from: 'od',
      s1_title: 'Úprava a barvení obočí', s1_text: 'Tvar podle vašeho obličeje, korekce a barva, která drží.',
      s2_title: 'Laminace obočí', s2_text: 'Uhlazené, zvednuté a upravené obočí na 4–6 týdnů.',
      s3_title: 'Řasy: laminace a prodlužování', s3_text: 'Přirozený efekt otevřeného pohledu bez zbytečné zátěže.',
      s4_title: 'Pudrové obočí (PMU)', s4_text: 'Permanentní make-up, který šetří čas každé ráno.',
      s5_title: 'Depilace', s5_text: 'Obličej, ruce, nohy. Šetrně a hygienicky.',
      halal_eyebrow: 'Halal beauty', halal_title: 'Péče bez porušení tradic',
      halal_text: 'Úpravu obočí děláme způsobem, který respektuje islámské zásady. Předem si společně vysvětlíme postup, abyste se cítila jistě a pohodlně.',
      halal_1: 'Postup předem vysvětlíme a odsouhlasíme', halal_2: 'Klidné a diskrétní prostředí',
      halal_3: 'Hygiena a jednorázové pomůcky', halal_4: 'Domluvíte se česky, rusky i anglicky',
      res_eyebrow: 'Před a po', res_title: 'Rozdíl je vidět hned',
      res_note: 'Ukázka funkce. Na web přijdou skutečné fotky salonu.',
      proc_eyebrow: 'Jak to probíhá', proc_title: 'Tři jednoduché kroky',
      p1_t: 'Vyberete termín', p1_p: 'Online za minutu, bez volání a bez čekání na odpověď.',
      p2_t: 'Poradíme s tvarem', p2_p: 'Na místě společně zvolíme tvar a barvu, která sedí vám.',
      p3_t: 'Odcházíte spokojená', p3_p: 'Dostanete tipy na domácí péči, aby výsledek vydržel co nejdéle.',
      book_eyebrow: 'Rezervace', book_title: 'Objednejte se online',
      book_note: 'Ukázka. V ostré verzi se termín uloží do kalendáře salonu a přijde vám potvrzení.',
      f_service: 'Služba', f_date: 'Datum', f_time: 'Čas', f_name: 'Jméno', f_phone: 'Telefon',
      f_submit: 'Rezervovat termín', f_pick_date: 'Nejdřív vyberte datum.', f_closed: 'V tento den nepracujeme.',
      f_err: 'Vyplňte datum, čas, jméno a telefon.',
      ok_title: 'Termín je rezervován (ukázka)', ok_note: 'Tak by vypadalo potvrzení pro vaši klientku.', ok_again: 'Zkusit znovu',
      ok_summary: '{service}, {date} v {time}. Jméno: {name}.',
      c_eyebrow: 'Kontakt', c_title: 'Najdete nás v centru Prahy', c_addr: 'Adresa', c_phone: 'Telefon',
      foot_demo: 'Ukázkový návrh webu',
      pkg_btn: 'Co je v balíčku', pkg_title: 'Co dostanete s vlastním webem',
      pkg_1: 'Web v češtině, angličtině a ruštině', pkg_2: 'Online rezervace 24/7 s volnými termíny',
      pkg_3: 'Ceník, galerie před/po a mapa', pkg_4: 'Nastavení Google profilu: klientky vás najdou přes vyhledávání',
      pkg_5: 'Funguje skvěle na mobilu', pkg_6: 'Vlastní doména a hosting', pkg_7: 'Úpravy textů a cen na požádání'
    },
    en: {
      demo_bar: 'Sample website design for Brow Atelier. Texts, prices and photos are illustrative.',
      nav_services: 'Services', nav_halal: 'Halal care', nav_results: 'Results', nav_contact: 'Contact',
      cta_book: 'Book now', cta_services: 'Price list',
      hero_eyebrow: 'Prague 1 · Nové Město',
      hero_title: 'Your eyebrows,<br><em>but better.</em>',
      hero_lead: 'Islamic-friendly brow care, lamination, lashes and waxing in a calm studio in central Prague. We speak Czech, Russian and English.',
      badge_rating: 'rating on firmy.cz', badge_top: 'company 2025',
      services_eyebrow: 'Services', services_title: 'What we can do for you',
      services_note: 'Sample prices. The salon fills in the final price list.', from: 'from',
      s1_title: 'Brow shaping and tinting', s1_text: 'A shape that suits your face, with a colour that lasts.',
      s2_title: 'Brow lamination', s2_text: 'Smooth, lifted and neat brows for 4–6 weeks.',
      s3_title: 'Lashes: lamination and extensions', s3_text: 'A natural, open-eyed look without the weight.',
      s4_title: 'Powder brows (PMU)', s4_text: 'Permanent make-up that saves you time every morning.',
      s5_title: 'Waxing', s5_text: 'Face, arms, legs. Gentle and hygienic.',
      halal_eyebrow: 'Halal beauty', halal_title: 'Care that respects your traditions',
      halal_text: 'We shape brows in a way that respects Islamic principles. We explain the procedure beforehand so you feel confident and comfortable.',
      halal_1: 'We explain and agree the procedure in advance', halal_2: 'Calm and discreet atmosphere',
      halal_3: 'Hygienic, single-use tools', halal_4: 'Speak Czech, Russian or English with us',
      res_eyebrow: 'Before and after', res_title: 'The difference is instant',
      res_note: 'Feature demo. Real photos from the salon will go here.',
      proc_eyebrow: 'How it works', proc_title: 'Three simple steps',
      p1_t: 'Pick a time', p1_p: 'Online in a minute, no phone calls and no waiting for a reply.',
      p2_t: 'We advise on the shape', p2_p: 'In the studio we choose the shape and colour that suit you.',
      p3_t: 'You leave happy', p3_p: 'You get home-care tips so the result lasts as long as possible.',
      book_eyebrow: 'Booking', book_title: 'Book online',
      book_note: 'Demo. In the live version the slot is saved to the salon calendar and you get a confirmation.',
      f_service: 'Service', f_date: 'Date', f_time: 'Time', f_name: 'Name', f_phone: 'Phone',
      f_submit: 'Book this slot', f_pick_date: 'Pick a date first.', f_closed: 'We are closed on this day.',
      f_err: 'Please fill in the date, time, name and phone.',
      ok_title: 'Slot booked (demo)', ok_note: 'This is how the confirmation would look for your client.', ok_again: 'Try again',
      ok_summary: '{service}, {date} at {time}. Name: {name}.',
      c_eyebrow: 'Contact', c_title: 'Find us in central Prague', c_addr: 'Address', c_phone: 'Phone',
      foot_demo: 'Sample website design',
      pkg_btn: "What's included", pkg_title: 'What you get with your own website',
      pkg_1: 'Site in Czech, English and Russian', pkg_2: 'Online booking 24/7 with free slots',
      pkg_3: 'Price list, before/after gallery and map', pkg_4: 'Google profile setup: clients find you in search',
      pkg_5: 'Looks great on mobile', pkg_6: 'Your own domain and hosting', pkg_7: 'Text and price edits on request'
    },
    ru: {
      demo_bar: 'Пример сайта для Brow Atelier. Тексты, цены и фото ориентировочные.',
      nav_services: 'Услуги', nav_halal: 'Halal-уход', nav_results: 'Результаты', nav_contact: 'Контакты',
      cta_book: 'Записаться', cta_services: 'Прайс',
      hero_eyebrow: 'Прага 1 · Nové Město',
      hero_title: 'Your eyebrows,<br><em>but better.</em>',
      hero_lead: 'Исламская коррекция бровей, ламинирование, ресницы и депиляция в спокойной студии в центре Праги. Говорим по-чешски, по-русски и по-английски.',
      badge_rating: 'рейтинг на firmy.cz', badge_top: 'компания 2025',
      services_eyebrow: 'Услуги', services_title: 'Чем мы можем помочь',
      services_note: 'Примерные цены. Окончательный прайс добавит салон.', from: 'от',
      s1_title: 'Коррекция и окрашивание бровей', s1_text: 'Форма под ваше лицо и стойкий цвет.',
      s2_title: 'Ламинирование бровей', s2_text: 'Гладкие, ухоженные брови на 4–6 недель.',
      s3_title: 'Ресницы: ламинирование и наращивание', s3_text: 'Естественный открытый взгляд без утяжеления.',
      s4_title: 'Пудровые брови (PMU)', s4_text: 'Перманентный макияж, который экономит время каждое утро.',
      s5_title: 'Депиляция', s5_text: 'Лицо, руки, ноги. Бережно и гигиенично.',
      halal_eyebrow: 'Halal beauty', halal_title: 'Уход без нарушения традиций',
      halal_text: 'Мы делаем коррекцию бровей так, чтобы это соответствовало исламским правилам. Заранее объясняем процедуру, чтобы вы чувствовали себя уверенно и комфортно.',
      halal_1: 'Заранее объясняем и согласовываем процедуру', halal_2: 'Спокойная и приватная обстановка',
      halal_3: 'Гигиена и одноразовые инструменты', halal_4: 'Общайтесь по-чешски, по-русски или по-английски',
      res_eyebrow: 'До и после', res_title: 'Разница видна сразу',
      res_note: 'Демонстрация функции. Здесь будут настоящие фото салона.',
      proc_eyebrow: 'Как это проходит', proc_title: 'Три простых шага',
      p1_t: 'Выбираете время', p1_p: 'Онлайн за минуту, без звонков и ожидания ответа.',
      p2_t: 'Подбираем форму', p2_p: 'В студии вместе выбираем форму и цвет, которые вам подходят.',
      p3_t: 'Уходите довольной', p3_p: 'Вы получите советы по домашнему уходу, чтобы результат держался дольше.',
      book_eyebrow: 'Запись', book_title: 'Запишитесь онлайн',
      book_note: 'Демо. В рабочей версии время сохраняется в календаре салона, и вам приходит подтверждение.',
      f_service: 'Услуга', f_date: 'Дата', f_time: 'Время', f_name: 'Имя', f_phone: 'Телефон',
      f_submit: 'Записаться', f_pick_date: 'Сначала выберите дату.', f_closed: 'В этот день мы не работаем.',
      f_err: 'Заполните дату, время, имя и телефон.',
      ok_title: 'Запись создана (демо)', ok_note: 'Так будет выглядеть подтверждение для вашей клиентки.', ok_again: 'Попробовать снова',
      ok_summary: '{service}, {date} в {time}. Имя: {name}.',
      c_eyebrow: 'Контакты', c_title: 'Мы в центре Праги', c_addr: 'Адрес', c_phone: 'Телефон',
      foot_demo: 'Пример сайта',
      pkg_btn: 'Что входит', pkg_title: 'Что вы получите со своим сайтом',
      pkg_1: 'Сайт на чешском, английском и русском', pkg_2: 'Онлайн-запись 24/7 со свободными окошками',
      pkg_3: 'Прайс, галерея до/после и карта', pkg_4: 'Настройка Google-профиля: клиентки находят вас в поиске',
      pkg_5: 'Отлично выглядит на телефоне', pkg_6: 'Свой домен и хостинг', pkg_7: 'Правки текстов и цен по запросу'
    }
  };

  var DATE_LOCALE = { cs: 'cs-CZ', en: 'en-GB', ru: 'ru-RU' };
  var lang = 'cs';
  var t = function (key) { return (I18N[lang] && I18N[lang][key]) || I18N.cs[key] || key; };

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = next;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === next);
    });
    renderSlots();
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });

  /* ---------- Before / after slider ---------- */
  var range = document.getElementById('baRange');
  var before = document.getElementById('baBefore');
  var handle = document.getElementById('baHandle');
  function moveSlider() {
    var v = range.value;
    before.style.clipPath = 'inset(0 ' + (100 - v) + '% 0 0)';
    handle.style.left = v + '%';
  }
  range.addEventListener('input', moveSlider);
  moveSlider();

  /* ---------- Booking ---------- */
  var form = document.getElementById('bookForm');
  var dateInput = document.getElementById('fDate');
  var slotsEl = document.getElementById('slots');
  var serviceEl = document.getElementById('fService');
  var errorEl = document.getElementById('formError');
  var successEl = document.getElementById('success');
  var selectedTime = '';

  var today = new Date();
  var iso = function (d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  dateInput.min = iso(today);

  // Deterministic "taken" slots so the demo looks real but is stable
  function takenFor(dateStr, time) {
    var s = 0, str = dateStr + time;
    for (var i = 0; i < str.length; i++) s = (s * 31 + str.charCodeAt(i)) % 97;
    return s % 4 === 0;
  }

  function renderSlots() {
    slotsEl.innerHTML = '';
    var val = dateInput.value;
    if (!val) {
      slotsEl.innerHTML = '<span class="slots-empty">' + t('f_pick_date') + '</span>';
      return;
    }
    var d = new Date(val + 'T12:00:00');
    if (d.getDay() === 0) {
      slotsEl.innerHTML = '<span class="slots-empty">' + t('f_closed') + '</span>';
      selectedTime = '';
      return;
    }
    var times = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30'];
    times.forEach(function (time) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'slot' + (time === selectedTime ? ' selected' : '');
      b.textContent = time;
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', time === selectedTime ? 'true' : 'false');
      if (takenFor(val, time)) { b.disabled = true; }
      b.addEventListener('click', function () { selectedTime = time; renderSlots(); });
      slotsEl.appendChild(b);
    });
  }
  dateInput.addEventListener('change', function () { selectedTime = ''; renderSlots(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('fName').value.trim();
    var phone = document.getElementById('fPhone').value.trim();
    if (!dateInput.value || !selectedTime || !name || !phone) {
      errorEl.textContent = t('f_err');
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;
    var dateText = new Date(dateInput.value + 'T12:00:00').toLocaleDateString(DATE_LOCALE[lang], { weekday: 'long', day: 'numeric', month: 'long' });
    var service = serviceEl.options[serviceEl.selectedIndex].textContent;
    document.getElementById('okSummary').textContent = t('ok_summary')
      .replace('{service}', service).replace('{date}', dateText)
      .replace('{time}', selectedTime).replace('{name}', name);
    form.hidden = true;
    successEl.hidden = false;
  });

  document.getElementById('okAgain').addEventListener('click', function () {
    form.reset();
    selectedTime = '';
    renderSlots();
    successEl.hidden = true;
    form.hidden = false;
  });

  // "Objednat se" on a card pre-selects that service
  document.querySelectorAll('[data-book]').forEach(function (a) {
    a.addEventListener('click', function () { serviceEl.value = a.getAttribute('data-book'); });
  });

  /* ---------- Package drawer ---------- */
  var pkg = document.getElementById('pkg');
  var pkgToggle = document.getElementById('pkgToggle');
  function setPkg(open) {
    pkg.hidden = !open;
    pkgToggle.setAttribute('aria-expanded', String(open));
  }
  pkgToggle.addEventListener('click', function () { setPkg(pkg.hidden); });
  document.getElementById('pkgClose').addEventListener('click', function () { setPkg(false); });

  applyLang('cs');
})();
