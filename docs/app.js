const languageToggle = document.querySelector("#language-toggle");
const translatableNodes = document.querySelectorAll("[data-fa][data-en]");

function setLanguage(language) {
  const isPersian = language === "fa";
  document.documentElement.lang = language;
  document.documentElement.dir = isPersian ? "rtl" : "ltr";

  for (const node of translatableNodes) {
    node.innerHTML = node.dataset[language];
  }

  languageToggle.setAttribute("aria-label", isPersian ? "Switch to English" : "تغییر زبان به فارسی");
  languageToggle.setAttribute("aria-pressed", String(!isPersian));
  document.title = isPersian
    ? "MINAB BOT — هوش مصنوعی پیشرفته و آفلاین"
    : "MINAB BOT — Advanced Offline Artificial Intelligence";
}

languageToggle.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "fa" ? "en" : "fa");
});
