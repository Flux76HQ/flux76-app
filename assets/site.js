const LANGUAGES = [
  "en", "cs", "da", "de", "el", "es", "fi", "fr", "hu", "it",
  "ja", "ko", "nl", "no", "pl", "pt", "sv", "tr", "uk", "zh"
];

// Languages a page offers beyond the site-wide ones. Colors of the Day also
// has the languages of its App Store listing ("pt" stays European Portuguese).
const EXTRA_LANGUAGES = {
  "colors-of-the-day": ["hr", "pt-BR", "ro", "ru", "sk", "sl"],
  "colors-of-the-day-challenge": ["hr", "pt-BR", "ro", "ru", "sk", "sl"]
};

// Browser languages that map onto a site language.
const LANGUAGE_ALIASES = { nb: "no", nn: "no", "pt-pt": "pt" };

const SITE_COPY = {
  en: {
    language: "Languages", appearance: "Appearance", system: "System", light: "Light", dark: "Dark",
    homeTitle: "Apps made with care.",
    homeLede: "A quiet home for the apps by Flux76. Clear, privacy-friendly and built to last.",
    coming: "More apps will follow."
  },
  cs: {
    language: "Jazyky", appearance: "Vzhled", system: "Systém", light: "Světlý", dark: "Tmavý",
    homeTitle: "Aplikace tvořené s péčí.",
    homeLede: "Klidné místo pro aplikace Flux76. Přehledné, šetrné k soukromí a vytvořené tak, aby vydržely.",
    coming: "Další aplikace budou následovat."
  },
  da: {
    language: "Sprog", appearance: "Udseende", system: "System", light: "Lys", dark: "Mørk",
    homeTitle: "Apps skabt med omtanke.",
    homeLede: "Et roligt hjem til apps fra Flux76. Enkle, privatlivsvenlige og bygget til at holde.",
    coming: "Flere apps følger."
  },
  de: {
    language: "Sprachen", appearance: "Darstellung", system: "System", light: "Hell", dark: "Dunkel",
    homeTitle: "Apps mit Sorgfalt gemacht.",
    homeLede: "Ein ruhiges Zuhause für die Apps von Flux76. Klar, datenschutzfreundlich und für die Zukunft gebaut.",
    coming: "Weitere Apps folgen."
  },
  el: {
    language: "Γλώσσες", appearance: "Εμφάνιση", system: "Σύστημα", light: "Φωτεινό", dark: "Σκούρο",
    homeTitle: "Εφαρμογές φτιαγμένες με φροντίδα.",
    homeLede: "Ένα ήρεμο σπίτι για τις εφαρμογές της Flux76. Απλές, φιλικές προς την ιδιωτικότητα και φτιαγμένες για να αντέχουν.",
    coming: "Θα ακολουθήσουν περισσότερες εφαρμογές."
  },
  es: {
    language: "Idiomas", appearance: "Apariencia", system: "Sistema", light: "Claro", dark: "Oscuro",
    homeTitle: "Apps hechas con cuidado.",
    homeLede: "Un espacio tranquilo para las apps de Flux76. Claras, respetuosas con la privacidad y hechas para durar.",
    coming: "Pronto llegarán más apps."
  },
  fi: {
    language: "Kielet", appearance: "Ulkoasu", system: "Järjestelmä", light: "Vaalea", dark: "Tumma",
    homeTitle: "Huolella tehtyjä sovelluksia.",
    homeLede: "Rauhallinen koti Flux76:n sovelluksille. Selkeitä, yksityisyyttä kunnioittavia ja tehty kestämään.",
    coming: "Lisää sovelluksia on tulossa."
  },
  fr: {
    language: "Langues", appearance: "Apparence", system: "Système", light: "Clair", dark: "Sombre",
    homeTitle: "Des apps conçues avec soin.",
    homeLede: "Un espace calme pour les apps de Flux76. Claires, respectueuses de la vie privée et faites pour durer.",
    coming: "D'autres apps suivront."
  },
  hu: {
    language: "Nyelvek", appearance: "Megjelenés", system: "Rendszer", light: "Világos", dark: "Sötét",
    homeTitle: "Gondosan készített appok.",
    homeLede: "Nyugodt otthon a Flux76 appjainak. Átláthatók, adatvédelem-központúak és hosszú távra készültek.",
    coming: "További appok érkeznek."
  },
  it: {
    language: "Lingue", appearance: "Aspetto", system: "Sistema", light: "Chiaro", dark: "Scuro",
    homeTitle: "App realizzate con cura.",
    homeLede: "Uno spazio tranquillo per le app di Flux76. Chiare, attente alla privacy e fatte per durare.",
    coming: "Altre app arriveranno."
  },
  ja: {
    language: "言語", appearance: "表示", system: "システム", light: "ライト", dark: "ダーク",
    homeTitle: "こだわって作ったアプリ。",
    homeLede: "Flux76のアプリのための落ち着いた場所。分かりやすく、プライバシーに配慮し、長く使えるように作られています。",
    coming: "今後さらにアプリが加わります。"
  },
  ko: {
    language: "언어", appearance: "화면 모드", system: "시스템", light: "라이트", dark: "다크",
    homeTitle: "정성을 담아 만든 앱.",
    homeLede: "Flux76 앱을 위한 차분한 공간입니다. 명확하고 개인정보를 존중하며 오래 사용할 수 있도록 만들었습니다.",
    coming: "더 많은 앱이 추가될 예정입니다."
  },
  nl: {
    language: "Talen", appearance: "Weergave", system: "Systeem", light: "Licht", dark: "Donker",
    homeTitle: "Apps met aandacht gemaakt.",
    homeLede: "Een rustig thuis voor de apps van Flux76. Duidelijk, privacyvriendelijk en gebouwd om lang mee te gaan.",
    coming: "Meer apps volgen."
  },
  no: {
    language: "Språk", appearance: "Utseende", system: "System", light: "Lys", dark: "Mørk",
    homeTitle: "Apper laget med omtanke.",
    homeLede: "Et rolig hjem for appene fra Flux76. Tydelige, personvernvennlige og bygget for å vare.",
    coming: "Flere apper kommer."
  },
  pl: {
    language: "Języki", appearance: "Wygląd", system: "System", light: "Jasny", dark: "Ciemny",
    homeTitle: "Aplikacje tworzone z troską.",
    homeLede: "Spokojne miejsce dla aplikacji Flux76. Przejrzyste, przyjazne prywatności i stworzone na lata.",
    coming: "Pojawią się kolejne aplikacje."
  },
  pt: {
    language: "Idiomas", appearance: "Aparência", system: "Sistema", light: "Claro", dark: "Escuro",
    homeTitle: "Apps criadas com cuidado.",
    homeLede: "Um espaço tranquilo para as apps da Flux76. Claras, focadas na privacidade e feitas para durar.",
    coming: "Mais apps chegarão."
  },
  sv: {
    language: "Språk", appearance: "Utseende", system: "System", light: "Ljust", dark: "Mörkt",
    homeTitle: "Appar skapade med omsorg.",
    homeLede: "Ett lugnt hem för apparna från Flux76. Tydliga, integritetsvänliga och byggda för att hålla.",
    coming: "Fler appar kommer."
  },
  tr: {
    language: "Diller", appearance: "Görünüm", system: "Sistem", light: "Açık", dark: "Koyu",
    homeTitle: "Özenle geliştirilen uygulamalar.",
    homeLede: "Flux76 uygulamaları için sakin bir yuva. Anlaşılır, gizlilik dostu ve uzun ömürlü.",
    coming: "Daha fazla uygulama gelecek."
  },
  uk: {
    language: "Мови", appearance: "Вигляд", system: "Система", light: "Світлий", dark: "Темний",
    homeTitle: "Застосунки, створені з турботою.",
    homeLede: "Спокійний дім для застосунків Flux76. Зрозумілі, дружні до приватності та створені надовго.",
    coming: "Згодом з'являться інші застосунки."
  },
  hr: {
    language: "Jezici", appearance: "Izgled", system: "Sustav", light: "Svijetlo", dark: "Tamno",
    homeTitle: "Aplikacije izrađene s pažnjom.",
    homeLede: "Mirno mjesto za aplikacije tvrtke Flux76. Jasne, prijateljske prema privatnosti i napravljene da traju.",
    coming: "Uskoro stiže još aplikacija."
  },
  "pt-BR": {
    language: "Idiomas", appearance: "Aparência", system: "Sistema", light: "Claro", dark: "Escuro",
    homeTitle: "Apps feitos com cuidado.",
    homeLede: "Um espaço tranquilo para os apps da Flux76. Claros, focados em privacidade e feitos para durar.",
    coming: "Mais apps em breve."
  },
  ro: {
    language: "Limbi", appearance: "Aspect", system: "Sistem", light: "Luminos", dark: "Întunecat",
    homeTitle: "Aplicații făcute cu grijă.",
    homeLede: "Un loc liniștit pentru aplicațiile Flux76. Clare, prietenoase cu viața privată și făcute să dureze.",
    coming: "Vor urma și alte aplicații."
  },
  ru: {
    language: "Языки", appearance: "Оформление", system: "Системное", light: "Светлое", dark: "Тёмное",
    homeTitle: "Приложения, сделанные с заботой.",
    homeLede: "Спокойное место для приложений Flux76. Понятные, бережные к конфиденциальности и созданные надолго.",
    coming: "Скоро появятся и другие приложения."
  },
  sk: {
    language: "Jazyky", appearance: "Vzhľad", system: "Systém", light: "Svetlý", dark: "Tmavý",
    homeTitle: "Aplikácie vytvorené so starostlivosťou.",
    homeLede: "Pokojné miesto pre aplikácie Flux76. Prehľadné, šetrné k súkromiu a vytvorené tak, aby vydržali.",
    coming: "Ďalšie aplikácie budú nasledovať."
  },
  sl: {
    language: "Jeziki", appearance: "Videz", system: "Sistem", light: "Svetlo", dark: "Temno",
    homeTitle: "Aplikacije, narejene s skrbnostjo.",
    homeLede: "Miren dom za aplikacije Flux76. Jasne, prijazne do zasebnosti in narejene, da trajajo.",
    coming: "Sledile bodo še druge aplikacije."
  },
  zh: {
    language: "语言", appearance: "外观", system: "跟随系统", light: "浅色", dark: "深色",
    homeTitle: "用心打造的应用。",
    homeLede: "Flux76 应用的简洁空间。清晰、注重隐私，并为长久使用而打造。",
    coming: "更多应用即将推出。"
  }
};

// Homepage card for Zero Alibi. Its page exists in the languages listed in ZERO_ALIBI_PAGES.
const ZERO_ALIBI_CARD = {
  en: ["iPhone and iPad · Coming soon", "A detective game. Search a phone that isn’t yours and find out who is lying."],
  cs: ["iPhone a iPad · Již brzy", "Detektivní hra. Prohledejte cizí telefon a zjistěte, kdo lže."],
  da: ["iPhone og iPad · Kommer snart", "Et detektivspil. Gennemsøg en telefon, der ikke er din, og find ud af, hvem der lyver."],
  de: ["iPhone und iPad · Demnächst", "Ein Detektivspiel. Durchsuche ein fremdes Handy und finde heraus, wer lügt."],
  el: ["iPhone και iPad · Σύντομα", "Ένα παιχνίδι μυστηρίου. Ψάξε ένα τηλέφωνο που δεν είναι δικό σου και βρες ποιος λέει ψέματα."],
  es: ["iPhone y iPad · Próximamente", "Un juego de detectives. Registra un teléfono que no es tuyo y descubre quién miente."],
  fi: ["iPhone ja iPad · Tulossa pian", "Salapoliisipeli. Tutki puhelinta, joka ei ole sinun, ja selvitä, kuka valehtelee."],
  fr: ["iPhone et iPad · Bientôt", "Un jeu d’enquête. Fouillez un téléphone qui n’est pas le vôtre et découvrez qui ment."],
  hu: ["iPhone és iPad · Hamarosan", "Nyomozós játék. Kutass át egy idegen telefont, és derítsd ki, ki hazudik."],
  it: ["iPhone e iPad · Prossimamente", "Un gioco investigativo. Fruga in un telefono che non è tuo e scopri chi mente."],
  ja: ["iPhone・iPad · 近日公開", "推理ゲーム。他人のスマートフォンを調べ、嘘をついているのは誰かを突き止めましょう。"],
  ko: ["iPhone 및 iPad · 출시 예정", "추리 게임입니다. 다른 사람의 휴대폰을 살펴보고 누가 거짓말을 하는지 밝혀내세요."],
  nl: ["iPhone en iPad · Binnenkort", "Een detectivegame. Doorzoek een telefoon die niet van jou is en ontdek wie er liegt."],
  no: ["iPhone og iPad · Kommer snart", "Et detektivspill. Gjennomsøk en telefon som ikke er din, og finn ut hvem som lyver."],
  pl: ["iPhone i iPad · Wkrótce", "Gra detektywistyczna. Przeszukaj cudzy telefon i odkryj, kto kłamie."],
  pt: ["iPhone e iPad · Em breve", "Um jogo de detetives. Investigue um telemóvel que não é seu e descubra quem está a mentir."],
  sv: ["iPhone och iPad · Kommer snart", "Ett detektivspel. Sök igenom en telefon som inte är din och ta reda på vem som ljuger."],
  tr: ["iPhone ve iPad · Yakında", "Bir dedektiflik oyunu. Sana ait olmayan bir telefonu incele ve kimin yalan söylediğini bul."],
  uk: ["iPhone та iPad · Незабаром", "Детективна гра. Обшукайте чужий телефон і з’ясуйте, хто бреше."],
  zh: ["iPhone 和 iPad · 即将推出", "一款侦探游戏。搜查一部不属于你的手机，找出谁在说谎。"]
};
const ZERO_ALIBI_PAGES = { nl: "/zeroalibi/nl/", de: "/zeroalibi/de/", fr: "/zeroalibi/fr/" };

// Homepage card for Shoviq Classic. Its page exists in the languages listed in SHOVIQ_CLASSIC_PAGES.
const SHOVIQ_CLASSIC_CARD = {
  en: ["iPhone and iPad · Coming soon", "A crate puzzle. Push every crate onto a goal on a small 3D board."],
  cs: ["iPhone a iPad · Již brzy", "Logická hra s bednami. Dotlačte na malé 3D desce každou bednu na cíl."],
  da: ["iPhone og iPad · Kommer snart", "Et kassepuslespil. Skub hver kasse hen på et mål på en lille 3D-bane."],
  de: ["iPhone und iPad · Demnächst", "Ein Kistenpuzzle. Schiebe auf einem kleinen 3D-Spielfeld jede Kiste auf ein Ziel."],
  el: ["iPhone και iPad · Σύντομα", "Ένας γρίφος με κιβώτια. Σπρώξε κάθε κιβώτιο σε έναν στόχο, σε μια μικρή τρισδιάστατη πίστα."],
  es: ["iPhone y iPad · Próximamente", "Un puzle de cajas. Empuja cada caja hasta una meta en un pequeño tablero 3D."],
  fi: ["iPhone ja iPad · Tulossa pian", "Laatikkopulma. Työnnä jokainen laatikko maaliin pienellä 3D-laudalla."],
  fr: ["iPhone et iPad · Bientôt", "Un puzzle de caisses. Poussez chaque caisse sur un objectif, sur un petit plateau en 3D."],
  hu: ["iPhone és iPad · Hamarosan", "Ládatologatós logikai játék. Tolj minden ládát egy célmezőre egy kis 3D-s pályán."],
  it: ["iPhone e iPad · Prossimamente", "Un rompicapo con le casse. Spingi ogni cassa su un obiettivo in un piccolo tabellone 3D."],
  ja: ["iPhone・iPad · 近日公開", "木箱を押すパズル。小さな3Dの盤面で、すべての箱をゴールまで運びましょう。"],
  ko: ["iPhone 및 iPad · 출시 예정", "상자 퍼즐 게임입니다. 작은 3D 보드에서 모든 상자를 목표 지점으로 밀어 보세요."],
  nl: ["iPhone en iPad · Binnenkort", "Een kistenpuzzel. Duw op een klein 3D-bord elke kist naar een doel."],
  no: ["iPhone og iPad · Kommer snart", "Et kassepuslespill. Skyv hver kasse til et mål på et lite 3D-brett."],
  pl: ["iPhone i iPad · Wkrótce", "Łamigłówka ze skrzyniami. Przepchnij każdą skrzynię na cel na małej planszy 3D."],
  pt: ["iPhone e iPad · Em breve", "Um puzzle de caixas. Empurre cada caixa para um objetivo num pequeno tabuleiro 3D."],
  sv: ["iPhone och iPad · Kommer snart", "Ett lådpussel. Knuffa varje låda till ett mål på en liten 3D-bana."],
  tr: ["iPhone ve iPad · Yakında", "Bir sandık bulmacası. Küçük bir 3D tahtada her sandığı bir hedefe it."],
  uk: ["iPhone та iPad · Незабаром", "Головоломка з ящиками. Заштовхайте кожен ящик на ціль на невеликому 3D-полі."],
  zh: ["iPhone 和 iPad · 即将推出", "一款推箱子益智游戏。在小巧的 3D 棋盘上，把每个箱子推到目标点。"]
};
const SHOVIQ_CLASSIC_PAGES = { nl: "/shoviqclassic/nl/" };

// Pages that offer only some languages (the web-apps copy exists in English and Dutch).
const ONLY_LANGUAGES = {
  pwas: ["en", "nl"]
};

const pageName = document.body.dataset.page;
let languageRequest = 0;

// Which locale files each page needs. "discvault" is the shared DiscVault copy
// (same files as discvault.eu); "colors" is the Colors of the Day page copy.
const LOCALE_SOURCES = {
  discvault: (language) => `/assets/locales/${language}.json`,
  colors: (language) => `/assets/locales/colors-of-the-day/${language}.json`,
  pwas: (language) => `/assets/locales/pwas/${language}.json`
};

// Sources that fall back to English where a language has no translation.
const FALLBACK_SOURCES = ["pwas"];

const PAGE_LOCALES = {
  home: ["discvault", "colors", "pwas"],
  pwas: ["pwas"],
  discvault: ["discvault"],
  "colors-of-the-day": ["colors"],
  "colors-of-the-day-challenge": ["colors"]
};

async function loadLocales(language) {
  const sources = PAGE_LOCALES[pageName] || [];
  const entries = await Promise.all(sources.map(async (source) => {
    let response = await fetch(LOCALE_SOURCES[source](language));
    if (!response.ok && FALLBACK_SOURCES.includes(source)) {
      response = await fetch(LOCALE_SOURCES[source]("en"));
    }
    if (!response.ok) {
      throw new Error(`Unable to load ${source} locale ${language}: HTTP ${response.status}`);
    }
    return [source, await response.json()];
  }));
  return Object.fromEntries(entries);
}

// The languages this page offers.
const pageLanguages = ONLY_LANGUAGES[pageName]
  || LANGUAGES.concat(EXTRA_LANGUAGES[pageName] || []);

// The page's own spelling of a language code, or undefined when it does not offer it.
function supportedLanguage(code) {
  if (!code) {
    return undefined;
  }
  const lower = code.toLowerCase();
  const exact = pageLanguages.find((language) => language.toLowerCase() === lower);
  if (exact) {
    return exact;
  }
  const alias = LANGUAGE_ALIASES[lower] || LANGUAGE_ALIASES[lower.slice(0, 2)];
  if (alias && pageLanguages.includes(alias)) {
    return alias;
  }
  const base = lower.slice(0, 2);
  return pageLanguages.includes(base) ? base : undefined;
}

// A link can choose the language with ?lang=hr (for example from an App Store
// listing). The choice is not remembered; the visitor's own choice is.
function preferredLanguage() {
  const fromLink = supportedLanguage(new URLSearchParams(window.location.search).get("lang"));
  const saved = supportedLanguage(localStorage.getItem("flux76-language"));
  const browser = (navigator.languages || [navigator.language])
    .map(supportedLanguage)
    .find(Boolean);
  return fromLink || saved || browser || "en";
}

function pageCopy(language, locales) {
  const site = SITE_COPY[language];
  const locale = locales.discvault;

  if (pageName === "home") {
    return {
      hero_title: site.homeTitle,
      hero_lede: site.homeLede,
      app_platform: locale.routes.ios.label,
      app_description: locale.routes.ios.body,
      cotd_platform: locales.colors.home_platform,
      cotd_description: locales.colors.home_description,
      zeroalibi_platform: ZERO_ALIBI_CARD[language][0],
      zeroalibi_description: ZERO_ALIBI_CARD[language][1],
      shoviqclassic_platform: SHOVIQ_CLASSIC_CARD[language][0],
      shoviqclassic_description: SHOVIQ_CLASSIC_CARD[language][1],
      coming_note: site.coming,
      pwa_home_title: locales.pwas.home_title,
      pwa_home_more: locales.pwas.home_more,
      pwa_mealieshopper_summary: locales.pwas.mealieshopper_summary,
      pwa_hitradar_summary: locales.pwas.hitradar_summary,
      "pwa_doorbell-map_summary": locales.pwas["doorbell-map_summary"],
      "pwa_3dprint-pricing_summary": locales.pwas["3dprint-pricing_summary"]
    };
  }

  if (pageName === "pwas") {
    return locales.pwas;
  }

  if (pageName === "colors-of-the-day" || pageName === "colors-of-the-day-challenge") {
    return locales.colors;
  }

  return {
    platform: locale.routes.ios.label,
    eyebrow: locale.hero.eyebrow,
    hero_title: locale.hero.accent,
    hero_lede: locale.hero.lead,
    store_aria: locale.hero.appStore,
    screenshot_alt: locale.showcase.mobileLibrary,
    benefit_1_title: locale.capabilities.items[0].title,
    benefit_1_text: locale.capabilities.items[0].body,
    benefit_2_title: locale.capabilities.items[1].title,
    benefit_2_text: locale.capabilities.items[1].body,
    benefit_3_title: locale.trust.noTrackingTitle,
    benefit_3_text: locale.trust.noTrackingBody
  };
}

async function applyLanguage(language) {
  const activeLanguage = supportedLanguage(language) || "en";
  const request = ++languageRequest;
  const locales = await loadLocales(activeLanguage);

  if (request !== languageRequest) {
    return;
  }

  const copy = pageCopy(activeLanguage, locales);
  const site = SITE_COPY[activeLanguage];

  document.documentElement.lang = activeLanguage;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = copy[element.dataset.i18n];
    if (value) {
      element.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const value = copy[element.dataset.i18nAlt];
    if (value) {
      element.alt = value;
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = copy[element.dataset.i18nAria];
    if (value) {
      element.setAttribute("aria-label", value);
    }
  });

  document.querySelectorAll(".language-select").forEach((select) => {
    select.value = activeLanguage;
    select.setAttribute("aria-label", site.language);
    select.title = site.language;
  });

  document.querySelectorAll(".theme-select").forEach((select) => {
    select.setAttribute("aria-label", site.appearance);
    select.title = site.appearance;
    select.options[0].textContent = site.system;
    select.options[1].textContent = site.light;
    select.options[2].textContent = site.dark;
  });

  const storeBadge = document.querySelector(".store-badge");
  if (storeBadge) {
    storeBadge.src = `/assets/img/app-store-badge-${activeLanguage}.svg`;
  }

  // The privacy policy exists in English and Dutch only.
  document.querySelectorAll("[data-privacy-link]").forEach((link) => {
    link.href = activeLanguage === "nl"
      ? "/colors-of-the-day/privacy/nl/"
      : "/colors-of-the-day/privacy/";
  });

  document.querySelectorAll("[data-zeroalibi-link]").forEach((link) => {
    link.href = ZERO_ALIBI_PAGES[activeLanguage] || "/zeroalibi/";
  });
  document.querySelectorAll("[data-shoviqclassic-link]").forEach((link) => {
    link.href = SHOVIQ_CLASSIC_PAGES[activeLanguage] || "/shoviqclassic/";
  });
}

function reportLanguageError(error) {
  document.body.dataset.localeError = "true";
  console.error("Flux76 locale could not be applied.", error);
}

function applyTheme(theme) {
  // A page can fix its own look (data-force-theme="dark" on <body>, used by
  // Coreborn). It then ignores, and does not overwrite, the visitor's choice.
  const forced = document.body.dataset.forceTheme;
  if (forced === "light" || forced === "dark") {
    document.documentElement.dataset.theme = forced;
    return;
  }

  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  } else {
    document.documentElement.removeAttribute("data-theme");
  }

  document.querySelectorAll(".theme-select").forEach((select) => {
    select.value = theme;
  });

  localStorage.setItem("flux76-theme", theme);
}

document.querySelectorAll(".language-select").forEach((select) => {
  select.addEventListener("change", (event) => {
    // Only a language the visitor picks is remembered, so a page that does
    // not offer it (falling back to another language) never overwrites it.
    localStorage.setItem("flux76-language", event.target.value);
    applyLanguage(event.target.value).catch(reportLanguageError);
  });
});

document.querySelectorAll(".theme-select").forEach((select) => {
  select.addEventListener("change", (event) => applyTheme(event.target.value));
});

const savedTheme = localStorage.getItem("flux76-theme");
applyTheme(["light", "dark", "system"].includes(savedTheme) ? savedTheme : "system");

// Pages without translated copy (the privacy policies, written per language)
// keep their own language and leave the saved preference alone.
if (pageName in PAGE_LOCALES) {
  applyLanguage(preferredLanguage()).catch(reportLanguageError);
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
