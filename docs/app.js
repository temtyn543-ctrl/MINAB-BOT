const STORAGE_KEYS = {
  chats: "minab.web.chats.v1",
  activeChat: "minab.web.active-chat.v1",
  preferences: "minab.web.preferences.v1",
  apiKey: "minab.web.api-key",
  consent: "minab.web.api-consent",
};

const translations = {
  fa: {
    newChat: "گفت‌وگوی جدید",
    searchChats: "جست‌وجوی گفتگوها",
    navAssistant: "دستیار هوشمند",
    navTools: "ابزارهای محلی",
    navHistory: "تاریخچه",
    recentChats: "گفتگوهای اخیر",
    localStorageLabel: "ذخیره‌سازی محلی مرورگر",
    settingsLabel: "تنظیمات اتصال و حریم خصوصی",
    settingsLabelShort: "تنظیمات",
    needsSetup: "آماده پس از تأیید",
    connected: "آمادهٔ ارسال",
    workspaceReady: "فضای کاری آماده است",
    welcomeTitle: "امروز چه چیزی<br><em>بسازیم؟</em>",
    welcomeDescription: "پرسش بپرس، ایده‌ها را گسترش بده یا با ابزارهای محلی متن و داده‌هایت را مرتب کن.",
    promptExplainTitle: "یک موضوع را یاد بگیر",
    promptExplainBody: "مفهوم‌های پیچیده، ساده و شفاف",
    promptSummaryTitle: "خلاصه‌سازی",
    promptSummaryBody: "رسیدن سریع به نکته‌های اصلی",
    promptTranslateTitle: "ترجمهٔ روان",
    promptTranslateBody: "فارسی و انگلیسی، با حفظ لحن",
    promptCodeTitle: "همراه برنامه‌نویسی",
    promptCodeBody: "تحلیل، راه‌حل و بازبینی کد",
    setupNotice: "اتصال پیش‌فرض بدون کلید است؛ اگر سرویس عمومی پاسخ‌گو نبود، از تنظیمات می‌توان endpoint دیگری گذاشت. ارسال پس از تأیید شما انجام می‌شود.",
    configureNow: "تنظیمات پیشرفته",
    composerPlaceholder: "پیامت را بنویس؛ با AI یا ابزارهای محلی ادامه بده...",
    attachFile: "افزودن فایل",
    voiceInput: "گفتار",
    send: "ارسال",
    composerDisclaimer: "ارسال به مدل آنلاین فقط پس از تأیید شما انجام می‌شود.",
    localSuite: "بدون API · روی همین دستگاه",
    toolsTitle: "جعبه‌ابزار محلی",
    toolsIntro: "این ابزارها در مرورگر اجرا می‌شوند؛ چیزی به سرور ارسال نمی‌شود.",
    jsonToolTitle: "مرتب‌ساز JSON",
    jsonToolDescription: "اعتبارسنجی، مرتب‌سازی و کوچک‌سازی JSON",
    formatJson: "مرتب‌سازی JSON",
    minifyJson: "کوچک‌سازی",
    copyResult: "کپی خروجی",
    textToolTitle: "شمارش متن",
    textToolDescription: "تعداد واژه، نویسه و خط",
    textToolPlaceholder: "متن را اینجا وارد کن...",
    words: "واژه",
    characters: "نویسه",
    lines: "خط",
    csvToolTitle: "بررسی CSV",
    csvToolDescription: "شمارش سطر و ستون فایل جدولی",
    csvToolPlaceholder: "نام,شهر\nعلی,تهران",
    analyzeCsv: "تحلیل جدول",
    textCleanupTitle: "پاک‌سازی متن",
    textCleanupDescription: "فاصله‌های اضافی و سطرهای خالی را حذف کن",
    cleanText: "پاک‌سازی",
    privateArchive: "خصوصی · ذخیره‌شده در این مرورگر",
    historyTitle: "تاریخچهٔ گفتگوها",
    historyIntro: "گفتگوها روی همین دستگاه می‌مانند. پاک‌کردن داده‌های مرورگر آن‌ها را حذف می‌کند.",
    historyEmpty: "هنوز گفتگویی ذخیره نشده است.",
    buildLabel: "نسخهٔ آزمایشی وب",
    footerNotice: "بدون حساب MINAB · مدل عمومی بدون کلید",
    connectionPrivacy: "اتصال و حریم خصوصی",
    settingsTitle: "تنظیمات مدل",
    appearanceTitle: "ظاهر و تجربه",
    themeLabel: "رنگ‌بندی",
    fontLabel: "فونت",
    motionLabel: "انیمیشن‌های نرم",
    responseModeLabel: "سبک پاسخ",
    themeBlue: "آبی اقیانوسی",
    themeLight: "روشن",
    themePurple: "بنفش",
    themeEmerald: "زمردی",
    themeRose: "رز",
    themeSunset: "غروب",
    themeMono: "تک‌رنگ",
    fontVazir: "وزیرمتن",
    fontSystem: "سیستم",
    fontTahoma: "Tahoma",
    fontSerif: "سریف",
    modeBalanced: "متعادل",
    modeQuick: "کوتاه و سریع",
    modeDetailed: "با جزئیات",
    modeTutor: "آموزشی",
    modeCreative: "خلاقانه",
    apiKeyWarning: "اتصال پیش‌فرض بدون کلید است؛ اگر Pollinations در دسترس نباشد، درخواست به OVH AI فرستاده می‌شود. کلید اختیاری را در کد یا گیت‌هاب نگذار؛ اگر وارد کنی فقط در نشست مرورگر می‌ماند.",
    endpointLabel: "نشانی API سازگار با OpenAI",
    modelLabel: "شناسهٔ مدل",
    loadModels: "دریافت فهرست مدل‌ها",
    modelsLoaded: "فهرست مدل‌ها به‌روز شد.",
    modelsFailed: "فهرست مدل‌ها دریافت نشد؛ نشانی و پشتیبانی CORS سرویس را بررسی کن.",
    modelsUnavailable: "فهرست این ارائه‌دهنده آماده نیست؛ شناسهٔ مدل openai-fast انتخاب شده است.",
    apiKeyLabel: "کلید API (برای مدل عمومی لازم نیست)",
    showKey: "نمایش",
    hideKey: "پنهان",
    apiCostWarning: "Pollinations و مسیر جایگزین OVH بدون کلید درخواست می‌گیرند؛ ممکن است محدود یا قطع باشند و سهمیه/پایداری تضمین نیست. در خطا، متن درخواست ممکن است به ارائه‌دهندهٔ جایگزین هم برسد. اطلاعات حساس نفرست.",
    systemPromptLabel: "دستورالعمل دلخواه برای دستیار",
    systemPromptPlaceholder: "مثلاً: با فارسی روان و پاسخ‌های کوتاه جواب بده.",
    creativityLabel: "میزان خلاقیت",
    externalConsent: "می‌دانم که متن گفتگو و محتوای فایل پیوست‌شده برای تولید پاسخ به API خارجی ارسال می‌شود.",
    clearConnection: "پاک‌کردن اتصال",
    saveSettings: "ذخیرهٔ تنظیمات",
    sentByYou: "شما",
    assistantName: "MINAB AI",
    copy: "کپی",
    speak: "خواندن",
    retry: "تلاش دوباره",
    delete: "حذف",
    rename: "تغییر نام",
    exportMarkdown: "خروجی Markdown",
    openChat: "بازکردن",
    renamePrompt: "نام گفتگو را وارد کن:",
    confirmDelete: "این گفتگو حذف شود؟",
    confirmClearHistory: "همهٔ گفتگوها برای همیشه از این مرورگر حذف شوند؟",
    confirmSendToApi: "متن گفتگو و فایل پیوست‌شده به سرویس بیرونی {provider} فرستاده می‌شود.{fallbackNote} رایگان‌بودن و دسترسی دائمی تضمین نیست. ادامه می‌دهی؟",
    missingFields: "نشانی API و شناسهٔ مدل لازم هستند؛ برای این مدل عمومی کلید لازم نیست.",
    consentRequired: "ارسال پیام به سرویس خارجی نیازمند تأیید شماست.",
    invalidEndpoint: "نشانی API باید HTTPS باشد.",
    connectionSaved: "تنظیمات ذخیره شد؛ کلید اختیاری فقط در این نشست می‌ماند.",
    connectionCleared: "کلید نشست پاک شد.",
    chatCreated: "گفتگوی تازه ساخته شد.",
    chatDeleted: "گفتگو حذف شد.",
    historyCleared: "همهٔ گفتگوها حذف شدند.",
    copied: "کپی شد.",
    copyFailed: "کپی در این مرورگر ممکن نشد.",
    fileUnsupported: "فقط فایل‌های TXT، MD، CSV، JSON و LOG پشتیبانی می‌شوند.",
    fileTooLarge: "حداکثر اندازهٔ فایل متنی ۲۵۰ کیلوبایت است.",
    fileAdded: "فایل اضافه شد؛ پس از ارسال، متن آن به API می‌رود.",
    fileReadFailed: "خواندن فایل ممکن نشد.",
    noMessage: "اول یک پیام بنویس.",
    apiFailed: "درخواست API ناموفق بود.",
    apiError: "سرویس خطا برگرداند",
    networkError: "اتصال برقرار نشد؛ اینترنت، نشانی API و CORS سرویس را بررسی کن.",
    responseUnavailable: "پاسخ متنی از مدل دریافت نشد.",
    providerError401: "ارائه‌دهنده دسترسی را نپذیرفت. شاید کلید لازم باشد یا دسترسی عمومی محدود شده باشد.",
    providerError402: "سهمیهٔ رایگان در دسترس نیست یا سرویس درخواست را رد کرد.",
    providerError404: "شناسهٔ مدل یا نشانی API پیدا نشد.",
    providerError429: "سرویس شلوغ است؛ کمی بعد دوباره تلاش کن.",
    providerError5xx: "سرویس هوش مصنوعی موقتاً از دسترس خارج است.",
    requestTimedOut: "پاسخ دیر شد؛ اتصال یا شلوغی سرویس را بررسی کن و دوباره بفرست.",
    stopped: "تولید پاسخ متوقف شد.",
    speechUnsupported: "ورودی گفتار در این مرورگر پشتیبانی نمی‌شود.",
    speechPrivacy: "قابلیت تشخیص گفتار مرورگر ممکن است صدا را برای پردازش به سرویس مرورگر بفرستد. فقط در صورت موافقت ادامه بده.",
    speechStarted: "در حال شنیدن…",
    speechError: "ورودی گفتار ناموفق بود.",
    speechUnavailable: "خواندن صوتی در این مرورگر پشتیبانی نمی‌شود.",
    noChats: "گفتگویی پیدا نشد.",
    jsonValid: "JSON معتبر است.",
    jsonInvalid: "JSON نامعتبر است",
    noJson: "ابتدا JSON را وارد کن.",
    csvStats: "{rows} سطر داده · {columns} ستون",
    csvInvalid: "جدول خالی یا نامعتبر است.",
    exportFailed: "ساخت فایل خروجی ناموفق بود.",
    importIntoChat: "متن فایل پیوست شد",
    settingsNeeded: "اتصال API را تنظیم کن",
    noHistoryToExport: "گفتگویی برای خروجی وجود ندارد.",
    clearAllHistory: "پاک‌کردن همهٔ تاریخچه",
    localToolsEmpty: "این ابزارها کاملاً در مرورگر اجرا می‌شوند.",
    newChatPrompt: "پرسش تازه",
    locale: "fa-IR",
  },
  en: {
    newChat: "New chat",
    searchChats: "Search chats",
    navAssistant: "AI assistant",
    navTools: "Local tools",
    navHistory: "History",
    recentChats: "Recent chats",
    localStorageLabel: "Stored in this browser",
    settingsLabel: "Connection & privacy settings",
    settingsLabelShort: "Settings",
    needsSetup: "Ready after approval",
    connected: "Ready to send",
    workspaceReady: "Workspace ready",
    welcomeTitle: "What shall we<br><em>create today?</em>",
    welcomeDescription: "Ask a question, grow an idea, or use local tools to organize text and data.",
    promptExplainTitle: "Learn a topic",
    promptExplainBody: "Make complex ideas clear",
    promptSummaryTitle: "Summarize",
    promptSummaryBody: "Get to the key points quickly",
    promptTranslateTitle: "Translate naturally",
    promptTranslateBody: "Persian and English, preserving tone",
    promptCodeTitle: "Coding companion",
    promptCodeBody: "Analyze, solve, and review code",
    setupNotice: "The default works without a key. If the public service is unavailable, you can set another endpoint. Messages are sent only after approval.",
    configureNow: "Advanced settings",
    composerPlaceholder: "Write a message, then use AI or local tools...",
    attachFile: "Attach file",
    voiceInput: "Voice",
    send: "Send",
    composerDisclaimer: "Messages go to the online model only after you approve.",
    localSuite: "No API · runs on this device",
    toolsTitle: "Local toolkit",
    toolsIntro: "These tools run in your browser; no data is sent to a server.",
    jsonToolTitle: "JSON formatter",
    jsonToolDescription: "Validate, format, and minify JSON",
    formatJson: "Format JSON",
    minifyJson: "Minify",
    copyResult: "Copy output",
    textToolTitle: "Text counter",
    textToolDescription: "Count words, characters, and lines",
    textToolPlaceholder: "Enter text here...",
    words: "Words",
    characters: "Characters",
    lines: "Lines",
    csvToolTitle: "CSV inspector",
    csvToolDescription: "Count rows and columns in tabular data",
    csvToolPlaceholder: "name,city\nAli,Tehran",
    analyzeCsv: "Analyze table",
    textCleanupTitle: "Text cleanup",
    textCleanupDescription: "Remove extra spaces and blank lines",
    cleanText: "Clean text",
    privateArchive: "Private · stored in this browser",
    historyTitle: "Chat history",
    historyIntro: "Chats stay on this device. Clearing browser data will remove them.",
    historyEmpty: "No chats saved yet.",
    buildLabel: "Web preview",
    footerNotice: "No MINAB account · public model, no key",
    connectionPrivacy: "Connection & privacy",
    settingsTitle: "Model settings",
    appearanceTitle: "Appearance & experience",
    themeLabel: "Color theme",
    fontLabel: "Font",
    motionLabel: "Smooth animations",
    responseModeLabel: "Response style",
    themeBlue: "Ocean blue",
    themeLight: "Light",
    themePurple: "Violet",
    themeEmerald: "Emerald",
    themeRose: "Rose",
    themeSunset: "Sunset",
    themeMono: "Monochrome",
    fontVazir: "Vazirmatn",
    fontSystem: "System",
    fontTahoma: "Tahoma",
    fontSerif: "Serif",
    modeBalanced: "Balanced",
    modeQuick: "Quick & concise",
    modeDetailed: "Detailed",
    modeTutor: "Tutor",
    modeCreative: "Creative",
    apiKeyWarning: "The default works without a key. If Pollinations is unavailable, the request may be sent to OVH AI. Never put an optional key in code or GitHub; it stays in this browser session.",
    endpointLabel: "OpenAI-compatible API URL",
    modelLabel: "Model ID",
    loadModels: "Load model list",
    modelsLoaded: "Model list updated.",
    modelsFailed: "Could not load models; check the URL and provider CORS support.",
    modelsUnavailable: "This provider does not expose a model list; openai-fast is selected.",
    apiKeyLabel: "API key (not required for the public model)",
    showKey: "Show",
    hideKey: "Hide",
    apiCostWarning: "Pollinations and the OVH fallback accept requests without a key, but may be limited or unavailable and quota/availability are not guaranteed. On failure, your message may also be sent to the fallback provider. Do not send sensitive data.",
    systemPromptLabel: "Custom assistant instructions",
    systemPromptPlaceholder: "For example: Use clear, concise English.",
    creativityLabel: "Creativity",
    externalConsent: "I understand that chat text and attached file contents will be sent to an external API to generate a response.",
    clearConnection: "Clear connection",
    saveSettings: "Save settings",
    sentByYou: "You",
    assistantName: "MINAB AI",
    copy: "Copy",
    speak: "Read aloud",
    retry: "Retry",
    delete: "Delete",
    rename: "Rename",
    exportMarkdown: "Export Markdown",
    openChat: "Open",
    renamePrompt: "Enter a chat name:",
    confirmDelete: "Delete this chat?",
    confirmClearHistory: "Permanently delete all chats from this browser?",
    confirmSendToApi: "Your chat text and attached file contents will be sent to {provider}.{fallbackNote} Free access and continued availability are not guaranteed. Continue?",
    missingFields: "API URL and model ID are required; this public model does not need a key.",
    consentRequired: "Sending to the external service requires your approval.",
    invalidEndpoint: "The API URL must use HTTPS.",
    connectionSaved: "Settings saved; an optional key stays in this session only.",
    connectionCleared: "The session key was cleared.",
    chatCreated: "New chat created.",
    chatDeleted: "Chat deleted.",
    historyCleared: "All chats deleted.",
    copied: "Copied.",
    copyFailed: "Could not copy in this browser.",
    fileUnsupported: "Only TXT, MD, CSV, JSON, and LOG files are supported.",
    fileTooLarge: "Text files are limited to 250 KB.",
    fileAdded: "File attached; its text will be sent to the API when you submit.",
    fileReadFailed: "Could not read the file.",
    noMessage: "Write a message first.",
    apiFailed: "API request failed.",
    apiError: "The service returned an error",
    networkError: "Could not connect. Check internet, API URL, and provider CORS settings.",
    responseUnavailable: "The model returned no text.",
    providerError401: "The provider denied access. It may require a key or have restricted public access.",
    providerError402: "Free quota is unavailable or the service rejected the request.",
    providerError404: "The model ID or API URL was not found.",
    providerError429: "The service is busy; try again shortly.",
    providerError5xx: "The AI service is temporarily unavailable.",
    requestTimedOut: "The response timed out. Check your connection or try again later.",
    stopped: "Response generation stopped.",
    speechUnsupported: "Speech input is not supported in this browser.",
    speechPrivacy: "Browser speech recognition may send audio to the browser provider for processing. Continue only if you agree.",
    speechStarted: "Listening…",
    speechError: "Speech input failed.",
    speechUnavailable: "Text-to-speech is not supported in this browser.",
    noChats: "No chats found.",
    jsonValid: "Valid JSON.",
    jsonInvalid: "Invalid JSON",
    noJson: "Enter JSON first.",
    csvStats: "{rows} data rows · {columns} columns",
    csvInvalid: "The table is empty or invalid.",
    exportFailed: "Could not create the export file.",
    importIntoChat: "File text attached",
    settingsNeeded: "Configure an API connection",
    noHistoryToExport: "There are no chats to export.",
    clearAllHistory: "Delete all history",
    localToolsEmpty: "These tools run entirely in your browser.",
    newChatPrompt: "New question",
    locale: "en-US",
  },
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
let language = localStorage.getItem("minab.web.language") || "fa";
let chats = loadChats();
let activeChatId = localStorage.getItem(STORAGE_KEYS.activeChat) || null;
let currentView = "chat";
let pendingFileText = "";
let pendingFileName = "";
let abortController = null;
let requestTimeoutId = null;
let requestTimedOut = false;
let toastTimer;

const defaultPreferences = {
  endpoint: "https://text.pollinations.ai/openai",
  model: "openai-fast",
  systemPrompt: "",
  temperature: 0.7,
};
let preferences = loadPreferences();
const defaultAppearance = { theme: "blue", font: "vazir", animations: true, responseMode: "balanced" };
let appearance = loadAppearance();

function text(key) {
  return translations[language][key] || translations.en[key] || key;
}

function loadChats() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.chats) || "[]");
    return Array.isArray(stored)
      ? stored.filter((chat) => chat && typeof chat.id === "string" && Array.isArray(chat.messages))
      : [];
  } catch {
    return [];
  }
}

function loadPreferences() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.preferences) || "{}");
    const loaded = { ...defaultPreferences, ...stored };
    if (new URL(loaded.endpoint).hostname === "api.llm7.io") {
      loaded.endpoint = defaultPreferences.endpoint;
      loaded.model = defaultPreferences.model;
      sessionStorage.removeItem(STORAGE_KEYS.apiKey);
      sessionStorage.removeItem(STORAGE_KEYS.consent);
    }
    return loaded;
  } catch {
    return { ...defaultPreferences };
  }
}

function loadAppearance() {
  try {
    return { ...defaultAppearance, ...JSON.parse(localStorage.getItem("minab.web.appearance") || "{}") };
  } catch {
    return { ...defaultAppearance };
  }
}

function persistChats() {
  localStorage.setItem(STORAGE_KEYS.chats, JSON.stringify(chats));
  renderConversationList();
}

function activeChat() {
  return chats.find((chat) => chat.id === activeChatId) || null;
}

function persistActiveChat() {
  if (activeChatId) localStorage.setItem(STORAGE_KEYS.activeChat, activeChatId);
  else localStorage.removeItem(STORAGE_KEYS.activeChat);
}

function newId() {
  return globalThis.crypto?.randomUUID?.() || `chat-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function newChat(shouldNotify = true) {
  const now = new Date().toISOString();
  const chat = { id: newId(), title: text("newChatPrompt"), createdAt: now, updatedAt: now, messages: [] };
  chats.unshift(chat);
  activeChatId = chat.id;
  persistActiveChat();
  persistChats();
  showView("chat");
  renderChat();
  $("#message-input").focus();
  if (shouldNotify) showToast(text("chatCreated"));
}

function saveChat(chat) {
  chat.updatedAt = new Date().toISOString();
  chats = [chat, ...chats.filter((item) => item.id !== chat.id)];
  persistChats();
}

function showView(view) {
  currentView = view;
  $("#chat-view").hidden = view !== "chat";
  $("#tools-view").hidden = view !== "tools";
  $("#history-view").hidden = view !== "history";
  $$("[data-view]").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  const titleKey = { chat: "navAssistant", tools: "navTools", history: "navHistory" }[view] || "navAssistant";
  $("#current-section").textContent = text(titleKey);
  $("#sidebar").classList.remove("open");
  if (view === "history") renderHistoryPage();
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (key === "welcomeTitle") element.innerHTML = text(key);
    else element.textContent = text(key);
  });
  $$("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = text(element.dataset.i18nPlaceholder);
  });
  $$(".prompt-card").forEach((card) => {
    card.dataset.activePrompt = language === "fa" ? card.dataset.promptFa : card.dataset.promptEn;
  });
  $("#language-toggle").textContent = language === "fa" ? "EN" : "فا";
  $("#language-toggle").setAttribute("aria-label", language === "fa" ? "Switch to English" : "تغییر زبان به فارسی");
  $("#current-section").textContent = text(({ chat: "navAssistant", tools: "navTools", history: "navHistory" })[currentView]);
  document.title = language === "fa" ? "MINAB BOT — فضای کار هوش مصنوعی" : "MINAB BOT — AI Workspace";
  renderConversationList();
  renderChat();
  if (currentView === "history") renderHistoryPage();
}

function updateConnectionBadge() {
  const configured = Boolean(
    (currentApiKey() || supportsAnonymousAccess()) &&
    preferences.model &&
    sessionStorage.getItem(STORAGE_KEYS.consent) === preferences.endpoint,
  );
  const badge = $("#connection-badge");
  badge.classList.toggle("connected", configured);
  badge.querySelector("span:last-child").textContent = configured ? text("connected") : text("needsSetup");
  $("#welcome-settings").hidden = false;
}

function showToast(message, kind = "") {
  const toast = document.createElement("div");
  toast.className = `toast ${kind}`.trim();
  toast.textContent = message;
  $("#toast-region").append(toast);
  window.setTimeout(() => toast.remove(), 3300);
}

function localeDate(isoDate) {
  const date = new Date(isoDate);
  return new Intl.DateTimeFormat(text("locale"), { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(date);
}

function renderConversationList() {
  const list = $("#conversation-list");
  const query = $("#chat-search").value.trim().toLocaleLowerCase();
  const filtered = chats.filter((chat) => {
    const searchable = `${chat.title} ${chat.messages.map((message) => message.content).join(" ")}`.toLocaleLowerCase();
    return searchable.includes(query);
  });
  list.replaceChildren();
  if (!filtered.length && chats.length) {
    const empty = document.createElement("p");
    empty.className = "no-search-results";
    empty.textContent = text("noChats");
    list.append(empty);
    return;
  }
  for (const chat of filtered.slice(0, 100)) {
    const item = document.createElement("div");
    item.className = `conversation-item${chat.id === activeChatId ? " selected" : ""}`;
    const open = document.createElement("button");
    open.className = "conversation-open";
    open.type = "button";
    open.title = chat.title;
    const symbol = document.createElement("span");
    symbol.textContent = "◷";
    const title = document.createElement("span");
    title.textContent = chat.title || text("newChatPrompt");
    open.append(symbol, title);
    open.addEventListener("click", () => selectChat(chat.id));

    const actions = document.createElement("span");
    actions.className = "conversation-menu";
    const rename = document.createElement("button");
    rename.type = "button";
    rename.title = text("rename");
    rename.setAttribute("aria-label", text("rename"));
    rename.textContent = "✎";
    rename.addEventListener("click", () => renameChat(chat.id));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.title = text("delete");
    remove.setAttribute("aria-label", text("delete"));
    remove.textContent = "×";
    remove.addEventListener("click", () => deleteChat(chat.id));
    actions.append(rename, remove);
    item.append(open, actions);
    list.append(item);
  }
}

function selectChat(id) {
  activeChatId = id;
  persistActiveChat();
  showView("chat");
  renderConversationList();
  renderChat();
}

function renameChat(id) {
  const chat = chats.find((item) => item.id === id);
  if (!chat) return;
  const title = window.prompt(text("renamePrompt"), chat.title);
  if (title?.trim()) {
    chat.title = title.trim().slice(0, 80);
    saveChat(chat);
    renderChat();
    if (currentView === "history") renderHistoryPage();
  }
}

function deleteChat(id) {
  if (!window.confirm(text("confirmDelete"))) return;
  chats = chats.filter((chat) => chat.id !== id);
  if (activeChatId === id) activeChatId = chats[0]?.id || null;
  persistActiveChat();
  persistChats();
  renderChat();
  if (currentView === "history") renderHistoryPage();
  showToast(text("chatDeleted"));
}

function renderChat() {
  const chat = activeChat();
  const welcome = $("#welcome-state");
  const list = $("#message-list");
  list.replaceChildren();
  const hasMessages = Boolean(chat?.messages.length);
  welcome.hidden = hasMessages;
  if (!hasMessages) return;
  for (const [index, message] of chat.messages.entries()) {
    list.append(renderMessage(chat, message, index));
  }
  const scrollArea = $("#chat-scroll-area");
  scrollArea.scrollTop = scrollArea.scrollHeight;
}

function renderMessage(chat, message, index) {
  const item = document.createElement("article");
  item.className = `message-item ${message.role === "user" ? "user" : "assistant"}${message.pending ? " pending" : ""}`;
  const avatar = document.createElement("div");
  avatar.className = "message-avatar";
  avatar.textContent = message.role === "user" ? "م" : "✳";
  const content = document.createElement("div");
  content.className = "message-content";
  const meta = document.createElement("div");
  meta.className = "message-meta";
  const name = document.createElement("strong");
  name.textContent = message.role === "user" ? text("sentByYou") : text("assistantName");
  const time = document.createElement("time");
  time.dateTime = message.createdAt || "";
  time.textContent = message.createdAt ? localeDate(message.createdAt) : "";
  meta.append(name, time);
  const body = document.createElement("div");
  body.className = "message-text";
  body.textContent = message.content;
  content.append(meta, body);

  if (message.role === "assistant" && !message.pending && message.content) {
    const actions = document.createElement("div");
    actions.className = "message-actions";
    const copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = `▢ ${text("copy")}`;
    copy.addEventListener("click", () => copyText(message.content));
    const speak = document.createElement("button");
    speak.type = "button";
    speak.textContent = `◖ ${text("speak")}`;
    speak.addEventListener("click", () => speakText(message.content));
    actions.append(copy, speak);
    if (index === chat.messages.length - 1) {
      const retry = document.createElement("button");
      retry.type = "button";
      retry.textContent = `↻ ${text("retry")}`;
      retry.addEventListener("click", retryLastMessage);
      actions.append(retry);
    }
    content.append(actions);
  }
  item.append(avatar, content);
  return item;
}

function renderHistoryPage() {
  const list = $("#history-page-list");
  const empty = $("#history-empty");
  list.replaceChildren();
  empty.hidden = chats.length > 0;
  for (const chat of chats) {
    const card = document.createElement("article");
    card.className = "history-page-card";
    const icon = document.createElement("div");
    icon.className = "message-avatar";
    icon.textContent = "◷";
    const info = document.createElement("div");
    info.className = "history-info";
    const title = document.createElement("h2");
    title.textContent = chat.title;
    const detail = document.createElement("p");
    detail.textContent = `${localeDate(chat.updatedAt)} · ${chat.messages.length} ${language === "fa" ? "پیام" : "messages"}`;
    info.append(title, detail);
    const open = document.createElement("button");
    open.className = "small-button secondary";
    open.type = "button";
    open.textContent = text("openChat");
    open.addEventListener("click", () => selectChat(chat.id));
    const exportButton = document.createElement("button");
    exportButton.className = "small-button secondary";
    exportButton.type = "button";
    exportButton.textContent = "↓";
    exportButton.title = text("exportMarkdown");
    exportButton.setAttribute("aria-label", text("exportMarkdown"));
    exportButton.addEventListener("click", () => exportChat(chat, "markdown"));
    const remove = document.createElement("button");
    remove.className = "small-button secondary";
    remove.type = "button";
    remove.textContent = "×";
    remove.title = text("delete");
    remove.setAttribute("aria-label", text("delete"));
    remove.addEventListener("click", () => deleteChat(chat.id));
    card.append(icon, info, open, exportButton, remove);
    list.append(card);
  }
}

function makeChatTitle(content) {
  return content.replace(/\s+/g, " ").trim().slice(0, 52) || text("newChatPrompt");
}

function updateCharCount() {
  $("#char-count").textContent = `${$("#message-input").value.length} / 16000`;
}

function currentApiKey() {
  return sessionStorage.getItem(STORAGE_KEYS.apiKey) || "";
}

function supportsAnonymousAccess(endpoint = preferences.endpoint) {
  try {
    return ["text.pollinations.ai", "oai.endpoints.kepler.ai.cloud.ovh.net"].includes(new URL(endpoint).hostname);
  } catch {
    return false;
  }
}

function validateConfiguration(showMessage = true) {
  const endpoint = preferences.endpoint.trim();
  let url;
  try {
    url = new URL(endpoint);
  } catch {
    if (showMessage) showToast(text("missingFields"), "error");
    return false;
  }
  if (url.protocol !== "https:") {
    if (showMessage) showToast(text("invalidEndpoint"), "error");
    return false;
  }
  if (!preferences.model.trim() || (!currentApiKey() && !supportsAnonymousAccess(endpoint))) {
    if (showMessage) {
      openSettings();
      showToast(text("missingFields"), "error");
    }
    return false;
  }
  if (sessionStorage.getItem(STORAGE_KEYS.consent) !== endpoint) {
    const fallbackNote = endpoint === defaultPreferences.endpoint
      ? (language === "fa" ? " اگر پاسخ ندهد، درخواست به OVH AI هم می‌رود." : " If it fails, the request may also go to OVH AI.")
      : "";
    const confirmation = text("confirmSendToApi").replace("{provider}", url.hostname).replace("{fallbackNote}", fallbackNote);
    if (!showMessage || !window.confirm(confirmation)) return false;
    sessionStorage.setItem(STORAGE_KEYS.consent, endpoint);
    updateConnectionBadge();
  }
  return true;
}

function openSettings() {
  $("#api-endpoint").value = preferences.endpoint;
  $("#api-model").value = preferences.model;
  $("#api-key").value = currentApiKey();
  $("#system-prompt").value = preferences.systemPrompt;
  $("#temperature").value = String(preferences.temperature);
  $("#temperature-value").textContent = Number(preferences.temperature).toFixed(1);
  $("#privacy-consent").checked = sessionStorage.getItem(STORAGE_KEYS.consent) === preferences.endpoint;
  $("#settings-modal").hidden = false;
}

function closeSettings() {
  $("#settings-modal").hidden = true;
}

function saveSettings() {
  const endpoint = $("#api-endpoint").value.trim();
  const model = $("#api-model").value.trim();
  const key = $("#api-key").value.trim();
  let parsedUrl;
  try {
    parsedUrl = new URL(endpoint);
  } catch {
    showToast(text("missingFields"), "error");
    return;
  }
  if (parsedUrl.protocol !== "https:") {
    showToast(text("invalidEndpoint"), "error");
    return;
  }
  preferences = {
    endpoint: parsedUrl.toString(),
    model,
    systemPrompt: $("#system-prompt").value.trim().slice(0, 2000),
    temperature: Number($("#temperature").value),
  };
  localStorage.setItem(STORAGE_KEYS.preferences, JSON.stringify(preferences));
  if (key) sessionStorage.setItem(STORAGE_KEYS.apiKey, key);
  else sessionStorage.removeItem(STORAGE_KEYS.apiKey);
  if ($("#privacy-consent").checked) sessionStorage.setItem(STORAGE_KEYS.consent, preferences.endpoint);
  else sessionStorage.removeItem(STORAGE_KEYS.consent);
  updateConnectionBadge();
  closeSettings();
  showToast(text("connectionSaved"));
}

function clearSettings() {
  sessionStorage.removeItem(STORAGE_KEYS.apiKey);
  sessionStorage.removeItem(STORAGE_KEYS.consent);
  preferences = { ...defaultPreferences };
  localStorage.setItem(STORAGE_KEYS.preferences, JSON.stringify(preferences));
  updateConnectionBadge();
  openSettings();
  showToast(text("connectionCleared"));
}

function applyAppearance() {
  document.body.dataset.theme = appearance.theme;
  document.body.dataset.font = appearance.font;
  document.body.classList.toggle("light-theme", appearance.theme === "light");
  document.body.classList.toggle("reduce-motion", !appearance.animations);
  $("#theme-select").value = appearance.theme;
  $("#font-select").value = appearance.font;
  $("#motion-toggle").checked = appearance.animations;
  $("#response-mode").value = appearance.responseMode;
  localStorage.setItem("minab.web.appearance", JSON.stringify(appearance));
  const themeColors = { blue: "#090c12", purple: "#100c18", emerald: "#08130f", rose: "#160c11", sunset: "#17100b", mono: "#0c0c0c", light: "#f5f7fb" };
  document.querySelector('meta[name="theme-color"]').content = themeColors[appearance.theme] || themeColors.blue;
}

function cycleTheme() {
  const themes = ["blue", "purple", "emerald", "rose", "sunset", "mono", "light"];
  appearance.theme = themes[(themes.indexOf(appearance.theme) + 1) % themes.length];
  applyAppearance();
  showToast(text(`theme${appearance.theme[0].toUpperCase()}${appearance.theme.slice(1)}`));
}

function apiStatusMessage(status) {
  const statusKeys = {
    401: "providerError401",
    402: "providerError402",
    403: "providerError401",
    404: "providerError404",
    429: "providerError429",
  };
  const key = statusKeys[status] || (status >= 500 ? "providerError5xx" : "");
  return key ? text(key) : text("apiError");
}

async function requestCompletion(payload, signal) {
  const providers = [{ endpoint: preferences.endpoint, model: preferences.model }];
  const shouldFallback = !currentApiKey() && preferences.endpoint === defaultPreferences.endpoint;
  if (shouldFallback) {
    providers.push({
      endpoint: "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
      model: "Meta-Llama-3_3-70B-Instruct",
    });
  }
  const headers = { "Content-Type": "application/json" };
  if (currentApiKey()) headers.Authorization = `Bearer ${currentApiKey()}`;
  let lastError;

  for (const [index, provider] of providers.entries()) {
    try {
      const response = await fetch(provider.endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({ ...payload, model: provider.model }),
        signal,
      });
      if (response.ok) return response;
      const errorBody = await response.text();
      let detail = "";
      try {
        const parsed = JSON.parse(errorBody);
        detail = parsed.error?.message || parsed.message || "";
      } catch {
        detail = "";
      }
      lastError = new Error(`${apiStatusMessage(response.status)} (${response.status})${detail ? `: ${detail.slice(0, 160)}` : ""}`);
      if (index === providers.length - 1) throw lastError;
    } catch (error) {
      if (signal.aborted) throw error;
      lastError = error;
      if (index === providers.length - 1) {
        if (error instanceof TypeError) throw new Error(text("networkError"));
        throw error;
      }
    }
  }
  throw lastError || new Error(text("apiFailed"));
}

async function sendMessage(contentOverride = null) {
  const input = $("#message-input");
  const content = (contentOverride ?? input.value).trim();
  if (!content && !pendingFileText) {
    showToast(text("noMessage"), "error");
    input.focus();
    return;
  }
  if (!validateConfiguration()) return;

  let chat = activeChat();
  if (!chat) {
    newChat(false);
    chat = activeChat();
  }
  const userContent = pendingFileText
    ? `${content || text("importIntoChat")}\n\n[${pendingFileName}]\n${pendingFileText}`
    : content;
  const userMessage = { role: "user", content: userContent, createdAt: new Date().toISOString() };
  chat.messages.push(userMessage);
  if (chat.messages.filter((message) => message.role === "user").length === 1) chat.title = makeChatTitle(content || pendingFileName);
  input.value = "";
  input.style.height = "auto";
  updateCharCount();
  clearPendingFile();

  const assistantMessage = { role: "assistant", content: "", createdAt: new Date().toISOString(), pending: true };
  chat.messages.push(assistantMessage);
  saveChat(chat);
  renderChat();
  setGenerating(true);
  abortController = new AbortController();
  requestTimedOut = false;
  requestTimeoutId = window.setTimeout(() => {
    requestTimedOut = true;
    abortController?.abort();
  }, 45000);

  const messages = [];
  const modeInstructions = {
    balanced: "Give a clear, useful answer with a natural level of detail.",
    quick: "Answer briefly and directly. Prefer a few concise sentences.",
    detailed: "Give a thorough, structured answer with practical details and examples when useful.",
    tutor: "Teach step by step in accessible language. Define unfamiliar terms and use a simple example.",
    creative: "Offer imaginative, varied ideas while staying relevant and clear.",
  };
  const systemInstructions = [preferences.systemPrompt, modeInstructions[appearance.responseMode] || modeInstructions.balanced]
    .filter(Boolean)
    .join("\n\n");
  if (systemInstructions) messages.push({ role: "system", content: systemInstructions });
  messages.push(...chat.messages
    .filter((message) => !message.pending)
    .slice(-20)
    .map(({ role, content: messageContent }) => ({ role, content: messageContent })));

  try {
    const response = await requestCompletion({
      messages,
      temperature: preferences.temperature,
      max_tokens: 1200,
      stream: false,
    }, abortController.signal);
    if (!response.ok) {
      throw new Error(`${apiStatusMessage(response.status)} (${response.status})`);
    }
    if (response.headers.get("content-type")?.includes("text/event-stream")) {
      await consumeEventStream(response, assistantMessage, chat);
    } else {
      const result = await response.json();
      const responseContent = result.choices?.[0]?.message?.content || result.output_text || "";
      assistantMessage.content = Array.isArray(responseContent)
        ? responseContent.map((part) => part.text || "").join("")
        : String(responseContent);
    }
    if (!assistantMessage.content) throw new Error(text("responseUnavailable"));
    assistantMessage.pending = false;
  } catch (error) {
    assistantMessage.pending = false;
    if (error.name === "AbortError") {
      if (requestTimedOut) {
        assistantMessage.content = text("requestTimedOut");
        assistantMessage.isError = true;
        showToast(assistantMessage.content, "error");
      } else if (!assistantMessage.content) assistantMessage.content = text("stopped");
    } else {
      assistantMessage.content = error instanceof TypeError ? text("networkError") : error.message || text("apiFailed");
      assistantMessage.isError = true;
      showToast(assistantMessage.content, "error");
    }
  } finally {
    window.clearTimeout(requestTimeoutId);
    requestTimeoutId = null;
    abortController = null;
    setGenerating(false);
    saveChat(chat);
    renderChat();
  }
}

async function consumeEventStream(response, assistantMessage, chat) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let received = false;
  while (true) {
    const { done, value } = await reader.read();
    buffer += decoder.decode(value || new Uint8Array(), { stream: !done });
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() || "";
    for (const line of lines) {
      if (!line.startsWith("data:")) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === "[DONE]") continue;
      let data;
      try {
        data = JSON.parse(payload);
      } catch {
        continue;
      }
      const delta = data.choices?.[0]?.delta?.content;
      if (typeof delta === "string") {
        assistantMessage.content += delta;
        received = true;
        renderChat();
      } else if (data.error?.message) {
        throw new Error(data.error.message);
      }
    }
    if (done) break;
    if (!received && buffer.length > 10000) throw new Error(text("apiFailed"));
  }
  if (buffer.startsWith("data:")) {
    const payload = buffer.slice(5).trim();
    if (payload && payload !== "[DONE]") {
      try {
        const data = JSON.parse(payload);
        assistantMessage.content += data.choices?.[0]?.delta?.content || "";
      } catch {
        // A final incomplete SSE frame is safely ignored.
      }
    }
  }
  if (received) renderChat();
}

function setGenerating(generating) {
  const button = $("#send-button");
  button.classList.toggle("stop-mode", generating);
  button.querySelector("span").textContent = generating ? (language === "fa" ? "توقف" : "Stop") : text("send");
  button.querySelector("b").textContent = generating ? "■" : "↑";
  button.setAttribute("aria-label", generating ? (language === "fa" ? "توقف پاسخ" : "Stop response") : text("send"));
  button.disabled = false;
}

function stopGeneration() {
  if (abortController) abortController.abort();
}

function retryLastMessage() {
  const chat = activeChat();
  if (!chat) return;
  const lastUser = [...chat.messages].reverse().find((message) => message.role === "user");
  if (!lastUser) return;
  let lastAssistantIndex = -1;
  for (let index = chat.messages.length - 1; index >= 0; index -= 1) {
    if (chat.messages[index].role === "assistant") {
      lastAssistantIndex = index;
      break;
    }
  }
  if (lastAssistantIndex >= 0) chat.messages.splice(lastAssistantIndex, 1);
  const lastUserIndex = chat.messages.lastIndexOf(lastUser);
  if (lastUserIndex >= 0) chat.messages.splice(lastUserIndex, 1);
  saveChat(chat);
  sendMessage(lastUser.content);
}

function clearPendingFile() {
  pendingFileName = "";
  pendingFileText = "";
  $("#attachment-preview").hidden = true;
  $("#attachment-preview").replaceChildren();
  $("#file-input").value = "";
}

function addFile(file) {
  if (!file) return;
  const extension = file.name.split(".").pop().toLowerCase();
  if (!["txt", "md", "csv", "json", "log"].includes(extension)) {
    showToast(text("fileUnsupported"), "error");
    return;
  }
  if (file.size > 250 * 1024) {
    showToast(text("fileTooLarge"), "error");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    pendingFileName = file.name;
    pendingFileText = String(reader.result || "");
    const preview = $("#attachment-preview");
    preview.replaceChildren();
    const name = document.createElement("span");
    name.textContent = `▤ ${pendingFileName} · ${pendingFileText.length} ${language === "fa" ? "نویسه" : "characters"}`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", text("delete"));
    remove.addEventListener("click", clearPendingFile);
    preview.append(name, remove);
    preview.hidden = false;
    showToast(text("fileAdded"));
  };
  reader.onerror = () => showToast(text("fileReadFailed"), "error");
  reader.readAsText(file);
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    showToast(text("copied"));
  } catch {
    showToast(text("copyFailed"), "error");
  }
}

function speakText(value) {
  if (!("speechSynthesis" in window)) {
    showToast(text("speechUnavailable"), "error");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(value);
  utterance.lang = language === "fa" ? "fa-IR" : "en-US";
  window.speechSynthesis.speak(utterance);
}

function exportChat(chat, format = "markdown") {
  try {
    let content;
    let type;
    let extension;
    if (format === "json") {
      content = JSON.stringify(chat, null, 2);
      type = "application/json";
      extension = "json";
    } else {
      content = `# ${chat.title}\n\n${chat.messages.map((message) => `## ${message.role === "user" ? text("sentByYou") : text("assistantName")}\n\n${message.content}`).join("\n\n---\n\n")}\n`;
      type = "text/markdown";
      extension = "md";
    }
    downloadFile(`${safeFileName(chat.title)}.${extension}`, content, type);
  } catch {
    showToast(text("exportFailed"), "error");
  }
}

function exportAllChats() {
  if (!chats.length) {
    showToast(text("noHistoryToExport"), "error");
    return;
  }
  downloadFile("minab-bot-history.json", JSON.stringify(chats, null, 2), "application/json");
}

function downloadFile(filename, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type: `${type};charset=utf-8` }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function safeFileName(value) {
  return value.replace(/[\\/:*?"<>|]+/g, "-").trim().slice(0, 60) || "minab-chat";
}

function clearAllChats() {
  if (!window.confirm(text("confirmClearHistory"))) return;
  chats = [];
  activeChatId = null;
  persistActiveChat();
  persistChats();
  renderChat();
  renderHistoryPage();
  showToast(text("historyCleared"));
}

function countText(value) {
  const words = value.trim().match(/[\p{L}\p{N}]+/gu) || [];
  $("#word-count").textContent = new Intl.NumberFormat(text("locale")).format(words.length);
  $("#letter-count").textContent = new Intl.NumberFormat(text("locale")).format(value.length);
  $("#line-count").textContent = new Intl.NumberFormat(text("locale")).format(value ? value.split(/\r?\n/).length : 0);
}

function formatJson(minify = false) {
  const input = $("#json-input").value.trim();
  const output = $("#json-output");
  if (!input) {
    output.textContent = text("noJson");
    return;
  }
  try {
    const parsed = JSON.parse(input);
    output.textContent = JSON.stringify(parsed, null, minify ? 0 : 2);
    showToast(text("jsonValid"));
  } catch (error) {
    output.textContent = `${text("jsonInvalid")}: ${error.message}`;
    showToast(text("jsonInvalid"), "error");
  }
}

function parseCsv(source) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < source.length; index += 1) {
    const char = source[index];
    if (char === '"' && quoted && source[index + 1] === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      row.push(cell);
      if (row.some((entry) => entry.trim())) rows.push(row);
      row = [];
      cell = "";
      if (char === "\r" && source[index + 1] === "\n") index += 1;
    } else {
      cell += char;
    }
  }
  if (cell || row.length) {
    row.push(cell);
    if (row.some((entry) => entry.trim())) rows.push(row);
  }
  return rows;
}

function analyzeCsv() {
  const rows = parseCsv($("#csv-input").value.trim());
  if (!rows.length) {
    $("#csv-result").textContent = text("csvInvalid");
    return;
  }
  const dataRows = Math.max(0, rows.length - 1);
  const columns = Math.max(...rows.map((row) => row.length));
  $("#csv-result").textContent = text("csvStats").replace("{rows}", new Intl.NumberFormat(text("locale")).format(dataRows)).replace("{columns}", new Intl.NumberFormat(text("locale")).format(columns));
}

function cleanText() {
  const result = $("#text-clean-input").value
    .split(/\r?\n/)
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
  $("#text-clean-input").value = result;
}

function setupSpeechRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showToast(text("speechUnsupported"), "error");
    return;
  }
  if (!window.confirm(text("speechPrivacy"))) return;
  const recognition = new SpeechRecognition();
  recognition.lang = language === "fa" ? "fa-IR" : "en-US";
  recognition.interimResults = true;
  recognition.continuous = false;
  const button = $("#voice-button");
  button.classList.add("recording");
  showToast(text("speechStarted"));
  recognition.onresult = (event) => {
    const transcript = Array.from(event.results).map((result) => result[0].transcript).join("");
    $("#message-input").value = transcript;
    updateCharCount();
  };
  recognition.onerror = () => showToast(text("speechError"), "error");
  recognition.onend = () => button.classList.remove("recording");
  recognition.start();
}

function initializeSettings() {
  $("#api-endpoint").value = preferences.endpoint;
  $("#api-model").value = preferences.model;
  $("#system-prompt").value = preferences.systemPrompt;
  $("#temperature").value = String(preferences.temperature);
  $("#temperature-value").textContent = Number(preferences.temperature).toFixed(1);
  $("#privacy-consent").checked = sessionStorage.getItem(STORAGE_KEYS.consent) === preferences.endpoint;
}

async function loadModels() {
  const key = $("#api-key").value.trim();
  const endpoint = $("#api-endpoint").value.trim();
  if (!endpoint || (!key && !supportsAnonymousAccess(endpoint))) {
    showToast(text("missingFields"), "error");
    return;
  }
  let modelsUrl;
  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:") throw new Error("https required");
    if (url.hostname === "text.pollinations.ai") {
      showToast(text("modelsUnavailable"));
      return;
    }
    url.pathname = url.pathname.replace(/\/chat\/completions\/?$/, "/models");
    if (!url.pathname.endsWith("/models")) url.pathname = `${url.pathname.replace(/\/$/, "")}/models`;
    url.search = "";
    modelsUrl = url.toString();
  } catch {
    showToast(text("invalidEndpoint"), "error");
    return;
  }
  const button = $("#load-models");
  button.disabled = true;
  try {
    const headers = {};
    if (key) headers.Authorization = `Bearer ${key}`;
    const response = await fetch(modelsUrl, { headers });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const result = await response.json();
    const models = Array.isArray(result) ? result : result.data || result.models;
    if (!Array.isArray(models) || !models.length) throw new Error("No models");
    const datalist = $("#available-models");
    datalist.replaceChildren();
    for (const model of models) {
      const option = document.createElement("option");
      option.value = typeof model === "string" ? model : model.id || model.name || "";
      if (option.value) datalist.append(option);
    }
    if (!$("#api-model").value && datalist.firstElementChild) {
      $("#api-model").value = datalist.firstElementChild.value;
    }
    showToast(text("modelsLoaded"));
  } catch {
    showToast(text("modelsFailed"), "error");
  } finally {
    button.disabled = false;
  }
}

function bindEvents() {
  $("#new-chat").addEventListener("click", () => newChat());
  $("#history-new-chat").addEventListener("click", () => newChat());
  $$("[data-view]").forEach((button) => button.addEventListener("click", () => showView(button.dataset.view)));
  $("#chat-search").addEventListener("input", renderConversationList);
  $("#export-all").addEventListener("click", exportAllChats);
  $("#clear-history")?.addEventListener("click", clearAllChats);
  $("#open-settings").addEventListener("click", openSettings);
  $("#open-settings-top").addEventListener("click", openSettings);
  $("#welcome-settings").addEventListener("click", openSettings);
  $("#close-settings").addEventListener("click", closeSettings);
  $("#settings-modal").addEventListener("click", (event) => {
    if (event.target === $("#settings-modal")) closeSettings();
  });
  $("#save-settings").addEventListener("click", saveSettings);
  $("#clear-settings").addEventListener("click", clearSettings);
  $("#load-models").addEventListener("click", loadModels);
  $("#theme-select").addEventListener("change", (event) => {
    appearance.theme = event.target.value;
    applyAppearance();
  });
  $("#font-select").addEventListener("change", (event) => {
    appearance.font = event.target.value;
    applyAppearance();
  });
  $("#motion-toggle").addEventListener("change", (event) => {
    appearance.animations = event.target.checked;
    applyAppearance();
  });
  $("#response-mode").addEventListener("change", (event) => {
    appearance.responseMode = event.target.value;
    localStorage.setItem("minab.web.appearance", JSON.stringify(appearance));
  });
  $("#api-endpoint").addEventListener("input", () => {
    if ($("#api-endpoint").value.trim() !== preferences.endpoint) $("#privacy-consent").checked = false;
  });
  $("#temperature").addEventListener("input", (event) => {
    $("#temperature-value").textContent = Number(event.target.value).toFixed(1);
  });
  $("#toggle-key").addEventListener("click", () => {
    const input = $("#api-key");
    const visible = input.type === "password";
    input.type = visible ? "text" : "password";
    $("#toggle-key").textContent = text(visible ? "hideKey" : "showKey");
  });
  $("#language-toggle").addEventListener("click", () => {
    language = language === "fa" ? "en" : "fa";
    localStorage.setItem("minab.web.language", language);
    applyLanguage();
  });
  $("#theme-toggle").addEventListener("click", () => {
    cycleTheme();
  });
  $("#mobile-menu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  $("#message-input").addEventListener("input", (event) => {
    event.target.style.height = "auto";
    event.target.style.height = `${Math.min(event.target.scrollHeight, 180)}px`;
    updateCharCount();
  });
  $("#message-input").addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      sendMessage();
    }
  });
  $("#send-button").addEventListener("click", () => abortController ? stopGeneration() : sendMessage());
  $("#attach-button").addEventListener("click", () => $("#file-input").click());
  $("#file-input").addEventListener("change", (event) => addFile(event.target.files[0]));
  $("#voice-button").addEventListener("click", setupSpeechRecognition);
  $$(".prompt-card").forEach((card) => card.addEventListener("click", () => {
    $("#message-input").value = `${card.dataset.activePrompt || card.dataset.promptFa} `;
    $("#message-input").focus();
    updateCharCount();
  }));
  $("#format-json").addEventListener("click", () => formatJson(false));
  $("#minify-json").addEventListener("click", () => formatJson(true));
  $("#copy-json").addEventListener("click", () => copyText($("#json-output").textContent));
  $("#text-count-input").addEventListener("input", (event) => countText(event.target.value));
  $("#analyze-csv").addEventListener("click", analyzeCsv);
  $("#clean-text").addEventListener("click", cleanText);
  $("#copy-clean").addEventListener("click", () => copyText($("#text-clean-input").value));
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      newChat();
    } else if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      $("#chat-search").focus();
    } else if (event.key === "Escape") {
      closeSettings();
      $("#sidebar").classList.remove("open");
    }
  });
}

function start() {
  applyAppearance();
  if (!chats.some((chat) => chat.id === activeChatId)) activeChatId = chats[0]?.id || null;
  if (!activeChatId && chats.length) activeChatId = chats[0].id;
  if (activeChatId) persistActiveChat();
  bindEvents();
  initializeSettings();
  applyLanguage();
  updateConnectionBadge();
  showView("chat");
}

start();
