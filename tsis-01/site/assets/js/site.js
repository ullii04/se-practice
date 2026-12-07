(() => {
  "use strict";

  const fallback = "en";
  const copy = window.SITE_COPY;
  const languageButtons = Array.from(document.querySelectorAll("[data-language]"));
  const ariaCopyElements = Array.from(document.querySelectorAll("[data-aria]"));

  function applyLanguage(locale) {
    const supportedLocale = Object.prototype.hasOwnProperty.call(copy, locale) ? locale : fallback;
    const dictionary = copy[supportedLocale] || copy[fallback];
    if (!dictionary) return;

    const currentHash = window.location.hash;
    document.documentElement.lang = supportedLocale;
    document.title = dictionary.pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", dictionary.pageDescription);

    document.querySelectorAll("[data-copy]").forEach((element) => {
      const key = element.dataset.copy;
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        element.textContent = dictionary[key];
      }
    });

    ariaCopyElements.forEach((element) => {
      const key = element.dataset.aria;
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
        element.setAttribute("aria-label", dictionary[key]);
      }
    });

    languageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === supportedLocale));
    });

    const url = new URL(window.location.href);
    url.searchParams.set("lang", supportedLocale);
    if (currentHash) url.hash = currentHash;
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    if (window.TripLens && typeof window.TripLens.refresh === "function") {
      window.TripLens.refresh();
    }
  }

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.language));
  });

  const requestedLocale = new URLSearchParams(window.location.search).get("lang") || fallback;
  applyLanguage(requestedLocale);
  window.applyLanguage = applyLanguage;
})();
