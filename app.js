/* ==========================================================================
   HAMİT KAĞINCI — SOĞUKTAN SICAĞA FUNNEL KONTROLCÜSÜ
   ========================================================================== */

/**
 * HIZLI KURULUM AYARLARI
 * whatsappNumber alanına ülke koduyla, boşluksuz ve '+' olmadan numara yazın.
 * Örnek: "905321234567"
 */
const SITE_CONFIG = {
  coachName: "Hamit Kağıncı",
  instagramUrl: "https://www.instagram.com/sporcukuryee",
  whatsappNumber: "905437852239"
};

/* --------------------------------------------------------------------------
   4 BRANŞ PARKUR & FYT OPERASYON VERİLERİ (Kadın & Erkek Standartları Dahil)
   -------------------------------------------------------------------------- */
const BRANCH_DATA = {
  POMEM: {
    code: "BRANŞ 01 // EGM · POMEM PARKUR",
    title: "70m / 7 İstasyonlu Parkurda Sadece Geçmek Değil, 90–100 Puan Almak.",
    desc: "POMEM parkurunda her 1 saniye 5 puan, tek bir engel/duba hatası ise +1 veya +2 saniye ceza demektir. 48 saniyenin (kadınlarda 50–51 sn) ucu ucuna altında kalmak çoğu dönem asil listeye yetmez; hedefimiz 40–43 saniye bandında hatasız koşmaktır.",
    points: [
      "Sıçrama tahtası, lastik ve 30 kg (erkek) / 20 kg (kadın) ağırlık taşıma sonrası nabız çöküşünü önleyen anaerobik güçlendirme",
      "Ağırlık sonrası takla ve slalom geçişlerinde denge, çeviklik ve sıfır ceza (+1/+2 sn önleme) tekniği",
      "Ön sağlık VKİ (18–27) dengesini kas ve patlayıcı kuvvet kaybetmeden yöneten sürdürülebilir düzen",
      "Diz, kaval kemiği (shin splint) ve bel koruyucu kademeli yüklenme planı"
    ],
    standards: "Erkek: 2×15 kg ağırlık · 40 sn = 100p / 48 sn baraj | Kadın: 2×10 kg · 42–43 sn = 100p / 50–51 sn baraj",
    focus: "Patlayıcı hız, 7 istasyon geçiş kondisyonu, ceza önleme ve VKİ kontrolü",
    sideText: "POMEM parkurunda seni saniyelerle eleyen eksikleri haftalık ölçüm ve video analiziyle tek tek temizliyoruz."
  },
  PAEM: {
    code: "BRANŞ 02 // EGM · PAEM FİZİKİ YETERLİLİK",
    title: "Yüksek Sıralama Rekabetinde Her 1 Saniye Onlarca Sıra Demektir.",
    desc: "Polis Amirleri Eğitim Merkezi alımlarında kontenjan dar, rekabet yüksektir. Yoğun mesai, nöbet veya çalışma düzeni içinde sakatlanmadan zirve parkur performansına ulaşmak için rastgele değil, periyotlanmış sistem gerekir.",
    points: [
      "Yüksek puan bandını (90–100p) hedefleyen patlayıcı hız ve laktik eşik antrenmanları",
      "Düzensiz vardiya/nöbet saatlerine göre esneyebilen, toparlanmayı koruyan haftalık plan",
      "Ağırlık taşıma ve son engel geçişlerinde saniye çalan teknik hataların video analizi",
      "VKİ 18–27 sınırını ve eklem sağlığını koruyan akıllı yüklenme dağılımı"
    ],
    standards: "70m / 7 istasyon Polis Akademisi parkur standardı + yüksek sıralama puanı hedefi",
    focus: "Saniye optimizasyonu, vardiya dostu periyotlama ve sıfır sakatlık",
    sideText: "Mesai düzenin ne kadar yoğun olursa olsun, 1 saniye bile bırakmayan planlı hazırlık sistemi kuruyoruz."
  },
  "Sahil Güvenlik": {
    code: "BRANŞ 03 // JSGA · SAHİL GÜVENLİK KOMUTANLIĞI",
    title: "Dar Kontenjanda Sıfır Hata Payı: Kuvvet, Koşu ve Nefes Kontrolü.",
    desc: "Sahil Güvenlik alımlarında kontenjan kısıtlı olduğu için barajı ucu ucuna geçmek yeterli olmaz. Kadroya göre uygulanan şınav, mekik, 400m koşu, koordinasyon parkuru ve yüzme/suda kalma standartlarına çok yönlü hazırlanmak şarttır.",
    points: [
      "Komisyonun tam sayacağı nizami şınav ve mekik tekrarlarını güvenle yukarı taşıyan kuvvet sistemi",
      "400m koşuda ilk 150 metrede tıkanmadan son düzlükte hızı koruyan laktik dayanıklılık planı",
      "Kadroya göre yüzme/suda kalma gereken adaylar için nefes kontrolü ve üst vücut dayanıklılığı",
      "Parkur veya deniz imkanı olmayan şehirlerde dahi sahada/evde uygulanabilir simülasyon planı"
    ],
    standards: "Kılavuza göre nizami şınav, mekik, 400m koşu (kadroya göre koordinasyon parkuru / yüzme) + VKİ",
    focus: "Tam puan odaklı nizami tekrar, 400m tempo yönetimi ve nefes kapasitesi",
    sideText: "İmkanın kısıtlı olsa da elindeki şartlara göre seni Sahil Güvenlik standartlarının üstüne taşıyoruz."
  },
  Jandarma: {
    code: "BRANŞ 04 // JSGA · JANDARMA (SUBAY / ASTSUBAY / UZMAN ERBAŞ)",
    title: "“Saymıyorum!” Kabusu ve 400m Duvarını Sistemle Aş.",
    desc: "Jandarma alımlarında kadroya göre klasik FYT (şınav, mekik, 400m, barfiks/atlama) veya 94m / 8 istasyonlu koordinasyon parkuru uygulanır. Evde nizami sanılan tekrarların sınavda sayılmaması veya 2 branştan baraj altı kalmak en yaygın elenme sebebidir.",
    points: [
      "Komisyon standardında nizami şınav, mekik ve barfiks tekniği ile sıfır tekrar kaybı",
      "400m koşuda erkek/kadın tam puan sürelerine taşıyan interval ve tempo stratejisi",
      "94m uzun koordinasyon parkurunda son istasyonlarda nefesi boşaltmayan dayanıklılık motoru",
      "Ağır fiziki işlerde veya vardiyada çalışan adaylar için yorgunluğu yöneten sürdürülebilir plan"
    ],
    standards: "400m (E: 1:00 tam puan / 1:24 baraj · K: 1:20 / 1:44), nizami şınav/mekik/barfiks veya 94m parkur",
    focus: "Nizami tekrar tekniği, 400m laktik dayanıklılık, 94m parkur kondisyonu",
    sideText: "Sınav sabahı hakemin karşısında tekrar saydırma kaygısı yaşamadan, net puan hedefiyle hazırlan."
  }
};

/* --------------------------------------------------------------------------
   45 SANİYELİK HAZIRLIK ANALİZİ SORULARI (5 Tek Dokunuşlu Adım)
   -------------------------------------------------------------------------- */
const QUIZ_QUESTIONS = [
  {
    id: "branch",
    question: "Hedeflediğin sınav / branş hangisi?",
    hint: "Seçimin tüm sayfadaki branş brifingi ve ön başvuru mesajınla eşleşir.",
    options: [
      { key: "A", value: "POMEM", title: "POMEM", sub: "70m / 7 istasyon parkur · saniye ve puan yarışı", vipScore: 0 },
      { key: "B", value: "PAEM", title: "PAEM", sub: "Polis Amirleri · yüksek sıralama rekabeti", vipScore: 1 },
      { key: "C", value: "Sahil Güvenlik", title: "Sahil Güvenlik Komutanlığı", sub: "FYT kuvvet/koşu · dar kontenjan hedefi", vipScore: 1 },
      { key: "D", value: "Jandarma", title: "Jandarma (JSGA / Uzman Erbaş)", sub: "Nizami FYT veya 94m koordinasyon parkuru", vipScore: 0 }
    ]
  },
  {
    id: "timeline",
    question: "Sınav / alım takvimine tahmini ne kadar süren var?",
    hint: "Kalan süre, ne kadar yakın takip ve revize hızı gerektiğini doğrudan belirler.",
    options: [
      { key: "A", value: "0–6 Hafta (Kritik Süre)", title: "0 – 6 Hafta (Kritik Süre)", sub: "İlan açık veya sınav kapıda, deneme-yanılma lüksüm yok", vipScore: 3, criticalTime: true },
      { key: "B", value: "1.5 – 3 Ay", title: "1.5 – 3 Ay", sub: "Planlı hazırlanıp barajın çok üstüne çıkmak istiyorum", vipScore: 1, criticalTime: false },
      { key: "C", value: "3+ Ay / İlan Bekliyorum", title: "3+ Ay / İlan Bekliyorum", sub: "Altyapıyı ve VKİ dengemi şimdiden kilitlemek istiyorum", vipScore: 0, criticalTime: false }
    ]
  },
  {
    id: "level",
    question: "Şu anki fiziksel seviyen ve boy-kilo (VKİ 18–27) durumun nasıl?",
    hint: "Dürüst seç; program sıfırdan ileri seviyeye tamamen mevcut durumuna göre kurulur.",
    options: [
      { key: "A", value: "Sıfırdan başlıyorum / VKİ sınırdayım", title: "Sıfırdan Başlıyorum veya VKİ Sınırdayım", sub: "Kilo vermem/almam gerekiyor ve kondisyonum zayıf", vipScore: 2, levelTag: "Sıfırdan başlıyorum" },
      { key: "B", value: "Temelim var ama parkur/koşu/şınavda tıkanıyorum", title: "Temelim Var Ama Çabuk Tıkanıyorum", sub: "Kilom uygun ama 400m, parkur veya nizami şınavda zorlanıyorum", vipScore: 1, levelTag: "Temelim var, gelişmek istiyorum" },
      { key: "C", value: "Düzenli çalışıyorum, 90–100 puan hedefindeyim", title: "Düzenli Çalışıyorum, Saniye Düşürmek İstiyorum", sub: "Barajı değil 90–100 puan bandını hedefliyorum", vipScore: 0, levelTag: "Parkur/FYT derecemi yükseltmek istiyorum" },
      { key: "D", value: "Diz, kaval kemiği veya bel hassasiyetim var", title: "Diz, Kaval Kemiği veya Bel Hassasiyetim Var", sub: "Yanlış yüklenip sakatlanmaktan çekiniyorum", vipScore: 3, injuryRisk: true, levelTag: "Temelim var, gelişmek istiyorum" }
    ]
  },
  {
    id: "schedule",
    question: "Günlük hayat ve çalışma tempon nasıl?",
    hint: "Program boş vakti bol sporcuya göre değil, senin gününe göre kurulur.",
    options: [
      { key: "A", value: "Yoğun mesai / tam zamanlı iş / vardiya", title: "Yoğun Çalışıyorum (Mesai / Vardiya)", sub: "Günde 9–12 saat çalışıyorum, vakti cımbızla çıkarıyorum", vipScore: 2, busySchedule: true },
      { key: "B", value: "KPSS / okul temposu", title: "KPSS veya Okul Temposundayım", sub: "Masa başı yoğunum, düzen oturtmakta zorlanıyorum", vipScore: 1, busySchedule: true },
      { key: "C", value: "Esnek program", title: "Zamanım Görece Esnek", sub: "Antrenman saatimi rahat ayarlayabiliyorum", vipScore: 0, busySchedule: false }
    ]
  },
  {
    id: "support",
    question: "Süreçte seni gerçekten sonuç almaya götürecek takip hangisi?",
    hint: "İhtiyacın olmayan üst paketi önermemek için en kritik soru bu.",
    options: [
      { key: "A", value: "Net plan + haftalık analiz/revize yeter", title: "Net Plan + Haftalık Analiz/Revize Yeter", sub: "Kendi disiplinimi korurum, doğru yol haritası ve haftalık kontrol arıyorum", vipScore: -1, supportMode: "standard" },
      { key: "B", value: "7/24 WhatsApp desteği ve yakın takip şart", title: "Tek Başıma Kopuyorum — 7/24 WhatsApp Desteği Şart", sub: "Gün içinde tıkandığımda anında sorup düzenimi korumak istiyorum", vipScore: 3, supportMode: "whatsapp" },
      { key: "C", value: "Haftalık 15 dk görüntülü analizle sıfır hata istiyorum", title: "Haftalık Görüntülü Analizle Hata Payını Sıfırlamak İstiyorum", sub: "Form, tempo ve parkur stratejimi yüz yüze değerlendirerek hızlanmak istiyorum", vipScore: 3, supportMode: "video" }
    ]
  }
];

/* --------------------------------------------------------------------------
   ORTAK FUNNEL STATE (Varsayılan paket nötr & dürüst: Kararsızım)
   -------------------------------------------------------------------------- */
const funnelState = {
  branch: "POMEM",
  userPickedBranchInHero: false,
  quizStep: 0,
  quizCompleted: false,
  quizAnswers: {},
  quizRecommendation: null,
  formLevel: "Sıfırdan başlıyorum",
  formPackage: "Kararsızım, ön değerlendirmede karar verelim",
  packageExplicitlyChosen: false,
  visibility: {
    inHero: true,
    inQuiz: false,
    inHotZone: false,
    inApply: false
  }
};

/* --------------------------------------------------------------------------
   YARDIMCI FONKSİYONLAR
   -------------------------------------------------------------------------- */
function trUpper(str) {
  return String(str || "").toLocaleUpperCase("tr-TR");
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 767px)").matches || navigator.maxTouchPoints > 0;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-shown");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("is-shown");
  }, 2600);
}

function buildWhatsAppUrl(text) {
  const encoded = encodeURIComponent(text);
  const cleanNum = (SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  if (cleanNum.length >= 10) {
    return `https://wa.me/${cleanNum}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

function openWhatsApp(text) {
  const url = buildWhatsAppUrl(text);
  if (isMobileViewport()) {
    window.location.href = url;
  } else {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}

function buildApplicationMessage() {
  const nameInput = document.getElementById("applicantName");
  const noteInput = document.getElementById("applicantNote");
  const nameVal = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "";
  const noteVal = noteInput && noteInput.value.trim() ? noteInput.value.trim() : "";

  const lines = [
    `Merhaba ${SITE_CONFIG.coachName} Hocam, web siteniz üzerinden ücretsiz ön değerlendirme için yazıyorum.`,
    ""
  ];

  if (nameVal) {
    lines.push(`• Ad Soyad: ${nameVal}`);
  }

  lines.push(`• Hedef Branş: ${funnelState.branch}`);

  if (funnelState.quizCompleted && funnelState.quizAnswers.level) {
    lines.push(`• Fiziksel Durum / Hassasiyet: ${funnelState.quizAnswers.level.value}`);
  } else {
    lines.push(`• Mevcut Seviye: ${funnelState.formLevel}`);
  }

  if (funnelState.quizCompleted) {
    if (funnelState.quizAnswers.timeline) {
      lines.push(`• Sınava Kalan Süre: ${funnelState.quizAnswers.timeline.value}`);
    }
    if (funnelState.quizAnswers.schedule) {
      lines.push(`• Günlük Tempo: ${funnelState.quizAnswers.schedule.value}`);
    }
    if (funnelState.quizAnswers.support) {
      lines.push(`• Takip İhtiyacı: ${funnelState.quizAnswers.support.value}`);
    }
    if (funnelState.quizRecommendation) {
      lines.push(`• Analiz Profili: ${funnelState.quizRecommendation.profileTitle}`);
    }
  }

  lines.push(`• Paket Tercihi: ${funnelState.formPackage}`);

  if (noteVal) {
    lines.push(`• Kısa Not: ${noteVal}`);
  }

  lines.push("", "Ön değerlendirme ve başlangıç uygunluğu hakkında bilgi alabilir miyim?");
  return lines.join("\n");
}

function updatePreviewMessage() {
  const previewEl = document.getElementById("waMessagePreview");
  if (!previewEl) return;
  previewEl.textContent = buildApplicationMessage();
}

function updateStickyBar() {
  const mobileBar = document.getElementById("mobileStickyBar");
  const statusText = document.getElementById("stickyStatusText");
  const subText = document.getElementById("stickySubText");
  const ctaBtn = document.getElementById("stickyCtaBtn");
  if (!mobileBar || !statusText || !subText || !ctaBtn) return;

  const { inHero, inQuiz, inHotZone, inApply } = funnelState.visibility;
  const shouldHide = inHero || inApply || (inQuiz && !funnelState.quizCompleted);

  mobileBar.classList.toggle("is-visible", !shouldHide);
  mobileBar.setAttribute("aria-hidden", String(shouldHide));

  if (funnelState.quizCompleted || inHotZone || funnelState.packageExplicitlyChosen) {
    statusText.textContent = "ÜCRETSİZ ÖN DEĞERLENDİRME";
    const pkgLabel = funnelState.packageExplicitlyChosen || funnelState.quizCompleted
      ? funnelState.formPackage.split(" (")[0]
      : "Sana Uygun Paketi Seç";
    subText.textContent = `${funnelState.branch} · ${pkgLabel}`;
    ctaBtn.textContent = "Ön Başvuru →";
    ctaBtn.setAttribute("href", "#on-basvuru");
  } else {
    statusText.textContent = "1:1 KONTENJAN AÇIK";
    subText.textContent = `${funnelState.branch} · 45 Sn Ücretsiz Analiz`;
    ctaBtn.textContent = "45 Sn Analiz →";
    ctaBtn.setAttribute("href", "#hazirlik-testi");
  }
}

/* --------------------------------------------------------------------------
   BRANŞ SENKRONİZASYONU (Hero ↔ Sekmeler ↔ Quiz ↔ Form)
   -------------------------------------------------------------------------- */
function setBranch(branchName, { syncQuiz = true, fromHeroClick = false } = {}) {
  if (!BRANCH_DATA[branchName]) return;
  funnelState.branch = branchName;

  if (fromHeroClick) {
    funnelState.userPickedBranchInHero = true;
  }

  // Hero seçici güncelle
  const heroLabel = document.getElementById("heroSelectedBranchLabel");
  if (heroLabel) heroLabel.textContent = `SEÇİLİ: ${trUpper(branchName)}`;

  document.querySelectorAll("[data-branch-select]").forEach((btn) => {
    const active = btn.dataset.branchSelect === branchName;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  // Branş sekmeleri güncelle
  document.querySelectorAll("[data-branch-tab]").forEach((tab) => {
    const active = tab.dataset.branchTab === branchName;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  // Form branş chipleri güncelle
  document.querySelectorAll("[data-form-branch]").forEach((chip) => {
    const active = chip.dataset.formBranch === branchName;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });

  // Quiz 1. sorusunu eşitle; kullanıcı Hero'da bilerek branş seçtiyse Quiz Adım 2'den başlasın!
  if (syncQuiz) {
    const q0 = QUIZ_QUESTIONS[0].options.find((opt) => opt.value === branchName);
    if (q0) {
      funnelState.quizAnswers.branch = q0;
    }
    if (!funnelState.quizCompleted) {
      if (fromHeroClick && funnelState.quizStep === 0) {
        funnelState.quizStep = 1;
      }
      renderQuiz();
    }
  }

  renderBranchPanel(branchName);
  updatePreviewMessage();
  updateStickyBar();
}

function renderBranchPanel(branchName) {
  const panel = document.getElementById("branchPanel");
  const data = BRANCH_DATA[branchName];
  if (!panel || !data) return;

  const pointsHtml = data.points.map((pt) => `<li>${pt}</li>`).join("");

  panel.innerHTML = `
    <div class="branch-panel__grid">
      <div class="branch-panel__main">
        <div class="branch-panel__code">${data.code}</div>
        <h3 class="h3">${data.title}</h3>
        <p class="branch-panel__desc">${data.desc}</p>
        <ul class="branch-points">${pointsHtml}</ul>
        <div class="branch-specs">
          <div class="branch-spec-box">
            <div class="branch-spec-box__label">Referans Sınav Yapısı</div>
            <div class="branch-spec-box__val">${data.standards}</div>
          </div>
          <div class="branch-spec-box">
            <div class="branch-spec-box__label">Koçluk Çalışma Odağı</div>
            <div class="branch-spec-box__val">${data.focus}</div>
          </div>
        </div>
      </div>
      <div class="branch-panel__side">
        <img
          src="assets/images/tactical-conditioning-gear.jpg"
          alt="${branchName} fiziki yeterlilik hazırlık ekipmanları"
          class="branch-panel__img"
          width="1200"
          height="675"
          loading="lazy"
        >
        <div class="branch-panel__side-content">
          <p>${data.sideText}</p>
          <a href="#paketler" class="inline-link">${branchName} İçin Paketleri İncele ↓</a>
        </div>
      </div>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   45 SANİYELİK HAZIRLIK ANALİZİ (MİKRO-FUNNEL — DOĞRU PROFİLLEME)
   -------------------------------------------------------------------------- */
function evaluateQuiz() {
  const a = funnelState.quizAnswers;
  const totalVipScore =
    (a.branch?.vipScore || 0) +
    (a.timeline?.vipScore || 0) +
    (a.level?.vipScore || 0) +
    (a.schedule?.vipScore || 0) +
    (a.support?.vipScore || 0);

  const isCritical = Boolean(a.timeline?.criticalTime || a.level?.injuryRisk);
  const supportMode = a.support?.supportMode || "standard";
  const isBusy = Boolean(a.schedule?.busySchedule);

  // Puanlama gerçekten karara etki eder: kritik durum, yüksek bileşik risk (>=5) veya yakın takip talebi -> 10.000 TL
  const recommendVip =
    isCritical ||
    supportMode === "whatsapp" ||
    supportMode === "video" ||
    totalVipScore >= 5;

  let profileTitle = "";
  let badgeLabel = "";
  let badgeClass = "";
  let meterFill = 5;
  let meterClass = "is-filled-caution";
  let summary = "";
  let altNote = "";

  if (isCritical) {
    profileTitle = "Kritik Viraj — Sıfır Hata Modu";
    badgeLabel = "KRİTİK ÖNCELİK";
    badgeClass = "quiz-result__badge--critical";
    meterFill = 9;
    meterClass = "is-filled-critical";
    summary = a.level?.injuryRisk
      ? "Hassas eklem veya sakatlık geçmişin varken deneme-yanılma yapacak tek bir haftan yok. Haftalık 15 dk görüntülü form analizi ve gün içi 7/24 WhatsApp müdahalesiyle sakatlanmadan en güvenli ilerleyişe ihtiyacın var."
      : "Sınav kapıdayken tek bir haftayı verimsiz geçirmek veya yanlış yüklenmek tüm dönemi riske atar. Haftalık 15 dk görüntülü analiz ve 7/24 WhatsApp desteğiyle hata payını en aza indirerek hızlanmalısın.";
    altNote = "Kendi disiplinimi kesin korurum, bütçemi daha dengeli tutmak istiyorum diyorsan Saha Planı (5.000 ₺/Ay) ile de başlayabilirsin.";
  } else if (recommendVip && (isBusy || supportMode === "whatsapp")) {
    profileTitle = "Yoğun Mesai & Vardiya Profili";
    badgeLabel = "YAKIN TAKİP ÖNERİLİR";
    badgeClass = "quiz-result__badge--caution";
    meterFill = 7;
    meterClass = "is-filled-caution";
    summary =
      "Sorunun güçsüzlük değil; yoğun iş, vardiya veya KPSS temposunda yalnız kaldığında 2. haftada ritmi kaybetme riski. Gün içi program değiştiğinde 7/24 WhatsApp'tan anında çözüm almak ve her hafta yüz yüze kontrol görmek seni yarışta tutar.";
    altNote = "Gün içi desteğe ihtiyaç duymadan yalnızca haftalık revizeyle gidebilirim diyorsan Saha Planı (5.000 ₺/Ay) da güçlü bir alternatiftir.";
  } else if (recommendVip) {
    profileTitle = "Derece & Teknik Analiz Profili";
    badgeLabel = "BİREBİR OPTİMİZASYON";
    badgeClass = "quiz-result__badge--caution";
    meterFill = 7;
    meterClass = "is-filled-caution";
    summary =
      "Süreci şansa bırakmak istemiyorsun. Haftalık 15 dakikalık görüntülü analizle şınav/parkur formundaki saniye çalan küçük hataları anlık düzeltmek ve 7/24 doğrudan erişimle gelişimini hızlandırmak senin için en verimli yol.";
    altNote = "Eğer yüz yüze görüntülü görüşme olmadan haftalık yazılı/sesli revize yeterli dersen Saha Planı (5.000 ₺/Ay) seçeneğine bakabilirsin.";
  } else if (a.level?.key === "C") {
    profileTitle = "Barajdan 100 Puana Sıçrama Profili";
    badgeLabel = "DERECE ODAKLI";
    badgeClass = "quiz-result__badge--ready";
    meterFill = 6;
    meterClass = "is-filled-ready";
    summary =
      "Temelin ve öz disiplinin yerinde ama genel sporla sınav performansı farklıdır. Seni asil listeye sokacak 90–100 puan bandına çıkmak için branşına özel patlayıcı hız, laktik eşik ve haftalık veri bazlı revize tam ihtiyacın olan yapı.";
    altNote = "Sınavına 6 haftadan az kaldığında birebir görüntülü form analizi için Birebir Yakın Takip'e (10.000 ₺/Ay) geçebilirsin.";
  } else {
    profileTitle = "Temel İnşa & Sistemli Plan Profili";
    badgeLabel = "SİSTEME HAZIR";
    badgeClass = "quiz-result__badge--ready";
    meterFill = 5;
    meterClass = "is-filled-ready";
    summary =
      "Önünde doğru kullanırsan çok değerli bir zaman var. İhtiyacın olmayan ek maliyetlere girmeden; günlük hayatına tam oturan kişiye özel planlama ve her hafta performansına göre yapılan disiplinli revizeyle sınav gününe sağlam hazırlanabilirsin.";
    altNote = "İstersen haftalık 15 dk görüntülü analiz ve 7/24 WhatsApp desteği içeren Birebir Yakın Takip (10.000 ₺/Ay) paketini de inceleyebilirsin.";
  }

  const recommendedPackage = recommendVip
    ? "Birebir Yakın Takip (10.000 TL/Ay)"
    : "Saha Planı (5.000 TL/Ay)";

  const packageShortName = recommendVip ? "BİREBİR YAKIN TAKİP" : "SAHA PLANI";
  const packagePrice = recommendVip ? "10.000 ₺ / Ay" : "5.000 ₺ / Ay";
  const packageHighlights = recommendVip
    ? [
        "Kişiye özel branş planı + öncelikli ilerleme analizi ve revizeler",
        "Haftalık 15 dk nokta atışı görüntülü görüşme & teknik analiz",
        "7/24 WhatsApp desteği (vardiya, ağrı ve anlık form sorularında)"
      ]
    : [
        "Branşına, VKİ'ne ve iş/okul saatine özel hazırlanan plan",
        "Haftalık ilerleme verilerinin analizi ve yeni hafta revizesi",
        "Ev, park veya salon imkanlarına uyumlu — zorunlu taahhüt yok"
      ];

  const focusItems = [
    `${funnelState.branch} kriterlerine uygun branş odaklı yüklenme (genel salon programı yerine doğrudan sınav motoru)`,
    a.level?.injuryRisk
      ? "Eklem ve kaval kemiği koruyucu kademeli artış + düzenli form kontrolü"
      : a.level?.key === "A"
        ? "VKİ (18–27) dengesini güç kaybetmeden kurma ve temel dayanıklılık inşası"
        : "Saniye ve tekrar çalan teknik hataların haftalık analiz ve revizeyle kapatılması",
    isBusy
      ? "Yoğun iş/vardiya/KPSS saatlerine tam uyumlu 45–60 dakikalık sürdürülebilir idman akışı"
      : "Sınav takvimine göre periyotlanmış zirve kondisyon ve süre yönetimi"
  ];

  return {
    recommendVip,
    recommendedPackage,
    packageShortName,
    packagePrice,
    packageHighlights,
    profileTitle,
    badgeLabel,
    badgeClass,
    meterFill,
    meterClass,
    summary,
    altNote,
    focusItems
  };
}

function highlightRecommendedPlanCard(packageName) {
  document.querySelectorAll("[data-plan-card]").forEach((card) => {
    const match = card.dataset.planCard === packageName;
    card.classList.toggle("is-quiz-match", match);
  });
}

function setFormPackage(packageName, { explicit = false } = {}) {
  funnelState.formPackage = packageName;
  if (explicit) funnelState.packageExplicitlyChosen = true;

  document.querySelectorAll("[data-form-package]").forEach((chip) => {
    const active = chip.dataset.formPackage === packageName;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
  updatePreviewMessage();
  updateStickyBar();
}

function setFormLevel(levelText) {
  funnelState.formLevel = levelText;
  document.querySelectorAll("[data-form-level]").forEach((chip) => {
    const active = chip.dataset.formLevel === levelText;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
  updatePreviewMessage();
}

function renderQuiz() {
  const container = document.getElementById("quizContainer");
  if (!container) return;

  if (funnelState.quizCompleted && funnelState.quizRecommendation) {
    const rec = funnelState.quizRecommendation;
    const segmentsHtml = Array.from({ length: 10 }, (_, idx) => {
      const filled = idx < rec.meterFill ? rec.meterClass : "";
      return `<span class="${filled}"></span>`;
    }).join("");

    const focusHtml = rec.focusItems.map((item) => `<li>${item}</li>`).join("");
    const highlightsHtml = rec.packageHighlights.map((h) => `<li>${h}</li>`).join("");

    container.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-result__top">
          <span class="quiz-step-label">ANALİZ RAPORU // ${trUpper(funnelState.branch)}</span>
          <span class="quiz-result__badge ${rec.badgeClass}">${rec.badgeLabel}</span>
        </div>

        <h3 class="h2" style="margin-bottom: 10px;">${rec.profileTitle}</h3>

        <div class="meter-block">
          <div class="meter-block__head">
            <span>TAKİP &amp; REVİZE ÖNCELİK YOĞUNLUĞU</span>
            <span>${rec.meterFill} / 10</span>
          </div>
          <div class="meter-segments" aria-hidden="true">${segmentsHtml}</div>
        </div>

        <p class="quiz-result__summary">${rec.summary}</p>

        <ul class="quiz-focus-list">${focusHtml}</ul>

        <div class="quiz-rec-box">
          <div class="quiz-rec-box__eyebrow">ANALİZİNE GÖRE EŞLEŞEN PAKET</div>
          <div class="quiz-rec-box__row">
            <strong class="h3">${rec.packageShortName}</strong>
            <span class="quiz-rec-box__price">${rec.packagePrice}</span>
          </div>
          <ul class="quiz-rec-highlights">${highlightsHtml}</ul>
          <p class="quiz-rec-box__alt">${rec.altNote}</p>
        </div>

        <div class="quiz-result__actions">
          <a href="#on-basvuru" class="btn btn-tactical-primary btn--full" id="quizToApplyBtn">
            <span>Analizimi Ön Başvuruya Aktar &amp; Gönder</span>
            <span aria-hidden="true">→</span>
          </a>
          <p class="quiz-result__micro">Ücretsiz ön değerlendirme · Bağlayıcı değil · Ödeme alınmaz</p>
          <div class="quiz-result__secondary-row">
            <a href="#paketler" class="inline-link">İki Paketi Karşılaştır ↓</a>
            <button type="button" class="quiz-back-btn" id="quizRestartBtn">Analizi Tekrarla</button>
          </div>
        </div>
      </div>
    `;

    const toApplyBtn = document.getElementById("quizToApplyBtn");
    if (toApplyBtn) {
      toApplyBtn.addEventListener("click", () => {
        const nameInput = document.getElementById("applicantName");
        if (nameInput) {
          setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
        }
        showToast("Analiz bilgilerin ön başvuruya aktarıldı.");
      });
    }

    const restartBtn = document.getElementById("quizRestartBtn");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        funnelState.quizCompleted = false;
        funnelState.quizStep = 0;
        funnelState.quizRecommendation = null;
        highlightRecommendedPlanCard("");
        renderQuiz();
        updatePreviewMessage();
        updateStickyBar();
      });
    }
    return;
  }

  const q = QUIZ_QUESTIONS[funnelState.quizStep];
  const currentAnswer = funnelState.quizAnswers[q.id];

  const progressHtml = QUIZ_QUESTIONS.map((_, idx) => {
    let cls = "quiz-progress__seg";
    if (idx < funnelState.quizStep) cls += " is-done";
    else if (idx === funnelState.quizStep) cls += " is-current";
    return `<span class="${cls}"></span>`;
  }).join("");

  const optionsHtml = q.options
    .map((opt) => {
      const selected = currentAnswer && currentAnswer.value === opt.value;
      return `
        <button
          type="button"
          class="quiz-option ${selected ? "is-selected" : ""}"
          data-quiz-key="${opt.key}"
        >
          <span class="quiz-option__key">${opt.key}</span>
          <span class="quiz-option__text">
            <span class="quiz-option__title">${opt.title}</span>
            <span class="quiz-option__sub">${opt.sub}</span>
          </span>
        </button>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="quiz-top">
      <span class="quiz-step-label">ADIM 0${funnelState.quizStep + 1} / 0${QUIZ_QUESTIONS.length}</span>
      <span class="quiz-meta-tag">${funnelState.quizStep > 0 ? `BRANŞ: ${trUpper(funnelState.branch)}` : "TEK DOKUNUŞ · YAZMA YOK"}</span>
    </div>
    <div class="quiz-progress" aria-hidden="true">${progressHtml}</div>
    <h3 class="h3 quiz-question">${q.question}</h3>
    <p class="quiz-hint">${q.hint}</p>
    <div class="quiz-options">${optionsHtml}</div>
    <div class="quiz-footer">
      <button type="button" class="quiz-back-btn" id="quizBackBtn" ${funnelState.quizStep === 0 ? "disabled" : ""}>
        ← Geri
      </button>
      <span class="quiz-meta-tag">Ücretsiz · Bağlayıcı Değil</span>
    </div>
  `;

  container.querySelectorAll(".quiz-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = q.options.find((o) => o.key === btn.dataset.quizKey);
      if (!chosen) return;

      funnelState.quizAnswers[q.id] = chosen;

      if (q.id === "branch") {
        setBranch(chosen.value, { syncQuiz: false });
      }
      if (q.id === "level" && chosen.levelTag) {
        setFormLevel(chosen.levelTag);
      }

      if (funnelState.quizStep < QUIZ_QUESTIONS.length - 1) {
        funnelState.quizStep += 1;
        renderQuiz();
      } else {
        funnelState.quizCompleted = true;
        funnelState.quizRecommendation = evaluateQuiz();
        setFormPackage(funnelState.quizRecommendation.recommendedPackage, { explicit: false });
        highlightRecommendedPlanCard(funnelState.quizRecommendation.recommendedPackage);
        renderQuiz();
        updateStickyBar();
      }
    });
  });

  const backBtn = document.getElementById("quizBackBtn");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      if (funnelState.quizStep > 0) {
        funnelState.quizStep -= 1;
        renderQuiz();
      }
    });
  }
}

/* --------------------------------------------------------------------------
   OLAY DİNLEYİCİLERİ VE BAŞLATMA
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // İlk durum: POMEM ön-gösterim ama Hero tıklanmadığı için quiz Adım 1'de başlar
  setBranch("POMEM", { syncQuiz: true, fromHeroClick: false });
  renderQuiz();

  // Hero branş seçicileri (tıklanınca quiz otomatik Adım 2'ye hazır geçer)
  document.querySelectorAll("[data-branch-select]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setBranch(btn.dataset.branchSelect, { syncQuiz: true, fromHeroClick: true });
      showToast(`${btn.dataset.branchSelect} seçildi — sayfa ve analiz uyarlandı.`);
    });
  });

  // Branş odak sekmeleri
  document.querySelectorAll("[data-branch-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      setBranch(tab.dataset.branchTab, { syncQuiz: true, fromHeroClick: false });
    });
  });

  // Paket kartı ön başvuru butonları -> Form paketini seçip yumuşak kaydırır
  document.querySelectorAll("[data-select-package]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pkg = btn.dataset.selectPackage;
      setFormPackage(pkg, { explicit: true });
      const applyEl = document.getElementById("on-basvuru");
      if (applyEl) {
        applyEl.scrollIntoView({ behavior: "smooth" });
      }
      const nameInput = document.getElementById("applicantName");
      if (nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
      showToast(`${pkg.split(" (")[0]} seçildi — ön başvuru hazır.`);
    });
  });

  // Form chipleri
  document.querySelectorAll("[data-form-branch]").forEach((chip) => {
    chip.addEventListener("click", () => {
      setBranch(chip.dataset.formBranch, { syncQuiz: false });
    });
  });

  document.querySelectorAll("[data-form-level]").forEach((chip) => {
    chip.addEventListener("click", () => {
      setFormLevel(chip.dataset.formLevel);
    });
  });

  document.querySelectorAll("[data-form-package]").forEach((chip) => {
    chip.addEventListener("click", () => {
      setFormPackage(chip.dataset.formPackage, { explicit: true });
    });
  });

  // Form metin alanları canlı önizleme güncellemesi
  const nameInput = document.getElementById("applicantName");
  const noteInput = document.getElementById("applicantNote");
  const formError = document.getElementById("formError");

  if (nameInput) {
    nameInput.addEventListener("input", () => {
      if (formError) formError.textContent = "";
      updatePreviewMessage();
    });
  }
  if (noteInput) {
    noteInput.addEventListener("input", updatePreviewMessage);
  }

  // Mesaj kopyalama butonu
  const copyBtn = document.getElementById("copyMessageBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const msg = buildApplicationMessage();
      try {
        await navigator.clipboard.writeText(msg);
        showToast("Başvuru mesajı kopyalandı.");
      } catch {
        showToast("Mesajı seçip kopyalayabilirsin.");
      }
    });
  }

  // Ön Başvuru Formu Gönderimi -> WhatsApp (Mobilde in-app browser dostu direkt yönlendirme)
  const form = document.getElementById("applicationForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = nameInput ? nameInput.value.trim() : "";
      if (nameVal.length < 2) {
        if (formError) {
          formError.textContent = "Lütfen devam etmek için adını ve soyadını yaz.";
        }
        if (nameInput) nameInput.focus();
        return;
      }

      if (formError) formError.textContent = "";
      const message = buildApplicationMessage();
      showToast("WhatsApp ön başvuru mesajın açılıyor...");
      openWhatsApp(message);
    });
  }

  // Scroll İlerleme Çubuğu
  const progressBar = document.getElementById("scrollProgress");
  const updateScrollProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Mobil Adaptif Sticky Alt Bar (Hero, Aktif Quiz veya Form Görünürken Gizlenir)
  if ("IntersectionObserver" in window) {
    const bindObserver = (id, key, threshold = 0.12) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            funnelState.visibility[key] = entry.isIntersecting;
            updateStickyBar();
          });
        },
        { threshold }
      );
      obs.observe(el);
    };

    bindObserver("heroSection", "inHero", 0.12);
    bindObserver("hazirlik-testi", "inQuiz", 0.25);
    bindObserver("paketler", "inHotZone", 0.15);
    bindObserver("on-basvuru", "inApply", 0.15);
  }
});
