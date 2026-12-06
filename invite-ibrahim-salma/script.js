(function(){
  "use strict";
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var translations = {
    ar: {
      ayah: '﴿ وَمِنْ ءَايَٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِى ذَٰلِكَ لَءَايَٰتٍ لِّقَوْمٍ يَتَفَكَّرُونَ ﴾',
      ayahRef: 'سورة الروم · الآية ٢١',
      cdLabel: 'العد التنازلي',
      cdTitle: 'باقي على فرحتنا',
      unitDays: 'أيام', unitHours: 'ساعات', unitMinutes: 'دقائق', unitSeconds: 'ثواني',
      cdDone: 'الحمد لله، جاء يوم فرحتنا',
      scheduleTitle: 'جدول الفعاليات',
      ev1: 'كتب الكتاب',
      ev2: 'البوفيه',
      ev3: 'التصوير والمباركة',
      openMaps: 'افتح في خرائط جوجل',
      wishesTitle: 'اترك لنا دعاءً أو رسالة',
      wishesText: 'دعاؤكم أجمل هدية لنا، ستصلنا رسالتكم على بريدنا مباشرةً.',
      fieldName: 'اسمك',
      fieldWish: 'دعاؤك أو رسالتك',
      placeholderWish: 'اكتب دعاءً أو أمنية للعروسين…',
      sendWish: 'إرسال',
      sending: 'جارٍ الإرسال…',
      wishNeed: 'من فضلك اكتب اسمك ودعاءك.',
      thanksTitle: 'جزاكم الله خيرًا',
      thanksText: 'وصلنا دعاؤكم ورسالتكم.<br>بارك الله فيكم وأسعد قلوبكم.',
      venueName: 'دار الدفاع الجوي · تيبا روز · قاعة كاميليا',
      venueAddr: '٧ شارع سور دار الدفاع الجوي، الحي العاشر، مدينة نصر، القاهرة',
      envTap: 'المس الختم للفتح',
      t1: '١:٣٠ م', t2: '٢:٣٠ م', t3: '٣:٣٠ م',
      invHonor: 'يتشرف',
      invInvite: 'بدعوتكم لحضور',
      invEvent: 'كتب كتاب',
      groomName: 'إبراهيم مسلم مسلم',
      brideName: 'سلمي محمد محي',
      invAnd: 'و',
      invWhen: 'وذلك بمشيئة الله تعالى<br>يوم الخميس ٧ يناير ٢٠٢٧<br>من الساعة ١ إلى ٤ مساءً',
      pageTitle: 'نحن في انتظاركم ❤️',
      musicTooltip: 'أغنيتنا'
    },
    en: {
      ayah: '“And of His signs is that He created for you mates from among yourselves that you may find tranquillity in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.”',
      ayahRef: 'Surat Ar-Rum · 30:21',
      cdLabel: 'Countdown',
      cdTitle: 'Until our special day',
      unitDays: 'Days', unitHours: 'Hours', unitMinutes: 'Minutes', unitSeconds: 'Seconds',
      cdDone: 'The day has arrived, Alhamdulillah',
      scheduleTitle: 'Schedule of Events',
      arrival: 'Guest Arrival',
      aqd: 'The Aqd & Declaration',
      closing: 'End of the Ceremony',
      openMaps: 'Open in Google Maps',
      wishesTitle: 'Leave Us a Duaa or a Message',
      wishesText: 'Your prayers are the loveliest gift — your message will reach us by email.',
      fieldName: 'Your name',
      fieldWish: 'Your duaa or message',
      placeholderWish: 'Write a duaa or a wish for the couple…',
      sendWish: 'Send',
      sending: 'Sending…',
      wishNeed: 'Please enter your name and a message.',
      thanksTitle: 'Jazakum Allahu khayran',
      thanksText: 'Your duaa and message have reached us.<br>May Allah bless you.',
      venueName: 'Camellia Hall · Tiba Rose · Air Defense House',
      venueAddr: '7 Sour Dar Al Defaa Al Gawy St, Al Golf, Nasr City, Cairo',
      envTap: 'Tap the seal to open',
      t1: '1:30 PM', t2: '2:30 PM', t3: '3:30 PM',
      invHonor: 'It is the pleasure of',
      invInvite: 'to invite you to the',
      invEvent: 'Katb al-Kitab',
      groomName: 'Ibrahim Mosallam Mosallam',
      brideName: 'Salma Mohamed Mohie',
      invAnd: '&',
      invWhen: "By Allah's will<br>on Thursday, 7 January 2027<br>From 1 PM to 4 PM",
      pageTitle: 'Ibrahim & Salma — Katb al-Kitab',
      musicTooltip: 'Our song'
    }
  };

  var currentLang = 'ar';

  function applyLanguage(lang) {
    currentLang = lang;
    var data = translations[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.setAttribute('data-lang', lang);
    document.title = data.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(function(el){
      if (data[el.getAttribute('data-i18n')]) {
        el.textContent = data[el.getAttribute('data-i18n')];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function(el){
      if (data[el.getAttribute('data-i18n-html')]) {
        el.innerHTML = data[el.getAttribute('data-i18n-html')];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el){
      var key = el.getAttribute('data-i18n-placeholder');
      if (data[key]) {
        el.setAttribute('placeholder', data[key]);
      }
    });

    document.getElementById('musicBtn').setAttribute('title', data.musicTooltip);
    if(typeof renderCountdown === 'function') renderCountdown();
    if(typeof renderAyah === 'function') renderAyah();
  }

  applyLanguage('ar');

  /* ---------- hero background video: force autoplay, retry on first interaction ---------- */
  var heroVideo = document.querySelector('.hero-video-bg');
  if(heroVideo) heroVideo.play().catch(function(){});
  ['touchstart','click','keydown'].forEach(function(evt){
    document.addEventListener(evt, function retryPlay(){
      if(heroVideo && heroVideo.paused) heroVideo.play().catch(function(){});
    }, {once:true});
  });

  /* ---------- section 1: light -> bismillah -> ayah (10s) -> invitation ---------- */
  var hero = document.getElementById('hero');
  var inHero = new IntersectionObserver(function(entries){
    document.body.classList.toggle('in-hero', entries[0].isIntersecting);
  },{threshold:.55});
  inHero.observe(hero);

  var ayahEl = document.getElementById('ayahText');
  var AYAH_DELAY = 1600, AYAH_MS = 10000;          // ayah starts 1.6s after opening and is shown for 10s
  function renderAyah(){
    if(!ayahEl) return;
    var words = [];
    translations[currentLang].ayah.split(' ').forEach(function(t){
      if(!t) return;
      // a lone waqf/recitation sign stays attached to the word before it
      if(words.length && /^[\u06D6-\u06ED]+$/.test(t)) words[words.length-1] += ' ' + t; else words.push(t);
    });
    var step = Math.min(0.32, 4.6 / words.length);   // words appear one after another
    ayahEl.innerHTML = words.map(function(w, i){
      return '<span class="ayah-w" style="--d:' + (i*step).toFixed(2) + 's">' + w + '</span>';
    }).join(' ');
  }
  renderAyah();

  var heroSeqStarted = false;
  function startHeroSequence(){
    if(heroSeqStarted) return; heroSeqStarted = true;
    if(heroVideo){ try{ heroVideo.currentTime = 0; }catch(e){} heroVideo.play().catch(function(){}); }
    hero.classList.add('s-light');                                          // light + bismillah
    setTimeout(function(){ hero.classList.add('s-ayah'); }, AYAH_DELAY);    // the ayah
    setTimeout(function(){ hero.classList.add('s-invite'); }, AYAH_DELAY + AYAH_MS);   // ayah fades out, invitation appears
  }

  /* ---------- countdown to the katb al-kitab (Thu 7 Jan 2027, 1:00 PM Cairo time) ---------- */
  var EVENT_TIME = new Date('2027-01-07T13:00:00+02:00').getTime();
  var cdEls = {}, cdGrid = document.getElementById('cdGrid'), cdDone = document.getElementById('cdDone');
  document.querySelectorAll('[data-unit]').forEach(function(el){ cdEls[el.getAttribute('data-unit')] = el; });
  function cdFormat(n){
    var s = n < 10 ? '0' + n : String(n);
    return currentLang === 'ar' ? s.replace(/\d/g, function(d){ return '٠١٢٣٤٥٦٧٨٩'.charAt(d); }) : s;
  }
  function renderCountdown(){
    if(!EVENT_TIME) return;
    var diff = EVENT_TIME - Date.now();
    if(diff <= 0){ cdGrid.hidden = true; cdDone.hidden = false; return; }
    cdGrid.hidden = false; cdDone.hidden = true;
    var v = {
      days: Math.floor(diff / 864e5), hours: Math.floor(diff / 36e5 % 24),
      minutes: Math.floor(diff / 6e4 % 60), seconds: Math.floor(diff / 1e3 % 60)
    };
    Object.keys(v).forEach(function(k){
      var el = cdEls[k], changed = el.getAttribute('data-v') !== String(v[k]);
      el.textContent = cdFormat(v[k]);
      if(changed){
        el.setAttribute('data-v', v[k]);
        if(!reduceMotion){ el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
      }
    });
  }
  renderCountdown();
  setInterval(renderCountdown, 1000);

  /* ---------- scroll reveals ---------- */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:.18});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
  // safety net: never leave a section hidden if the observer misses it
  setTimeout(function(){ document.querySelectorAll('.reveal:not(.in)').forEach(function(el){
    var r = el.getBoundingClientRect();
    if(r.top < innerHeight && r.bottom > 0) el.classList.add('in');
  }); }, 1500);

  /* ---------- falling petals canvas ---------- */
  var pc = document.getElementById('petals'), px = pc.getContext('2d');
  var petals = [], running = true;
  function sizePetals(){ var r = pc.getBoundingClientRect(); pc.width = r.width; pc.height = r.height; }
  sizePetals(); addEventListener('resize', sizePetals);
  var COLORS = ['rgba(196,128,138,.55)','rgba(216,154,163,.5)','rgba(240,221,216,.65)','rgba(176,141,87,.28)'];
  function makePetal(y){
    return {
      x: Math.random()*pc.width,
      y: (y===undefined) ? Math.random()*pc.height : y,
      r: 4+Math.random()*7,
      vy: .35+Math.random()*.7,
      sway: Math.random()*Math.PI*2,
      swaySpeed: .006+Math.random()*.012,
      rot: Math.random()*Math.PI*2,
      vr: (Math.random()-.5)*.02,
      c: COLORS[(Math.random()*COLORS.length)|0]
    };
  }
  for(var i=0;i<42;i++) petals.push(makePetal());
  function drawPetals(){
    if(!running || reduceMotion) return;
    px.clearRect(0,0,pc.width,pc.height);
    for(var i=0;i<petals.length;i++){
      var p = petals[i];
      p.sway += p.swaySpeed;
      p.x += Math.sin(p.sway)*.6;
      p.y += p.vy;
      p.rot += p.vr;
      if(p.y > pc.height+14){ petals[i] = makePetal(-14); p = petals[i]; }
      px.save();
      px.translate(p.x,p.y);
      px.rotate(p.rot);
      px.fillStyle = p.c;
      px.beginPath();
      px.ellipse(0,0,p.r,p.r*.55,0,0,Math.PI*2);
      px.fill();
      px.restore();
    }
    requestAnimationFrame(drawPetals);
  }
  if(!reduceMotion) requestAnimationFrame(drawPetals);

  document.addEventListener('visibilitychange', function(){
    running = !document.hidden;
    if(running && !reduceMotion){ requestAnimationFrame(drawPetals); }
  });

  /* ---------- our song: الله يبارك فيهم ----------
     كل ما تحط ملف music.mp3 جديد، MUSIC_START هيحدد من الثانية كام تبدأ (0 = من الأول) */
  var MUSIC_START = 0;
  var musicOn = false, musicStarted = false;
  var btn = document.getElementById('musicBtn');
  var musicWrap = document.getElementById('musicWrap');
  function showMusicState(on){
    musicWrap.classList.toggle('on', on);
    btn.setAttribute('aria-checked', String(on));
  }
  var bgMusic = document.getElementById('bgMusic');
  bgMusic.addEventListener('ended', function(){
    bgMusic.currentTime = 0;
    bgMusic.play().catch(function(){});
  });
  function startMusic(){
    if(musicOn) return;
    if(!musicStarted){ musicStarted = true; bgMusic.currentTime = MUSIC_START; }
    bgMusic.play().catch(function(){});
    musicOn = true;
    showMusicState(true);
  }
  function stopMusic(){
    bgMusic.pause();
    musicOn = false;
    showMusicState(false);
  }
  btn.addEventListener('click', function(){ musicOn ? stopMusic() : startMusic(); });

  // Pause while the page is hidden (minimised, other tab, other app, phone locked) and resume on return
  // if the guest had the music on. musicOn is the guest's choice, so the switch is left untouched.
  function pauseForHidden(){ if(!bgMusic.paused) bgMusic.pause(); }
  function resumeIfOn(){ if(musicOn && bgMusic.paused) bgMusic.play().catch(function(){}); }
  document.addEventListener('visibilitychange', function(){ document.hidden ? pauseForHidden() : resumeIfOn(); });
  addEventListener('pagehide', pauseForHidden);      // iOS Safari / leaving the page
  addEventListener('pageshow', function(){ if(!document.hidden) resumeIfOn(); });

  /* ---------- envelope open ---------- */
  var env = document.getElementById('envelope');
  var envSealHit = env.querySelector('.env-seal-hit');
  var envVideo = env.querySelector('.env-video');
  function openEnvelope(){
    if(env.classList.contains('opening') || env.classList.contains('opened')) return;
    env.classList.add('opening');
    if(envVideo) envVideo.play().catch(function(){});
    var wait = reduceMotion ? 200 : 3000;
    setTimeout(function(){
      env.classList.add('opened');
      startHeroSequence();
      startMusic();
      setTimeout(function(){ env.remove(); }, reduceMotion ? 200 : 900);
    }, wait);
  }
  envSealHit.addEventListener('click', openEnvelope);

  /* ---------- duaa / wishes form: emailed to you ----------
     ✉️  حط إيميلك بين العلامتين ↓   (لو سيبتها فاضية، الفورم هيختفي ومحدش هيبعت حاجة) */
  var WISH_TO = '';                       // مثال: 'ibrahim@gmail.com'
  var wishForm = document.getElementById('wishForm');
  var wishBtn = document.getElementById('wishSubmit');
  var wishErr = document.getElementById('wishError');
  var wishThanks = document.getElementById('wishThanks');
  if(!WISH_TO){
    wishForm.style.display = 'none';
    var wishSub = document.querySelector('.wishes-sub');
    wishSub.textContent = currentLang === 'ar' ? 'دعاؤكم أجمل هدية لنا، بارك الله فيكم.' : 'Your duaa is the loveliest gift — may Allah bless you.';
    wishThanks.querySelector('[data-i18n="thanksTitle"]').textContent = currentLang === 'ar' ? 'دعاؤكم يكفينا' : 'Your duaa is enough';
    wishThanks.querySelector('[data-i18n-html="thanksText"]').innerHTML = currentLang === 'ar' ? 'بارك الله فيكم وأسعد قلوبكم.' : 'May Allah bless you and gladden your hearts.';
    wishThanks.classList.add('show');
  }
  function showWishError(msg){ wishErr.textContent = msg; wishErr.hidden = false; }
  function wishDone(){
    wishForm.style.display = 'none';
    document.getElementById('wishThanks').classList.add('show');
  }
  wishForm.addEventListener('submit', function(e){
    e.preventDefault();
    var name = document.getElementById('w-name').value.trim();
    var msg = document.getElementById('w-msg').value.trim();
    var t = translations[currentLang];
    wishErr.hidden = true;
    if(wishForm.elements._honey.value) return;            // spam trap
    if(!name || !msg){ showWishError(t.wishNeed); return; }

    var subject = (currentLang === 'ar' ? 'دعاء من ' : 'A duaa from ') + name;
    wishBtn.disabled = true; wishBtn.textContent = t.sending;
    function send(){
      return fetch('https://formsubmit.co/ajax/' + WISH_TO, {
        method: 'POST',
        headers: {'Content-Type':'application/json','Accept':'application/json'},
        body: JSON.stringify({ name: name, message: msg, _subject: subject, _template: 'table', _captcha: 'false' })
      }).then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); })
        .then(function(res){ if(String(res.success) !== 'true') throw new Error(res.message || 'rejected'); });
    }
    // The guest always sees the thank-you. A failed send is retried once, quietly; it is never shown to the guest.
    send()
      .catch(function(){ return new Promise(function(ok){ setTimeout(ok, 1500); }).then(send); })
      .catch(function(err){ if(window.console) console.warn('duaa not delivered:', err); })
      .then(wishDone);
  });
})();
