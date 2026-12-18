/* Demonstração: responde às chamadas /api/* com dados embutidos, sem servidor. */
(() => {
  const D = window.__DEMO__;
  // localStorage pode não existir num painel isolado: usa memória
  try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); }
  catch (_) {
    const m = new Map();
    Object.defineProperty(window, "localStorage", { value: {
      getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)),
      removeItem: (k) => m.delete(k) } });
  }
  try { navigator.sendBeacon = () => true; } catch (_) {}
  const resposta = (status, corpo) => Promise.resolve(new Response(JSON.stringify(corpo),
    { status, headers: { "Content-Type": "application/json" } }));
  const fetchOriginal = window.fetch.bind(window);
  window.fetch = (url, opts) => {
    const u = new URL(String(url), "http://demo.local/");
    if (!u.pathname.startsWith("/api/")) return fetchOriginal(url, opts);
    switch (u.pathname) {
      case "/api/ping": case "/api/fechar": return resposta(200, "fii-grafico");
      case "/api/status": return resposta(200, { b3Feitos: 1, b3Total: 1, b3Pronto: true });
      case "/api/fiis": return resposta(200, D.fiis);
      case "/api/serie": {
        const tk = (u.searchParams.get("ticker") || "").toUpperCase();
        const s = D.series[tk + "|" + u.searchParams.get("intervalo")];
        if (!s) return resposta(404, { erro: `Esta é uma demonstração com dados de ${D.tickers.join(", ")}. ` +
          `No programa (FIIGrafico.exe) qualquer FII funciona.` });
        const barras = s.barras.map((b) => ({ t: b[0], tf: b[1], o: b[2], h: b[3], l: b[4], c: b[5], v: b[6] }));
        return new Promise((ok) => setTimeout(() => ok(resposta(200, { ...s, barras })), 150)).then((r) => r);
      }
    }
    return resposta(404, { erro: "não encontrado" });
  };
  if (!localStorage.getItem("fii-ultimo")) localStorage.setItem("fii-ultimo", "MXRF11");
  if (!localStorage.getItem("fii-recentes")) localStorage.setItem("fii-recentes", JSON.stringify(D.tickers));
  document.addEventListener("DOMContentLoaded", () => {
    const f = document.querySelector(".rodape .fontes");
    // a página de demonstração não pode baixar arquivos: o CSV fica só no programa
    const csv = document.getElementById("csv");
    if (csv) csv.hidden = true;
    if (f) f.insertAdjacentHTML("afterbegin", "<b>Demonstração</b> com dados de 18/12/2026 de " + D.tickers.join(", ") + " · ");
  });
})();
