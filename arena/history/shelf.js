// Stands at the head of every page of an old version (worker.js puts it there), before all other code.
// Everything that the page keeps in the browser gets "history:<version>:" before its name, so no version sees the real save or the save of another version.
(() => {
  const OWN = `history:${document.currentScript.dataset.version}:`;
  // The page around sets a new turn each time it opens this version. A closed page can still write its save some moments later, over the chapter
  // that opened after it. So a page writes only while its own turn lasts.
  const TURN = `history:page:turn:${document.currentScript.dataset.version}`;
  const turn = () => real.localStorage?.getItem(TURN);
  const real = {};
  let mine;
  const open = () => turn() === mine;
  for (const name of ['localStorage', 'sessionStorage']) {
    try {
      real[name] = window[name];
    } catch {
      real[name] = null; // a private window: nothing is kept
    }
    const store = real[name];
    const names = () => (store ? Object.keys(store).filter((key) => key.startsWith(OWN)).map((key) => key.slice(OWN.length)) : []);
    const tools = {
      getItem: (key) => store?.getItem(OWN + key) ?? null,
      setItem: (key, text) => void (open() && store?.setItem(OWN + key, text)),
      removeItem: (key) => void (open() && store?.removeItem(OWN + key)),
      clear: () => names().forEach((key) => tools.removeItem(key)),
      key: (n) => names()[n] ?? null,
    };
    // Old code also reads the names with Object.keys(localStorage), so it must look like the real one.
    const shelf = new Proxy({}, {
      get: (_, key) => (key === 'length' ? names().length : tools[key] || (typeof key === 'string' ? tools.getItem(key) ?? undefined : undefined)),
      set: (_, key, text) => (tools.setItem(key, text), true),
      deleteProperty: (_, key) => (tools.removeItem(key), true),
      has: (_, key) => key in tools || names().includes(key),
      ownKeys: () => names(),
      getOwnPropertyDescriptor: (_, key) => (names().includes(key) ? { value: tools.getItem(key), writable: true, enumerable: true, configurable: true } : undefined),
    });
    Object.defineProperty(window, name, { configurable: true, get: () => shelf });
  }
  mine = turn();
})();
