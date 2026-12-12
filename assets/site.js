(function () {
  const LANG_KEY = 'cf_web_lang';
  const PTS_KEY = 'cf_web_points';

  const I18N = {
    en: {
      navHome: 'Home',
      navPlay: 'Play Arcade',
      navGuide: 'Game Guide',
      navAbout: 'About',
      navContact: 'Contact',
      navTg: 'Telegram Bot',
      langBtn: 'عربي',
      footerCopy: '© 2026 Crazy Farm Web Portal • Official Browser Arcade & Wiki.',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms of Service',
      footerAbout: 'About Us',
      footerContact: 'Contact Us',
      heroKicker: 'WEB3 & BROWSER ARCADE',
      heroTitle: 'Play Crazy Farm Mini-Games Free in Your Browser',
      heroDesc: 'Run with Yassen & Farida across 70 3D levels, solve 44 farm puzzles, command animal squads in 3D Battles Arena, and collect CFT rewards inside our Telegram ecosystem.',
      heroPlayBtn: '▶ Play 4 Games Now',
      heroTgBtn: '✈️ Open Telegram Mini App',
      gamesTitle: '4 Playable Browser Games',
      gamesSub: 'Instant HTML5 & 3D WebGL fun — no downloads required',
      guideCtaTitle: 'Explore the Full Strategy Guide & 29 Animal Farms',
      guideCtaSub: 'Learn every boss tactic, Jurassic sanctuary yield, and TON Web3 feature.',
      guideCtaBtn: '📖 Read Complete Guide'
    },
    ar: {
      navHome: 'الرئيسية',
      navPlay: 'العب الآن',
      navGuide: 'دليل اللعبة',
      navAbout: 'عن اللعبة',
      navContact: 'تواصل معنا',
      navTg: 'بوت تليجرام',
      langBtn: 'EN',
      footerCopy: '© 2026 Crazy Farm Web Portal • البوابة الرسمية لألعاب المتصفح والدليل.',
      footerPrivacy: 'سياسة الخصوصية',
      footerTerms: 'شروط الاستخدام',
      footerAbout: 'عن المشروع',
      footerContact: 'تواصل معنا',
      heroKicker: 'ألعاب متصفح & WEB3',
      heroTitle: 'العب ألعاب Crazy Farm مجانًا مباشرة من المتصفح',
      heroDesc: 'اجرِ بشخصيتي ياسين وفريدة في 70 مستوى ثلاثي الأبعاد، حل 44 لغزًا، قُد فريقك في حلبة المعارك 3D، واستكشف عالم المزارع والعملات في تليجرام.',
      heroPlayBtn: '▶ العب الـ 4 ألعاب الآن',
      heroTgBtn: '✈️ افتح تطبيق تليجرام',
      gamesTitle: '4 ألعاب متاحة للعب الفوري',
      gamesSub: 'ألعاب HTML5 و 3D WebGL سريعة بدون أي تحميل',
      guideCtaTitle: 'استكشف الدليل الكامل والـ 29 حظيرة حيوانات',
      guideCtaSub: 'تعرّف على استراتيجيات الوحوش ومزرعة الجوراسيك واقتصاد CFT و TON.',
      guideCtaBtn: '📖 اقرأ الدليل الكامل'
    }
  };

  window.getWebLang = function () {
    return localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';
  };

  window.toggleWebLang = function () {
    const next = getWebLang() === 'en' ? 'ar' : 'en';
    localStorage.setItem(LANG_KEY, next);
    applyWebLang();
  };

  window.applyWebLang = function () {
    const lang = getWebLang();
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    const lb = document.getElementById('langSwitchBtn');
    if (lb) lb.textContent = dict.langBtn;
  };

  window.getWebPoints = function () {
    const v = parseInt(localStorage.getItem(PTS_KEY) || '0', 10);
    return Number.isFinite(v) && v >= 0 ? v : 0;
  };

  window.addWebPoints = function (pts) {
    const next = getWebPoints() + Math.max(0, Math.floor(Number(pts) || 0));
    localStorage.setItem(PTS_KEY, String(next));
    const el = document.getElementById('webArcadePoints');
    if (el) el.textContent = next.toLocaleString('en-US');
    return next;
  };

  window.renderSiteChrome = function (activeKey) {
    const headerHost = document.getElementById('siteHeaderHost');
    const footerHost = document.getElementById('siteFooterHost');
    if (headerHost) {
      headerHost.innerHTML = `
        <header class="site-nav">
          <div class="container nav-inner">
            <a href="index.html" class="brand">
              <img src="assets/showcase/cft_gold_coin.png" alt="Crazy Farm" />
              <div>Crazy<span>Farm</span></div>
            </a>
            <nav class="nav-links" aria-label="Primary">
              <a href="index.html" class="nav-link ${activeKey === 'home' ? 'active' : ''}" data-i18n="navHome">Home</a>
              <a href="play.html" class="nav-link ${activeKey === 'play' ? 'active' : ''}" data-i18n="navPlay">Play Arcade</a>
              <a href="guide.html" class="nav-link ${activeKey === 'guide' ? 'active' : ''}" data-i18n="navGuide">Game Guide</a>
              <a href="about.html" class="nav-link ${activeKey === 'about' ? 'active' : ''}" data-i18n="navAbout">About</a>
              <a href="contact.html" class="nav-link ${activeKey === 'contact' ? 'active' : ''}" data-i18n="navContact">Contact</a>
            </nav>
            <div class="nav-actions">
              <button type="button" id="langSwitchBtn" class="lang-btn" onclick="toggleWebLang()">عربي</button>
              <a href="https://t.me/happyfarmHFCbot" target="_blank" rel="noopener" class="btn-primary" style="padding:7px 12px;font-size:0.78rem;" data-i18n="navTg">Telegram Bot</a>
            </div>
          </div>
        </header>
      `;
    }
    if (footerHost) {
      footerHost.innerHTML = `
        <footer class="site-footer">
          <div class="container footer-grid">
            <div>
              <div class="brand" style="font-size:0.98rem;">Crazy<span>Farm</span></div>
              <p class="muted" style="font-size:0.78rem;margin-top:4px;" data-i18n="footerCopy">© 2026 Crazy Farm Web Portal • Official Browser Arcade &amp; Wiki.</p>
            </div>
            <div class="footer-links">
              <a href="play.html" data-i18n="navPlay">Play Arcade</a>
              <a href="guide.html" data-i18n="navGuide">Game Guide</a>
              <a href="about.html" data-i18n="footerAbout">About Us</a>
              <a href="contact.html" data-i18n="footerContact">Contact Us</a>
              <a href="privacy.html" data-i18n="footerPrivacy">Privacy Policy</a>
              <a href="terms.html" data-i18n="footerTerms">Terms of Service</a>
            </div>
          </div>
        </footer>
      `;
    }
    applyWebLang();
  };
})();
