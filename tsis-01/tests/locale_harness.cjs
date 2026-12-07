const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const window = {
  location: { href: "https://portfolio.example/?lang=en#learning", pathname: "/", search: "?lang=en", hash: "#learning" },
  history: {
    replaceState(_state, _title, relative) {
      const next = new URL(relative, window.location.href);
      window.location.href = next.href;
      window.location.pathname = next.pathname;
      window.location.search = next.search;
      window.location.hash = next.hash;
    }
  }
};
const textNodes = ["heroLead", "learningTitle"].map((key) => ({ dataset: { copy: key }, textContent: "" }));
const ariaNodes = ["navigationLabel", "languageLabel", "ideaLabel", "contactAria"].map((key) => ({
  dataset: { aria: key }, attributes: {}, setAttribute(name, value) { this.attributes[name] = value; }
}));
const buttons = ["kk", "ru", "en"].map((language) => ({
  dataset: { language },
  attributes: {},
  listeners: {},
  setAttribute(key, value) { this.attributes[key] = value; },
  addEventListener(event, listener) { this.listeners[event] = listener; }
}));
const description = { attributes: { content: "" }, setAttribute(key, value) { this.attributes[key] = value; } };
const document = {
  documentElement: { lang: "en" },
  title: "",
  querySelectorAll(selector) {
    if (selector === "[data-language]") return buttons;
    if (selector === "[data-copy]") return textNodes;
    return [];
  },
  querySelector(selector) {
    return selector === 'meta[name="description"]' ? description : null;
  }
};
const context = { window, document, URL, URLSearchParams, Object, String, Array };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, "site/assets/data/translations.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "site/assets/js/site.js"), "utf8"), context);
buttons[0].listeners.click();
const afterKazakh = {
  lang: document.documentElement.lang,
  hash: window.location.hash,
  active: buttons.find((button) => button.attributes["aria-pressed"] === "true").dataset.language,
  title: document.title,
  description: description.attributes.content,
  text: textNodes[0].textContent
};
window.applyLanguage("xx");
const afterUnsupported = { lang: document.documentElement.lang, title: document.title };
process.stdout.write(JSON.stringify({ afterKazakh, afterUnsupported }));
