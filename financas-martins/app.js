/* Finanças — panorama financeiro sem login, dados salvos só no celular. */
(() => {
  'use strict';

  /* =================== constantes =================== */
  const STORE_KEY = 'financas-martins-v1';

  const IC = {
    food: '<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 21V3c-2 1-3 4-3 7v3h3"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11L21 7H6"/>',
    car: '<path d="M3 13l2-6a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 6v4H3zM5 17v2M19 17v2M3 13h18"/>',
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
    repeat: '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
    health: '<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z"/><path d="M12 9v5M9.5 11.5h5"/>',
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    ticket: '<path d="M3 9a2 2 0 0 0 0 6v3a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a2 2 0 0 0 0-6V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1z"/><path d="M14 6v2M14 11v2M14 16v2"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M8 7h7"/>',
    percent: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    swap: '<path d="M7 7h13l-4-4M17 17H4l4 4"/>',
    dots: '<circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/>',
    wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16" cy="14.5" r="1.2"/>',
    gift: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20M6 15h4"/>',
    bank: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 18v-6M9 15l3 3 3-3"/>',
    ok: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    face: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M9 9.5v1M15 9.5v1M12 9.5v3.5h-1M9.5 15.5c1.4 1.2 3.6 1.2 5 0"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    camera: '<path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20.5c1.4-3.6 4.4-5.5 8-5.5s6.6 1.9 8 5.5"/>',
    power: '<path d="M12 3v8"/><path d="M6.3 7.3a8 8 0 1 0 11.4 0"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    pix: '<path d="M12 3l9 9-9 9-9-9z"/><path d="M8.5 12h7"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    note: '<path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4M8 12h8M8 16h5"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  };
  const IS_IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const IS_STANDALONE = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (IS_IOS) document.documentElement.classList.add('ios');
  const svg = k => `<svg viewBox="0 0 24 24">${IC[k] || IC.dots}</svg>`;
  document.querySelectorAll('[data-ic]').forEach(el => { el.insertAdjacentHTML('afterbegin', svg(el.dataset.ic)); });

  // neutral: não é gasto nem renda (fica fora das estatísticas de gasto)
  const CATS = [
    { id: 'alimentacao', name: 'Alimentação', ic: 'food', color: '#ff8a4c', kw: ['ifood', 'restaurante', 'lanchonete', 'padaria', 'burger', 'pizza', 'mcdonald', 'mc donald', 'bk ', 'subway', 'rappi', 'cafe', 'café', 'bar ', 'sushi', 'acai', 'açaí', 'starbucks', 'outback', 'habib', 'giraffas', 'lanche', 'almoço', 'almoco', 'jantar', 'zé delivery', 'ze delivery', 'cafeteria', 'sorvete', 'churrasc', 'boteco', 'refeic', 'refeiç', 'self service', 'marmita', 'quilo'] },
    { id: 'mercado', name: 'Mercado', ic: 'cart', color: '#ffd166', kw: ['mercado', 'supermerc', 'carrefour', 'pao de acucar', 'pão de açúcar', 'assai', 'assaí', 'atacad', 'hortifruti', 'sacolao', 'sacolão', 'big bompreco', 'zaffari', 'savegnago', 'sams club', 'makro', 'oba ', 'st marche', 'feira', 'açougue', 'acougue', 'minuto pa', 'hirota', 'mercearia', 'emporio', 'empório'] },
    { id: 'transporte', name: 'Transporte', ic: 'car', color: '#3dd6d0', kw: ['uber', '99app', '99 ', '99pop', 'posto', 'combust', 'gasolina', 'shell', 'ipiranga', 'petrobras', 'br mania', 'estaciona', 'sem parar', 'conectcar', 'veloe', 'metro', 'metrô', 'onibus', 'ônibus', 'cabify', 'pedagio', 'pedágio', 'bilhete unico', 'cptm', 'zul ', 'mecanic', 'oficina', 'ipva', 'detran', 'lavagem', 'indriver'] },
    { id: 'moradia', name: 'Moradia', ic: 'home', color: '#a78bfa', kw: ['aluguel', 'condominio', 'condomínio', 'energia', 'enel', 'light ', 'cemig', 'copel', 'celesc', 'coelba', 'sabesp', 'cedae', 'copasa', 'agua', 'água', 'comgas', 'comgás', 'iptu', 'quintoandar', 'imobiliaria', 'imobiliária', 'leroy', 'telhanorte', 'material de constr'] },
    { id: 'contas', name: 'Contas e serviços', ic: 'phone', color: '#5aa9ff', kw: ['vivo', 'claro', 'tim ', 'oi fibra', 'internet', 'net servi', 'telefone', 'celular', 'recarga cel', 'sky ', 'correios', 'cartorio', 'cartório', 'lavanderia'] },
    { id: 'assinaturas', name: 'Assinaturas', ic: 'repeat', color: '#ff7eb6', kw: ['netflix', 'spotify', 'prime video', 'amazon prime', 'disney', 'hbo', 'max.com', 'youtube', 'apple.com', 'apple ', 'google one', 'google storage', 'icloud', 'deezer', 'globoplay', 'chatgpt', 'openai', 'claude.ai', 'anthropic', 'paramount', 'crunchyroll', 'xbox game pass', 'playstation plus', 'ps plus', 'microsoft 365', 'adobe', 'canva', 'smart fit', 'smartfit', 'academia', 'gympass', 'wellhub', 'totalpass', 'kindle'] },
    { id: 'saude', name: 'Saúde', ic: 'health', color: '#6ee7a8', kw: ['farmacia', 'farmácia', 'drogaria', 'droga raia', 'drogasil', 'raia', 'pague menos', 'panvel', 'pacheco', 'hospital', 'clinica', 'clínica', 'laboratorio', 'laboratório', 'unimed', 'amil', 'bradesco saude', 'sulamerica', 'hapvida', 'dentista', 'odonto', 'medico', 'médico', 'psicolog', 'exame', 'otica', 'ótica'] },
    { id: 'compras', name: 'Compras', ic: 'bag', color: '#e599f7', kw: ['amazon', 'mercado livre', 'mercadolivre', 'mercadolibre', 'shopee', 'magalu', 'magazine', 'americanas', 'aliexpress', 'shein', 'renner', 'riachuelo', 'c&a', 'zara', 'centauro', 'netshoes', 'kabum', 'casas bahia', 'ponto frio', 'fast shop', 'decathlon', 'havaianas', 'nike', 'adidas', 'boticario', 'boticário', 'natura', 'sephora', 'temu', 'loja', 'shopping'] },
    { id: 'lazer', name: 'Lazer e viagens', ic: 'ticket', color: '#ffa8a8', kw: ['cinema', 'cinemark', 'ingresso', 'sympla', 'eventim', 'show', 'steam', 'playstation', 'nintendo', 'xbox', 'viagem', 'hotel', 'airbnb', 'booking', 'decolar', 'latam', 'gol linhas', 'azul linhas', 'passagem', 'teatro', 'parque', 'balada', 'festa'] },
    { id: 'educacao', name: 'Educação', ic: 'book', color: '#b5e655', kw: ['escola', 'colegio', 'colégio', 'faculdade', 'universidade', 'curso', 'udemy', 'alura', 'coursera', 'livraria', 'livro', 'mensalidade', 'material escolar', 'duolingo'] },
    { id: 'taxas', name: 'Tarifas e juros', ic: 'percent', color: '#ff6b6b', kw: ['tarifa', 'iof', 'juros', 'anuidade', 'multa', 'encargo', 'cesta de servi', 'mora'] },
    { id: 'pessoas', name: 'Pix e transferências', ic: 'swap', color: '#8fb8ff', kw: ['pix', 'ted', 'doc ', 'transferencia', 'transferência', 'transf'] },
    { id: 'outros', name: 'Outros gastos', ic: 'dots', color: '#8a90a2' },
    { id: 'receitas', name: 'Salário e receitas', ic: 'wallet', color: '#d4fc79', income: true, kw: ['salario', 'salário', 'proventos', 'folha', 'pro labore', 'pró-labore', 'rendimento', 'cashback', 'reembolso', 'estorno', 'freela', 'venda'] },
    { id: 'rendimentos', name: 'Rendimentos', ic: 'trend', color: '#38d9a9', income: true, kw: [] },
    { id: 'beneficios', name: 'Benefícios (VR/VA)', ic: 'gift', color: '#5ee49a', income: true, kw: ['recarga', 'credito beneficio', 'crédito benefício', 'disponibiliza', 'beneficio', 'benefício'] },
    { id: 'invest', name: 'Investimentos', ic: 'trend', color: '#38d9a9', neutral: true, kw: ['aplicacao', 'aplicação', 'resgate', 'cdb', 'tesouro', 'invest', 'poupanca', 'poupança', 'lci', 'lca', 'corretora', 'caixinha', 'cofrinho', 'renda fixa', 'fundo'] },
    { id: 'fatura', name: 'Pagamento de fatura', ic: 'card', color: '#9aa1b3', neutral: true, kw: ['pagamento de fatura', 'pagto fatura', 'pgto fatura', 'fatura cartao', 'fatura cartão', 'pag fatura', 'pagamento fatura', 'pagamento recebido', 'pgto cartao', 'pagamento cartao', 'pagamento cartão'] },
  ];
  const CAT = Object.fromEntries(CATS.map(c => [c.id, c]));

  const TYPES = {
    conta: { name: 'Conta corrente', short: 'Conta', ic: 'bank' },
    credito: { name: 'Cartão de crédito', short: 'Crédito', ic: 'card' },
    vr: { name: 'Vale-refeição', short: 'VR', ic: 'food' },
    va: { name: 'Vale-alimentação', short: 'VA', ic: 'cart' },
    dinheiro: { name: 'Dinheiro', short: 'Dinheiro', ic: 'cash' },
  };

  const INSTS = [
    { id: 'nubank', name: 'Nubank', mono: 'Nu', color: '#8a2be2', kind: 'bank' },
    { id: 'inter', name: 'Inter', mono: 'In', color: '#ff7a00', kind: 'bank' },
    { id: 'santander', name: 'Santander', mono: 'S', color: '#e1251b', kind: 'bank' },
    { id: 'itau', name: 'Itaú', mono: 'It', color: '#ec7000', kind: 'bank' },
    { id: 'bradesco', name: 'Bradesco', mono: 'B', color: '#cc092f', kind: 'bank' },
    { id: 'bb', name: 'Banco do Brasil', mono: 'BB', color: '#1f4aa8', kind: 'bank' },
    { id: 'caixa', name: 'Caixa', mono: 'Cx', color: '#1c6fc4', kind: 'bank' },
    { id: 'c6', name: 'C6 Bank', mono: 'C6', color: '#3a3a3a', kind: 'bank' },
    { id: 'picpay', name: 'PicPay', mono: 'PP', color: '#1fae55', kind: 'bank' },
    { id: 'mercadopago', name: 'Mercado Pago', mono: 'MP', color: '#0a9bd6', kind: 'bank' },
    { id: 'btg', name: 'BTG', mono: 'BT', color: '#16346e', kind: 'bank' },
    { id: 'outro', name: 'Outro', mono: '+', color: '#4b5263', kind: 'bank' },
    { id: 'vr', name: 'VR', mono: 'VR', color: '#00a650', kind: 'benefit' },
    { id: 'alelo', name: 'Alelo', mono: 'Al', color: '#1b7f4a', kind: 'benefit' },
    { id: 'ticket', name: 'Ticket', mono: 'Tk', color: '#d81b3c', kind: 'benefit' },
    { id: 'pluxee', name: 'Pluxee', mono: 'Px', color: '#3c3cc8', kind: 'benefit' },
    { id: 'flash', name: 'Flash', mono: 'Fl', color: '#e5276f', kind: 'benefit' },
    { id: 'caju', name: 'Caju', mono: 'Cj', color: '#ef5a2a', kind: 'benefit' },
    { id: 'ifoodben', name: 'iFood Benefícios', mono: 'iF', color: '#d6202e', kind: 'benefit' },
    { id: 'swile', name: 'Swile', mono: 'Sw', color: '#6a3cf0', kind: 'benefit' },
    { id: 'carteira', name: 'Carteira', mono: 'R$', color: '#2f7d5b', kind: 'cash' },
  ];
  const INST = Object.fromEntries(INSTS.map(i => [i.id, i]));

  const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  const MES_LONGO = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  const SEMANA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  const SEMANA_LONGO = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const PERIODS = { month: 'Este mês', '3m': '3 meses', '6m': '6 meses', '12m': '12 meses', all: 'Tudo' };

  /* =================== utilidades =================== */
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const fmt = v => BRL.format(Math.abs(v || 0) < 0.005 ? 0 : v);
  const fmtShort = v => {
    const a = Math.abs(v);
    if (a >= 1e6) return 'R$ ' + (v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mi';
    if (a >= 1e4) return 'R$ ' + (v / 1e3).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' mil';
    return 'R$ ' + Math.round(v).toLocaleString('pt-BR');
  };
  const pct = v => (v * 100).toLocaleString('pt-BR', { maximumFractionDigits: v !== 0 && Math.abs(v) < 0.1 ? 1 : 0 }) + '%';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const ds = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const todayStr = () => ds(new Date());
  const nowTime = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const addDays = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return ds(d); };
  const monthLabel = k => MES[+k.split('-')[1] - 1];
  const dayLabel = s => {
    if (s === todayStr()) return 'Hoje';
    if (s === addDays(todayStr(), -1)) return 'Ontem';
    const d = pd(s);
    const w = SEMANA_LONGO[d.getDay()];
    return `${w[0].toUpperCase() + w.slice(1)}, ${d.getDate()} de ${MES_LONGO[d.getMonth()]}${d.getFullYear() !== new Date().getFullYear() ? ' de ' + d.getFullYear() : ''}`;
  };
  const shortDate = s => { const d = pd(s); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${String(d.getFullYear()).slice(2)}`; };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const shade = (hex, f) => {
    const n = parseInt(hex.slice(1), 16);
    const ch = s => Math.round(((n >> s) & 255) * (1 - f));
    return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
  };
  const alpha = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
  const tile = (catId, cls = '', id = '') => { const c = CAT[catId] || CAT.outros; return `<span class="tile ${cls}" ${id ? `id="${id}"` : ''} style="background:${alpha(c.color, .14)};color:${c.color}">${svg(c.ic)}</span>`; };

  /* =================== dados =================== */
  // Painéis: cada um guarda seus próprios dados. O primeiro usa a chave antiga (compatível com versões anteriores).
  const SPACES_KEY = STORE_KEY + ':spaces';
  const SPACE_COLORS = ['#5ee49a', '#ff7eb6', '#9db8ff', '#ffd166', '#ff8a4c', '#c4a8ff', '#3dd6d0'];
  const spaceKey = id => id === 'main' ? STORE_KEY : `${STORE_KEY}:ws:${id}`;
  const emptyDb = () => ({ version: 2, banks: [], txs: [], rules: {}, incomes: [], methods: { off: [], custom: [] } });
  function loadSpaces() {
    try { const s = JSON.parse(localStorage.getItem(SPACES_KEY)); if (s?.list?.length) return s; } catch (e) { /* */ }
    return { active: 'main', list: [{ id: 'main', name: 'Meu painel', color: SPACE_COLORS[0] }] };
  }
  let spaces = loadSpaces();
  if (!spaces.list.some(s => s.id === spaces.active)) spaces.active = spaces.list[0].id;
  const saveSpaces = () => { try { localStorage.setItem(SPACES_KEY, JSON.stringify(spaces)); } catch (e) { /* */ } };
  const currentSpace = () => spaces.list.find(s => s.id === spaces.active);
  function load(id = spaces.active) {
    try {
      const raw = localStorage.getItem(spaceKey(id));
      if (raw) return migrate(JSON.parse(raw));
    } catch (e) { /* armazenamento indisponível */ }
    return emptyDb();
  }
  function migrate(d) {
    d.rules ||= {}; d.banks ||= []; d.txs ||= []; d.incomes ||= [];
    d.methods ||= { off: [], custom: [] };
    for (const t of d.txs) if (!CAT[t.cat]) t.cat = 'outros'; // categoria desconhecida (backup de outra versão)
    d.invest ||= { holdings: [], rates: { cdi: 14.9, selic: 15, ipca: 4.5 }, count: { on: false, pct: 100 }, addToWealth: false };
    d.invest.holdings ||= []; d.invest.rates ||= { cdi: 14.9, selic: 15, ipca: 4.5 }; d.invest.count ||= { on: false, pct: 100 };
    for (const b of d.banks) {
      if (!b.type) b.type = /carteira|dinheiro/i.test(b.name) ? 'dinheiro' : 'conta';
      if (!b.inst) {
        const n = norm(b.name);
        b.inst = (INSTS.find(i => i.id !== 'outro' && n.includes(norm(i.name).split(' ')[0])) || (b.type === 'dinheiro' ? INST.carteira : INST.outro)).id;
        b.name = b.name.replace(/\s*\(dinheiro\)\s*/i, '');
      }
    }
    // v3.9: VR volta a ser "valor do mês ÷ dias do mês", acumulando e podendo ficar negativo
    if (!d.vrDayV39) { for (const s of d.incomes || []) { if (s.type === 'vr') { delete s.divide; s.cycle = false; } else delete s.divide; } d.vrDayV39 = true; }
    for (const sc of Object.values(d.pillarAdj || {})) for (const m of Object.values(sc)) delete m.spent;
    d.version = 2;
    return d;
  }
  let db = load();
  let dataVer = 1;
  function save() {
    dataVer++;
    try { localStorage.setItem(spaceKey(spaces.active), JSON.stringify(db)); }
    catch (e) { toast('Não consegui salvar. Faça um backup em Mais.'); }
    scheduleStash();
    try { cloudDirty(); } catch (e) { /* ainda iniciando */ }
  }
  const bankById = id => db.banks.find(b => b.id === id);
  const instOf = b => INST[b?.inst] || INST.outro;
  const acctColor = b => instOf(b).color;
  const acctLabel = b => b ? `${b.name} · ${TYPES[b.type]?.short || ''}` : '';
  const monoText = b => instOf(b).id === 'outro' ? (b?.name || '?').slice(0, 2) : instOf(b).mono;
  const mono = (b, extra = '', id = '') => `<span class="mono ${extra}" ${id ? `id="${id}"` : ''} style="background:${acctColor(b)}">${esc(monoText(b))}</span>`;
  function ensureAccount({ name, inst, type }) {
    name = (name || '').trim() || INST[inst]?.name || 'Conta';
    type ||= 'conta';
    let b = db.banks.find(x => norm(x.name) === norm(name) && x.type === type);
    if (!b) { b = { id: uid(), name, inst: inst || 'outro', type, initial: 0 }; db.banks.push(b); }
    return b;
  }
  const hasCard = () => db.banks.some(b => b.type === 'credito');

  // Formas de pagamento: a lista padrão + as que você criar. Cada uma diz de que tipo de conta ela sai.
  const BASE_METHODS = [
    { id: 'pix', name: 'Pix', ic: 'pix', bank: 'conta' },
    { id: 'debito', name: 'Débito', ic: 'card', bank: 'conta' },
    { id: 'credito', name: 'Crédito', ic: 'card', bank: 'credito' },
    { id: 'dinheiro', name: 'Dinheiro', ic: 'cash', bank: 'dinheiro' },
    { id: 'vr', name: 'Vale-refeição', ic: 'food', bank: 'vr' },
    { id: 'va', name: 'Vale-alimentação', ic: 'cart', bank: 'va' },
    { id: 'boleto', name: 'Boleto', ic: 'receipt', bank: 'conta' },
    { id: 'transfer', name: 'TED / transferência', ic: 'swap', bank: 'conta' },
    { id: 'folha', name: 'Desconto em folha', ic: 'wallet', bank: null },
  ];
  const BANK_ASK = { conta: 'De qual banco?', credito: 'Qual cartão de crédito?', vr: 'Qual vale-refeição?', va: 'Qual vale-alimentação?', dinheiro: 'Onde estava o dinheiro?' };
  const methodsCfg = () => (db.methods ||= { off: [], custom: [] });
  const allMethods = () => BASE_METHODS.concat(methodsCfg().custom.map(m => ({ ...m, ic: 'dots', custom: true })));
  const enabledMethods = () => allMethods().filter(m => !methodsCfg().off.includes(m.id));
  const methodById = id => allMethods().find(m => m.id === id);
  const methodFromBank = b => ({ credito: 'credito', vr: 'vr', va: 'va', dinheiro: 'dinheiro', conta: 'debito' }[b?.type] || null);
  const banksFor = m => !m?.bank ? [] : db.banks.filter(b => b.type === m.bank);

  const AGGREGATORS = ['ifood', 'uber', '99app', 'rappi', 'amazon', 'mercadolivre', 'mercado livre', 'shopee', 'netflix', 'spotify', 'apple', 'google', 'paypal', 'aliexpress', 'shein', 'steam', 'airbnb', 'cabify', 'magalu'];
  const merchantMemo = new Map();
  function merchant(desc) {
    const k = desc || '';
    let v = merchantMemo.get(k);
    if (v === undefined) { v = merchantRaw(k); if (merchantMemo.size > 5000) merchantMemo.clear(); merchantMemo.set(k, v); }
    return v;
  }
  function merchantRaw(desc) {
    let s = norm(desc);
    s = s.replace(/^(compra( no)?( cartao)?( de)?( debito| credito)?( internacional)?|pagamento( de)?( boleto)?|pagto|pgto|pag|pix (enviado|recebido|transf\w*|qr ?code)?( para| de)?|transferencia (enviada|recebida)( pelo pix)?( para| de)?|transf(erencia)?( pix)?( enviada| recebida)?|ted( enviada| recebida)?|doc|deb(ito)?( aut(omatico)?)?|cp|elo|visa|master(card)?|compra aprovada|debito em conta)\b\s*[-:]?\s*/g, '');
    s = s.replace(/\d{2}\/\d{2}(\/\d{2,4})?/g, ' ').replace(/\d{2}:\d{2}/g, ' ');
    s = s.split(/\bcpf\b|\bcnpj\b|•|\*{2,}/)[0];
    const GENERIC = /^(efetuad[oa]|enviad[oa]|recebid[oa]|realizad[oa]|aprovad[oa]|agendad[oa]|compra|pagamento|transferencia|pix|ted|doc|debito|credito|boleto|online|no debito|no credito)?$/;
    const parts = s.split(/ - /).map(p => p.replace(/[*_\-–—|#.,;:/\\()]/g, ' ').replace(/\b\d+\b/g, ' ').replace(/\s+/g, ' ').trim());
    s = parts.find(p => !GENERIC.test(p) && !p.split(' ').every(w => GENERIC.test(w))) || parts[0];
    if (!s) return 'Outros';
    const agg = AGGREGATORS.find(a => s.startsWith(a));
    const out = agg || s.split(' ').filter(w => w.length > 1 || /\d/.test(w)).slice(0, 3).join(' ') || s;
    return out.replace(/\b\w/g, c => c.toUpperCase());
  }

  function guessCat(desc, amount, acctType) {
    const key = norm(merchant(desc));
    if (db.rules[key] && CAT[db.rules[key]]) return db.rules[key];
    const s = ' ' + norm(desc) + ' ';
    const hit = id => (CAT[id].kw || []).some(k => s.includes(norm(k)));
    if (acctType === 'credito' && amount > 0 && /pagamento|pagto|pgto/.test(s)) return 'fatura';
    if (hit('fatura') && !(acctType === 'credito' && amount < 0)) return 'fatura';
    if (hit('invest')) return 'invest';
    if (amount > 0) {
      if (acctType === 'vr' || acctType === 'va' || hit('beneficios')) return 'beneficios';
      return 'receitas';
    }
    for (const c of CATS) {
      if (c.income || c.neutral || !c.kw || c.id === 'pessoas') continue;
      if (hit(c.id)) return c.id;
    }
    if (hit('pessoas')) return 'pessoas';
    if (acctType === 'vr') return 'alimentacao';
    if (acctType === 'va') return 'mercado';
    return 'outros';
  }

  /* =================== estado e navegação =================== */
  const ui = { view: 'panorama', period: '6m', bank: '', monthPick: null, list: { q: '', cat: '', type: '', bank: '', merchant: null, limit: 80 } };
  try { const p = localStorage.getItem(STORE_KEY + ':period'); if (PERIODS[p]) ui.period = p; } catch (e) { /* */ }
  const charts = {};

  function go(view) {
    if (sel.on) endSelect();
    ui.view = view;
    $$('.dock button[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === view));
    $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + view));
    render();
    renderTop();
    if (window.scrollY) window.scrollTo(0, 0);
  }
  function renderTop() {
    const d = new Date();
    const wd = SEMANA_LONGO[d.getDay()];
    const sp = currentSpace();
    $('#space-name').textContent = sp.name;
    $('#space-dot').style.background = sp.color;
    $('#space-dot').textContent = sp.name.trim()[0]?.toUpperCase() || '?';
    $('#space-btn').title = `${wd}, ${d.getDate()} de ${MES_LONGO[d.getMonth()]}`;
    const h = d.getHours();
    $('#top-title').textContent = { panorama: h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite', lancamentos: 'Extrato', importar: 'Importar extratos', ajustes: 'Mais opções', renda: 'Sua renda', invest: 'Investimentos', parcelas: parcTab === 'subs' ? 'Assinaturas' : 'Parcelados' }[ui.view];
    $('#period-btn').classList.toggle('hidden', ui.view !== 'panorama' || !hasData());
    $('#period-btn-label').textContent = ui.monthPick ? MES_LONGO[+ui.monthPick.slice(5) - 1] : PERIODS[ui.period];
  }
  $$('.dock button[data-view]').forEach(b => b.addEventListener('click', () => go(b.dataset.view)));
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (g) { if (g.dataset.go === 'parcelas') parcTab = g.dataset.tabGo || 'parc'; go(g.dataset.go); return; }
    const a = e.target.closest('[data-action]');
    if (!a) return;
    if (a.dataset.action === 'new') openTxSheet(null, a.dataset.type);
    if (a.dataset.action === 'export') exportAll();
  });
  function render() {
    if (ui.view === 'panorama') renderDashboard();
    else if (ui.view === 'lancamentos') renderList();
    else if (ui.view === 'importar') renderImport();
    else if (ui.view === 'ajustes') renderSettings();
    else if (ui.view === 'renda') renderIncome();
    else if (ui.view === 'invest') renderInvest();
    else if (ui.view === 'parcelas') renderParcels();
  }

  /* =================== período =================== */
  // lançamento "desligado" (t.off) continua salvo, mas fica fora de saldos, gráficos e totais
  // renda automática (salário, outras fontes, rendimentos, VR): vira entradas calculadas na hora, sem gravar lançamentos
  const INC_TYPES = {
    salario: { name: 'Salário', ic: 'wallet', cat: 'receitas', def: 'Salário', hint: 'Seu salário fixo, o que cai todo mês' },
    extra: { name: 'Outras fontes', ic: 'cash', cat: 'receitas', def: 'Renda extra', hint: 'Freela, aluguel recebido, pensão, bico…' },
    invest: { name: 'Investimentos', ic: 'trend', cat: 'rendimentos', def: 'Rendimento dos investimentos', hint: 'Renda passiva: quanto rende o que você tem investido' },
    vr: { name: 'Vale-refeição / alimentação', ic: 'food', cat: 'beneficios', def: 'Vale-refeição', hint: 'O valor do VR ou VA que cai todo mês' },
  };
  const incomes = () => db.incomes || [];
  const dimOf = s => { const d = pd(s); return new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); };
  // Duas formas de dividir a renda contada todo dia (o usuário escolhe em cada renda):
  //  'day'  → valor do mês ÷ dias do mês (30/31): entra um pedaço fixo por dia, o que sobra vai acumulando.
  //  'left' → o dinheiro entra inteiro no dia em que cai; cada dia vale o que SOBROU ÷ dias que faltam até a
  //           próxima recarga/pagamento. Gastou mais num dia, os próximos ficam menores; acabou, fica zero.
  // todas as rendas diárias: valor do mês ÷ dias do mês (30, 31, 28 ou 29); o saldo acumula e pode ficar negativo
  const divideOf = () => 'day';
  const leftMode = s => s.mode === 'daily' && divideOf(s) === 'left';
  const payDate = (s, y, m) => { const dim = new Date(y, m + 1, 0).getDate(); return ds(new Date(y, m, Math.min(+s.payday || 1, dim))); };
  function nextPay(s, d) { const x = pd(d); let r = payDate(s, x.getFullYear(), x.getMonth()); if (r <= d) r = payDate(s, x.getFullYear(), x.getMonth() + 1); return r; }
  function prevPay(s, d) { const x = pd(d); let r = payDate(s, x.getFullYear(), x.getMonth()); if (r > d) r = payDate(s, x.getFullYear(), x.getMonth() - 1); return r; }
  // dias que faltam no mês, contando hoje (dia 27 de um mês de 30 → 4)
  const daysLeft = (s, d) => dimOf(d) - +d.slice(8) + 1;
  // 'day': valor do mês ÷ dias daquele mês, com arredondamento que fecha o mês exato
  const fixedShare = (monthly, d) => { const dim = dimOf(d), day = +d.slice(8); return r2(r2(monthly * day / dim) - r2(monthly * (day - 1) / dim)); };
  // quanto vale cada dia agora
  const perDayNow = (src, monthly = freeMonthly(src)) => {
    if (leftMode(src)) { const p = pockets().find(x => x.src.id === src.id); return p ? Math.max(0, p.today.share || 0) : 0; }
    return monthly / dimOf(todayStr());
  };
  const r2 = v => Math.round(v * 100) / 100;
  let vCache = null;
  // parte do salário que vai para investimento (em % ou em R$) e o que sobra livre para o dia a dia
  const investPart = s => {
    if (!s?.invest?.on || !(s.monthly > 0)) return 0;
    const v = +s.invest.value || 0;
    return r2(s.invest.mode === 'amount' ? Math.min(s.monthly, Math.max(0, v)) : s.monthly * Math.min(100, Math.max(0, v)) / 100);
  };
  // caixinhas: partes da renda guardadas todo mês (em R$ ou em % da renda)
  const boxValue = (s, x) => r2(x.mode === 'pct' ? (+s.monthly || 0) * Math.min(100, Math.max(0, +x.value || 0)) / 100 : Math.max(0, +x.value || 0));
  const boxesPart = s => r2((s?.boxes || []).reduce((a, x) => a + boxValue(s, x), 0));
  const freeMonthly = s => r2(Math.max(0, (+s.monthly || 0) - investPart(s) - boxesPart(s)));
  // fonte automática "Rendimentos dos investimentos" (só quando a chave está ligada)
  function investSource() {
    const iv = db.invest; if (!iv?.count?.on) return null;
    const m = r2(invTotals().monthly * (iv.count.pct ?? 100) / 100);
    if (!(m > 0)) return null;
    return { id: '__inv', type: 'invest', name: 'Rendimentos dos investimentos', monthly: m, mode: 'daily', payday: 1, bank: null, start: iv.count.start || todayStr(), end: null, synthetic: true };
  }
  const incomeSources = () => { const s = investSource(); return s ? incomes().concat([s]) : incomes(); };
  function virtualIncome() {
    const today = todayStr();
    const key = `${today}|${dataVer}|${spaces.active}`;
    if (vCache && vCache.db === db && vCache.key === key) return vCache.list;
    const out = [], net = netSrc();
    for (const src0 of incomeSources()) {
      const src = { ...src0, monthly: freeMonthly(src0) };
      const isNet = net && net.id === src0.id;
      if (src.mode === 'off' || !(src.monthly > 0) || !src.start) continue;
      const end = src.end && src.end < today ? src.end : today;
      const base = { time: null, desc: src.name, cat: INC_TYPES[src.type]?.cat || 'receitas', bank: src.bank || null, source: 'renda', virtual: true, inc: src.id };
      if (leftMode(src)) {
        // o valor entra inteiro no dia em que cai; se a renda começa no meio do período, entra a parte proporcional
        const p0 = prevPay(src, src.start);
        if (p0 !== src.start) {
          const amount = r2(src.monthly * (daysBetween(src.start, nextPay(src, src.start)) - 1) / (daysBetween(p0, nextPay(src, src.start)) - 1));
          if (amount) out.push({ ...base, id: `inc:${src.id}:${src.start}`, date: src.start, amount });
        }
        for (let r = p0 === src.start ? src.start : nextPay(src, src.start); r <= end; r = nextPay(src, r)) out.push({ ...base, id: `inc:${src.id}:${r}`, date: r, amount: r2(src.monthly) });
      } else if (src.mode === 'daily') {
        for (let d = src.start; d <= end; d = addDays(d, 1)) {
          const gross = fixedShare(src.monthly, d), fix = isNet ? fixMonthDaily(d.slice(0, 7), d) : 0, amount = r2(gross - fix);
          if (gross) out.push({ ...base, id: `inc:${src.id}:${d}`, date: d, amount, ...(fix ? { gross, fix } : {}) });
        }
      } else {
        const s0 = pd(src.start); const m = new Date(s0.getFullYear(), s0.getMonth(), 1);
        while (ds(m) <= end) {
          const dim = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
          const pay = ds(new Date(m.getFullYear(), m.getMonth(), Math.min(+src.payday || 1, dim)));
          const fix = isNet ? fixMonthTotal(pay.slice(0, 7)) : 0;
          if (pay >= src.start && pay <= end) out.push({ ...base, id: `inc:${src.id}:${pay}`, date: pay, amount: r2(src.monthly - fix), ...(fix ? { gross: r2(src.monthly), fix } : {}) });
          m.setMonth(m.getMonth() + 1);
        }
      }
    }
    vCache = { db, key, list: out };
    return out;
  }
  // agrupa as entradas automáticas por fonte e mês (para planilhas)
  function groupVirtual(list) {
    const g = {};
    for (const t of list) { const k = `${t.inc}|${t.date.slice(0, 7)}`; (g[k] ||= { ...t, amount: 0 }); g[k].amount = r2(g[k].amount + t.amount); g[k].date = t.date > g[k].date ? t.date : g[k].date; }
    return Object.values(g).map(t => ({ ...t, desc: `${t.desc} · renda automática (${MES_LONGO[+t.date.slice(5, 7) - 1]})` }));
  }
  const hasData = () => db.txs.length > 0 || virtualIncome().length > 0;
  const grossInc = () => virtualIncome().map(t => (t.gross != null ? { ...t, amount: t.gross, grossed: true } : t));
  const active = () => db.txs.filter(t => !t.off).concat(grossInc(), virtualParcels(), virtualSubs());
  const fixCfg = () => { if (!db.fixCfg && (db.parcCfg?.daily || db.subCfg?.daily)) db.fixCfg = { daily: true, pocket: db.parcCfg?.pocket || db.subCfg?.pocket || null }; return db.fixCfg || { daily: true }; };
  // renda que paga as parcelas e assinaturas: a entrada automática dela já vem com o custo fixo do dia descontado
  function netSrc() {
    if (!fixDailyOn()) return null;
    const srcs = incomeSources().filter(x => x.mode !== 'off' && freeMonthly(x) > 0 && x.start && x.type !== 'vr' && x.type !== 'invest');
    return srcs.find(x => x.id === fixCfg().pocket) || srcs.find(x => x.type === 'salario') || srcs[0] || null;
  }
  // parcelas e assinaturas que já saíram da renda (não contam de novo no extrato)
  let covCache = null;
  function isCovered(t) {
    if (!(t.amount < 0) || t.off) return false;
    const key = `${dataVer}|${spaces.active}`;
    if (!covCache || covCache.db !== db || covCache.key !== key) covCache = { db, key, on: !!netSrc(), p: new Set(parcs().map(x => x.src).filter(Boolean)), s: new Set(subs().map(x => x.src).filter(Boolean)) };
    if (!covCache.on) return false;
    if (t.parc || t.sub) return true;
    if (t.virtual) return false;
    return (covCache.p.size && covCache.p.has(parcKeyOf(t))) || (covCache.s.size && covCache.s.has(`${norm(merchant(t.desc))}|${t.bank}`));
  }
  const fixDailyOn = () => !!fixCfg().daily && (parcs().length > 0 || (db.subs || []).length > 0);
  const fixMonthTotal = k => r2(parcMonthTotal(k) + subMonthTotal(k));
  function fixMonthDaily(k, d) { const tot = fixMonthTotal(k); if (!tot) return 0; const dim = dimOf(d), day = +d.slice(8); return r2(r2(tot * day / dim) - r2(tot * (day - 1) / dim)); }
  // total das parcelas do mês ÷ dias do mês (com o último dia acertando os centavos)
  function parcMonthTotal(k) { let v = 0; for (const p of parcs()) for (let i = 0; i < p.n; i++) if (parcDate(p, i).slice(0, 7) === k) v += parcValue(p, i); return r2(v); }
  function parcMonthDaily(k, d) { const tot = parcMonthTotal(k); if (!tot) return 0; const dim = dimOf(d), day = +d.slice(8); return r2(r2(tot * day / dim) - r2(tot * (day - 1) / dim)); }
  /* ----- assinaturas: cobram todo mês no dia certo ----- */
  const subs = () => db.subs || [];
  const subDate = (s, k) => `${k}-${pad(Math.min(+s.day || 1, dimOf(k + '-01')))}`;
  let vsCache = null;
  function virtualSubs() {
    const key = `${todayStr()}|${dataVer}|${spaces.active}`;
    if (vsCache && vsCache.db === db && vsCache.key === key) return vsCache.list;
    const out = [], today = todayStr();
    for (const s of subs()) {
      if (!s.post || !s.start) continue;
      const b = bankById(s.bank), method = methodFromBank(b);
      for (let k = s.start.slice(0, 7); k <= today.slice(0, 7); k = addMonths(k, 1)) {
        const d = subDate(s, k); if (d < s.start || d > today || (s.end && d > s.end)) continue;
        out.push({ id: `sub:${s.id}:${k}`, date: d, time: null, amount: -r2(s.value), desc: s.name, cat: s.cat || 'assinaturas', bank: s.bank || null, ...(method ? { method } : {}), source: 'assinatura', virtual: true, sub: s.id });
      }
    }
    vsCache = { db, key, list: out };
    return out;
  }
  const subDailyOn = () => !!db.subCfg?.daily && subs().length > 0;
  // total das assinaturas que cobram no mês (ativas naquela data) ÷ dias do mês
  function subMonthTotal(k) { return r2(subs().reduce((a, s) => { const d = subDate(s, k); return a + (s.start && d >= s.start && !(s.end && d > s.end) ? +s.value : 0); }, 0)); }
  function subMonthDaily(k, d) { const tot = subMonthTotal(k); if (!tot) return 0; const dim = dimOf(d), day = +d.slice(8); return r2(r2(tot * day / dim) - r2(tot * (day - 1) / dim)); }
  function subNext(s, today = todayStr()) {
    if (s.end && s.end <= today) return null;
    let k = today.slice(0, 7), d = subDate(s, k);
    if (d <= today || d < (s.start || today)) { k = addMonths(k, 1); d = subDate(s, k); }
    while (s.start && d < s.start) { k = addMonths(k, 1); d = subDate(s, k); }
    return d;
  }
  /* ----- compras parceladas: cada parcela vira um gasto no mês dela (se a pessoa escolher) ----- */
  const parcs = () => db.parcs || [];
  const addMonths = (k, n) => { const [y, m] = k.split('-').map(Number); const d = new Date(y, m - 1 + n, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; };
  const parcDate = (p, i) => { const k = addMonths(p.first, i); const dim = dimOf(k + '-01'); return `${k}-${pad(Math.min(+p.day || 1, dim))}`; };
  // valor de cada parcela (a última acerta os centavos para fechar o total)
  const parcValue = (p, i) => { const each = r2(p.total / p.n); return i === p.n - 1 ? r2(p.total - each * (p.n - 1)) : each; };
  function parcStatus(p, today = todayStr()) {
    let paid = 0; while (paid < p.n && parcDate(p, paid) <= today) paid++;
    const left = r2(Array.from({ length: p.n - paid }, (_, j) => parcValue(p, paid + j)).reduce((a, v) => a + v, 0));
    return { paid, left, each: parcValue(p, 0), next: paid < p.n ? parcDate(p, paid) : null, last: parcDate(p, p.n - 1), done: paid >= p.n };
  }
  let vpCache = null;
  function virtualParcels() {
    const key = `${todayStr()}|${dataVer}|${spaces.active}`;
    if (vpCache && vpCache.db === db && vpCache.key === key) return vpCache.list;
    const out = [], today = todayStr();
    for (const p of parcs()) {
      if (!p.post) continue;
      const b = bankById(p.bank), method = methodFromBank(b);
      for (let i = 0; i < p.n; i++) {
        const d = parcDate(p, i); if (d > today) break;
        out.push({ id: `parc:${p.id}:${i}`, date: d, time: null, amount: -parcValue(p, i), desc: `${p.name} (${i + 1}/${p.n})`, cat: p.cat || 'compras', bank: p.bank || null, ...(method ? { method } : {}), source: 'parcela', virtual: true, parc: p.id });
      }
    }
    vpCache = { db, key, list: out };
    return out;
  }
  const scoped = () => active().filter(t => !ui.bank || t.bank === ui.bank);
  function dataBounds(txs) {
    let min = null, max = null;
    for (const t of txs) { if (!min || t.date < min) min = t.date; if (!max || t.date > max) max = t.date; }
    return { min, max };
  }
  function getRange() {
    const { min, max } = dataBounds(scoped());
    const today = todayStr();
    if (ui.monthPick) {
      const [y, m] = ui.monthPick.split('-').map(Number);
      const end = ds(new Date(y, m, 0));
      return { from: `${ui.monthPick}-01`, to: end < today ? end : (max && max > today ? max : today), months: 1, picked: true,
        prev: { from: ds(new Date(y, m - 2, 1)), to: ds(new Date(y, m - 1, 0)) } };
    }
    const anchor = max && max > today ? max : (max && max.slice(0, 7) < today.slice(0, 7) ? max : today);
    const a = pd(anchor);
    const n = { month: 1, '3m': 3, '6m': 6, '12m': 12 }[ui.period];
    if (!n) return { from: min || anchor, to: anchor, months: null, prev: null };
    const from = ds(new Date(a.getFullYear(), a.getMonth() - (n - 1), 1));
    const end = ds(new Date(a.getFullYear(), a.getMonth() + 1, 0));
    return { from, to: end < anchor ? end : anchor, months: n,
      prev: { from: ds(new Date(a.getFullYear(), a.getMonth() - (2 * n - 1), 1)), to: addDays(from, -1) } };
  }
  const inRange = (t, r) => t.date >= r.from && t.date <= r.to;
  const isNeutral = t => CAT[t.cat]?.neutral;
  const isSpend = t => t.amount < 0 && !isNeutral(t) && !t.off;
  function totals(txs) {
    let inc = 0, out = 0;
    for (const t of txs) {
      if (isNeutral(t) || t.off || isCovered(t)) continue;
      const a = t.grossed ? r2(t.amount - (t.fix || 0)) : t.amount; // entrada da renda já sem as parcelas/assinaturas do dia
      if (a > 0) inc += a; else out -= a;
    }
    return { inc, out, net: inc - out };
  }
  function monthsIn(r) {
    const out = []; const b = pd(r.to);
    const d = new Date(pd(r.from).getFullYear(), pd(r.from).getMonth(), 1);
    while (d <= b) { out.push(`${d.getFullYear()}-${pad(d.getMonth() + 1)}`); d.setMonth(d.getMonth() + 1); }
    return out;
  }
  const daysBetween = (a, b) => Math.round((pd(b) - pd(a)) / 86400000) + 1;
  // patrimônio: investimento só troca o dinheiro de lugar; pagamento de fatura já está nas compras do cartão
  const countsForWealth = t => t.cat !== 'invest' && !(t.cat === 'fatura' && hasCard());

  /* =================== gráficos =================== */
  if (window.Chart) {
    Chart.defaults.font.family = 'Jakarta, system-ui, sans-serif';
    Chart.defaults.font.weight = 600;
    Chart.defaults.color = '#6c7284';
    Chart.defaults.borderColor = 'rgba(255,255,255,0.06)';
    Chart.defaults.animation.duration = 450;
  }
  const tooltip = {
    backgroundColor: '#f3f4f7', titleColor: '#0a0b0f', bodyColor: '#0a0b0f', footerColor: '#4b5263',
    padding: 10, cornerRadius: 12, displayColors: false, titleFont: { weight: 800 }, bodyFont: { weight: 600 },
  };
  const axes = () => ({
    x: { grid: { display: false }, border: { display: false }, ticks: { maxRotation: 0, autoSkipPadding: 10 } },
    y: { grid: { color: 'rgba(255,255,255,0.05)' }, border: { display: false }, ticks: { callback: v => fmtShort(v), maxTicksLimit: 4 } },
  });
  const vGrad = (color, a0 = 0.15) => c => {
    const { ctx, chartArea } = c.chart;
    if (!chartArea) return color;
    const g = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
    g.addColorStop(0, alpha(color, a0)); g.addColorStop(1, color);
    return g;
  };
  const fillGrad = (color, a = 0.35) => c => {
    const { ctx, chartArea } = c.chart;
    if (!chartArea) return 'transparent';
    const g = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
    g.addColorStop(0, alpha(color, a)); g.addColorStop(1, alpha(color, 0));
    return g;
  };
  const chartPending = new Map();
  const chartIO = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const job = chartPending.get(e.target);
      chartIO.unobserve(e.target);
      if (!job) continue;
      chartPending.delete(e.target);
      if (charts[job.key]) charts[job.key].destroy();
      charts[job.key] = new Chart(e.target, job.config);
    }
  }, { rootMargin: '300px 0px' }) : null;
  function setChart(key, canvas, config) {
    if (!window.Chart || !canvas) return;
    const ex = charts[key];
    if (ex && ex.canvas === canvas && ex.config.type === config.type && !(config.plugins || []).length === !(ex.config.plugins || []).length) {
      // mesmo gráfico: só troca os dados, sem refazer tudo
      ex.data = config.data;
      ex.options = config.options;
      ex.update('none');
      return;
    }
    if (ex) { ex.destroy(); delete charts[key]; }
    if (!chartIO) { charts[key] = new Chart(canvas, config); return; }
    chartPending.set(canvas, { key, config });
    chartIO.observe(canvas);
    scheduleIdleCharts();
  }
  // nos momentos livres, prepara um gráfico de cada vez (assim rolar a tela não engasga)
  let idleBusy = false;
  const idle = window.requestIdleCallback || (fn => setTimeout(() => fn({ timeRemaining: () => 8 }), 120));
  function scheduleIdleCharts() {
    if (idleBusy) return; idleBusy = true;
    const step = deadline => {
      for (const [canvas, job] of chartPending) {
        if (!canvas.isConnected || !canvas.offsetParent) continue; // tela escondida: espera
        if (deadline.timeRemaining() < 6) break;
        chartPending.delete(canvas); chartIO.unobserve(canvas);
        if (charts[job.key]) charts[job.key].destroy();
        charts[job.key] = new Chart(canvas, { ...job.config, options: { ...job.config.options, animation: false } });
      }
      const left = [...chartPending.keys()].some(c => c.isConnected && c.offsetParent);
      if (left) idle(step, { timeout: 1500 }); else idleBusy = false;
    };
    idle(step, { timeout: 1500 });
  }
  const crosshair = {
    id: 'crosshair',
    afterDatasetsDraw(chart) {
      const act = chart.tooltip?.getActiveElements?.();
      if (!act?.length) return;
      const x = act[0].element.x, { top, bottom } = chart.chartArea, ctx = chart.ctx;
      ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bottom); ctx.stroke(); ctx.restore();
    },
  };
  function donut(key, canvas, items, { cutout = '72%', onPick, type = 'doughnut' } = {}) {
    const pie = type === 'pie';
    setChart(key, canvas, {
      type,
      data: { labels: items.map(i => i.name), datasets: [{ data: items.map(i => i.value), backgroundColor: items.map(i => i.color), borderWidth: pie ? 2 : 0, borderColor: '#12141b', spacing: pie ? 0 : 3, borderRadius: pie ? 0 : 8, hoverOffset: 8 }] },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: pie ? 0 : cutout, layout: { padding: 6 },
        animation: { animateRotate: true, duration: 700 },
        plugins: { legend: { display: false }, tooltip: { ...tooltip, callbacks: { label: c => ` ${fmt(c.parsed)}` } } },
        onClick: (e, els) => { if (els.length && onPick) onPick(items[els[0].index]); },
      },
    });
  }
  function legendList(el, items, total, onPick) {
    el.innerHTML = items.map((it, i) => `<li data-i="${i}"><i style="background:${it.color}"></i><span class="n">${esc(it.name)}</span><span class="p">${pct(total ? it.value / total : 0)}</span><span class="v">${fmt(it.value)}</span></li>`).join('');
    el.querySelectorAll('li').forEach(li => li.addEventListener('click', () => onPick && onPick(items[+li.dataset.i])));
  }

  /* =================== início =================== */
  let dashKey = '';
  function renderDashboard(force) {
    const key = [dataVer, spaces.active, ui.period, ui.bank, ui.monthPick, todayStr(), themeAccent(), document.documentElement.classList.contains('has-wall')].join('|');
    if (!force && key === dashKey && $('#dashboard').dataset.ok) { renderTop(); return; }
    dashKey = key; $('#dashboard').dataset.ok = '1';
    const has = hasData();
    renderNag();
    renderIncomeCard();
    renderFatDiv();
    renderThermo();
    renderPillar();
    $('#wealth-card').classList.toggle('hidden', !showOpt('wealth'));
    $('#empty-state').classList.toggle('hidden', has);
    $('#dashboard').classList.toggle('hidden', !has);
    renderTop();
    if (!has) return;

    const r = getRange();
    const all = scoped();
    const txs = all.filter(t => inRange(t, r));
    const { min } = dataBounds(all);
    const prevOk = r.prev && min <= addDays(r.prev.from, 7);
    const T = totals(txs), P = prevOk ? totals(all.filter(t => inRange(t, r.prev))) : null;

    // patrimônio dia a dia
    // o vale (VR/VA) fica fora do patrimônio, que é só dinheiro
    const vrOnly = ui.bank && ['vr', 'va'].includes(bankById(ui.bank)?.type);
    const initial = db.banks.filter(b => (!ui.bank || b.id === ui.bank) && (vrOnly || !['vr', 'va'].includes(b.type))).reduce((s, b) => s + (+b.initial || 0), 0);
    const byDay = {};
    for (const t of all) if (countsForWealth(t) && (vrOnly || !isVRtx(t))) byDay[t.date] = (byDay[t.date] || 0) + t.amount;
    let bal = initial, startBal = null;
    const series = [];
    for (let d = min; d <= r.to; d = addDays(d, 1)) {
      if (startBal === null && d >= r.from) startBal = bal;
      bal += byDay[d] || 0;
      if (d >= r.from) series.push({ d, v: Math.round(bal * 100) / 100 });
    }
    if (startBal === null) startBal = bal;
    const wealth = bal, wDelta = wealth - startBal;
    // cartão principal: o disponível para gastar dos tijolinhos (livre do mês − consumo), quando há renda cadastrada
    // Dinheiro ou VR: quando os dois têm renda cadastrada, o cartão alterna entre eles
    const availCash = !ui.bank ? availableToSpend('cash') : null, availVR = !ui.bank ? availableToSpend('vr') : null;
    const both = !!(availCash && availVR), heroVR = !!availVR && (heroScope() === 'vr' || !availCash);
    const avail = heroVR ? availVR : availCash;
    $('#hero-scope').classList.toggle('hidden', !both);
    $$('#hero-scope [data-hs]').forEach(b => b.classList.toggle('on', (b.dataset.hs === 'vr') === heroVR));
    $('#hero').classList.toggle('vr', heroVR);
    let heroV = wealth;
    if (avail) {
      heroV = avail.avail;
      $('#hero-label').textContent = heroVR ? 'Disponível no VR' : 'Disponível para gastar';
      $('#hero-delta').textContent = heroVR && avail.B ? `no cartão · dia a dia hoje: ${avail.B.dayAvail < 0 ? '−' : ''}${fmtShort(Math.abs(avail.B.dayAvail))}` : `de ${fmtShort(avail.free)} ${heroVR ? 'de VR' : 'livres'} no mês`;
      series.length = 0;
      for (const p0 of avail.series) series.push(p0);
    } else {
      $('#hero-label').textContent = vrOnly ? 'Saldo do vale' : 'Saldo em conta';
      $('#hero-delta').textContent = `${wDelta >= 0 ? '▲' : '▼'} ${fmtShort(Math.abs(wDelta))} no período`;
    }
    const [int, cents] = fmt(Math.abs(heroV)).replace('R$', '').trim().split(',');
    $('#hero-value').innerHTML = `<small>${heroV < 0 ? '−R$' : 'R$'}</small>${esc(int)}<span style="opacity:.6;font-size:24px">,${esc(cents || '00')}</span>`;
    $('#hero').classList.toggle('neg', heroV < 0);
    // dinheiro e vale (VR/VA) não se misturam: o cartão mostra só o dinheiro e o vale vem numa linha à parte
    let TM = totals(txs.filter(t => !isVRtx(t))), TV = totals(txs.filter(isVRtx));
    if (heroVR && avail) [TM, TV] = [TV, TM]; // no modo VR, o cartão mostra o VR e o dinheiro vem à parte
    $('#hero-in').textContent = fmtShort(TM.inc);
    $('#hero-out').textContent = fmtShort(TM.out);
    $('#hero-net').textContent = fmtShort(TM.net);
    $('#hero-vr').classList.toggle('hidden', !(TV.inc || TV.out));
    $('#hero-vr').innerHTML = `<b>${heroVR && avail ? 'Dinheiro, à parte' : 'Vale (VR/VA), à parte'}:</b> entrou ${fmtShort(TV.inc)} · gastou ${fmtShort(TV.out)} · sobrou ${fmtShort(TV.net)}`;
    setChart('spark', $('#chart-spark'), {
      type: 'line',
      data: { labels: series.map(p => p.d), datasets: [{ data: series.map(p => p.v), borderColor: 'rgba(255,255,255,0.95)', borderWidth: 2.2, pointRadius: 0, tension: 0.35, fill: true, backgroundColor: fillGrad('#ffffff', 0.28) }] },
      options: { responsive: true, maintainAspectRatio: false, animation: { duration: 800 }, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: { display: false }, y: { display: false } }, events: [] },
    });

    renderAccounts();
    renderStories({ r, txs, T, P, all });

    // categorias (rosca)
    const catTot = {};
    for (const t of txs) if (isSpend(t)) catTot[t.cat] = (catTot[t.cat] || 0) - t.amount;
    const sorted = Object.entries(catTot).sort((a, b) => b[1] - a[1]);
    const top = sorted.slice(0, 6).map(([id, v]) => ({ id, name: (CAT[id] || CAT.outros).name, value: v, color: (CAT[id] || CAT.outros).color }));
    const rest = sorted.slice(6).reduce((s, [, v]) => s + v, 0);
    if (rest > 0) top.push({ id: null, name: 'Outras', value: rest, color: '#3a3f4d' });
    $('#cats-total').textContent = fmtShort(T.out);
    const pickCat = it => { if (it.id) openDrill({ cat: it.id }); else { ui.list = { ...ui.list, type: 'out', cat: '', merchant: null, q: '' }; go('lancamentos'); } };
    donut('cats', $('#chart-cats'), top.length ? top : [{ name: 'Sem gastos', value: 1, color: '#232733' }], { onPick: top.length ? pickCat : null });
    legendList($('#cats-legend'), top, T.out, pickCat);

    // por conta (rosca)
    const accTot = {};
    for (const t of txs) if (isSpend(t)) accTot[t.bank] = (accTot[t.bank] || 0) - t.amount;
    const accItems = Object.entries(accTot).sort((a, b) => b[1] - a[1]).map(([id, v]) => { const b = bankById(id); return { id, name: acctLabel(b) || 'Sem conta', value: v, color: acctColor(b) }; });
    $('#card-accts').classList.toggle('hidden', accItems.length < 2);
    if (accItems.length >= 2) {
      $('#accts-count').textContent = accItems.length;
      const pickAcc = it => openDrill({ bank: it.id });
      donut('accts', $('#chart-accts'), accItems, { onPick: pickAcc, cutout: '64%' });
      legendList($('#accts-legend'), accItems, T.out, pickAcc);
    }

    // fixos x variáveis (pizza)
    const rec = findRecurring(all);
    const recSet = new Set(rec.map(x => x.name));
    let fixed = 0, variable = 0;
    for (const t of txs) if (isSpend(t)) { if (recSet.has(merchant(t.desc))) fixed -= t.amount; else variable -= t.amount; }
    const fv = [{ name: 'Fixos', value: fixed, color: '#9db8ff' }, { name: 'Variáveis', value: variable, color: '#ff9a6b' }];
    donut('fixed', $('#chart-fixed'), fixed + variable ? fv : [{ name: '-', value: 1, color: '#232733' }], { type: 'pie' });
    $('#fixed-legend').innerHTML = fv.map(i => `<li><i style="background:${i.color}"></i>${i.name}<b>${pct((fixed + variable) ? i.value / (fixed + variable) : 0)}</b></li>`).join('');

    // quanto guardou (medidor)
    const rate = TM.inc > 0 ? TM.net / TM.inc : 0;
    const shown = Math.max(0, Math.min(1, rate));
    const A1 = themeAccent(), A2 = themeAccent2();
    const gaugeFill = c => { const { ctx, chartArea } = c.chart; if (!chartArea) return A2; const g = ctx.createLinearGradient(chartArea.left, 0, chartArea.right, 0); g.addColorStop(0, A2); g.addColorStop(1, A1); return g; };
    setChart('gauge', $('#chart-gauge'), {
      type: 'doughnut',
      data: { datasets: [{ data: [shown, 1 - shown], backgroundColor: c => c.dataIndex === 0 ? gaugeFill(c) : '#232733', borderWidth: 0, borderRadius: 10 }] },
      options: { responsive: true, maintainAspectRatio: false, rotation: -90, circumference: 180, cutout: '78%', plugins: { legend: { display: false }, tooltip: { enabled: false } }, events: [] },
    });
    $('#gauge-value').textContent = TM.inc > 0 ? pct(rate) : '—';
    $('#gauge-value').style.color = rate < 0 ? 'var(--out)' : '';
    $('#gauge-note').textContent = TM.inc > 0 ? (TM.net >= 0 ? `${fmtShort(TM.net)} sobraram (sem o VR)` : `${fmtShort(-TM.net)} além do que entrou`) : 'Sem entradas no período';

    // de onde vem (pizza)
    const src = {};
    for (const t of txs) if (t.amount > 0 && !isNeutral(t)) { const k = merchant(t.desc); src[k] = (src[k] || 0) + t.amount; }
    const srcSorted = Object.entries(src).sort((a, b) => b[1] - a[1]);
    const SRC_COLORS = ['#d4fc79', '#5ee49a', '#38d9a9', '#9db8ff', '#c4a8ff'];
    const srcItems = srcSorted.slice(0, 4).map(([k, v], i) => ({ name: k, value: v, color: SRC_COLORS[i] }));
    const srcRest = srcSorted.slice(4).reduce((s, [, v]) => s + v, 0);
    if (srcRest > 0) srcItems.push({ name: 'Outras', value: srcRest, color: '#3a3f4d' });
    $('#card-sources').classList.toggle('hidden', !srcItems.length);
    if (srcItems.length) {
      const pickSrc = it => { if (it.name !== 'Outras') { ui.list = { ...ui.list, merchant: it.name, type: 'in', cat: '', q: '' }; go('lancamentos'); } };
      donut('sources', $('#chart-sources'), srcItems, { type: 'pie', onPick: pickSrc });
      legendList($('#sources-legend'), srcItems, T.inc, pickSrc);
    }

    // entradas e saídas por mês
    const months = r.months === 1 && !r.picked && r.prev ? monthsIn({ from: r.prev.from, to: r.to }) : monthsIn(r);
    const mInc = {}, mOut = {};
    for (const t of all) {
      if (isNeutral(t)) continue;
      const k = t.date.slice(0, 7);
      if (t.amount > 0) mInc[k] = (mInc[k] || 0) + t.amount; else mOut[k] = (mOut[k] || 0) - t.amount;
    }
    const lit = k => !ui.monthPick || ui.monthPick === k;
    setChart('months', $('#chart-months'), {
      type: 'bar',
      data: {
        labels: months.map(monthLabel),
        datasets: [
          { label: 'Entradas', data: months.map(k => mInc[k] || 0), backgroundColor: c => lit(months[c.dataIndex]) ? vGrad('#5ee49a')(c) : 'rgba(94,228,154,0.18)', borderRadius: 8, borderSkipped: false, maxBarThickness: 16, categoryPercentage: 0.62, barPercentage: 0.9 },
          { label: 'Saídas', data: months.map(k => mOut[k] || 0), backgroundColor: c => lit(months[c.dataIndex]) ? vGrad('#ff7a6b')(c) : 'rgba(255,122,107,0.18)', borderRadius: 8, borderSkipped: false, maxBarThickness: 16, categoryPercentage: 0.62, barPercentage: 0.9 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        plugins: { legend: { display: false }, tooltip: { ...tooltip, callbacks: {
          title: it => { const k = months[it[0].dataIndex]; return `${MES_LONGO[+k.slice(5) - 1]} de ${k.slice(0, 4)}`; },
          label: c => `${c.dataset.label}: ${fmt(c.parsed.y)}`,
          footer: it => { const k = months[it[0].dataIndex]; return `Saldo: ${fmt((mInc[k] || 0) - (mOut[k] || 0))}`; } } } },
        scales: axes(),
        onClick: (e, els, chart) => {
          const pts = chart.getElementsAtEventForMode(e, 'index', { intersect: false }, false);
          if (!pts.length) return;
          const k = months[pts[0].index];
          ui.monthPick = ui.monthPick === k ? null : k;
          renderDashboard(); window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      },
    });

    // patrimônio (linha)
    setChart('wealth', $('#chart-wealth'), {
      type: 'line',
      data: { labels: series.map(p => { const d = pd(p.d); return `${d.getDate()} ${MES[d.getMonth()]}`; }), datasets: [{ data: series.map(p => p.v), borderColor: A1, borderWidth: 2.4, pointRadius: 0, pointHoverRadius: 6, pointHoverBackgroundColor: A1, pointHoverBorderColor: '#12141b', pointHoverBorderWidth: 3, tension: 0.3, fill: true, backgroundColor: fillGrad(A2, 0.3) }] },
      options: {
        responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        plugins: { legend: { display: false }, tooltip: { ...tooltip, callbacks: { title: it => dayLabel(series[it[0].dataIndex].d), label: c => fmt(c.parsed.y) } } },
        scales: { ...axes(), x: { ...axes().x, ticks: { maxTicksLimit: 5, maxRotation: 0 } } },
      },
      plugins: [crosshair],
    });

    // categorias mês a mês (barras empilhadas)
    const stackCats = sorted.slice(0, 5).map(([id]) => id);
    const per = {};
    for (const t of all) if (isSpend(t)) { const k = t.date.slice(0, 7); const c = stackCats.includes(t.cat) ? t.cat : '_o'; per[k] ||= {}; per[k][c] = (per[k][c] || 0) - t.amount; }
    const stackSets = [...stackCats, '_o'].map(c => ({
      label: c === '_o' ? 'Outras' : CAT[c].name,
      data: months.map(k => per[k]?.[c] || 0),
      backgroundColor: c === '_o' ? '#3a3f4d' : CAT[c].color,
      borderColor: '#12141b', borderWidth: { top: 2 }, borderSkipped: false, borderRadius: 4, maxBarThickness: 26,
    }));
    $('#stack-legend').innerHTML = stackSets.map(s => `<span><i style="background:${s.backgroundColor}"></i>${esc(s.label)}</span>`).join('');
    setChart('stack', $('#chart-stack'), {
      type: 'bar', data: { labels: months.map(monthLabel), datasets: stackSets },
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        plugins: { legend: { display: false }, tooltip: { ...tooltip, displayColors: true, boxPadding: 4, usePointStyle: true, callbacks: { label: c => ` ${c.dataset.label}: ${fmt(c.parsed.y)}` }, filter: i => i.parsed.y > 0 } },
        scales: { x: { ...axes().x, stacked: true }, y: { ...axes().y, stacked: true } } },
    });

    // dia da semana
    const wk = [0, 0, 0, 0, 0, 0, 0], wkN = [0, 0, 0, 0, 0, 0, 0];
    for (let d = min > r.from ? min : r.from; d <= r.to; d = addDays(d, 1)) wkN[pd(d).getDay()]++;
    for (const t of txs) if (isSpend(t)) wk[pd(t.date).getDay()] -= t.amount;
    const order = [1, 2, 3, 4, 5, 6, 0];
    const avg = order.map(i => wkN[i] ? wk[i] / wkN[i] : 0);
    const maxAvg = Math.max(...avg);
    setChart('week', $('#chart-week'), {
      type: 'bar',
      data: { labels: order.map(i => SEMANA[i]), datasets: [{ data: avg, backgroundColor: c => avg[c.dataIndex] === maxAvg ? vGrad('#ff7a6b', 0.3)(c) : vGrad('#5a6075', 0.3)(c), borderRadius: 10, borderSkipped: false, maxBarThickness: 24 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { ...tooltip, callbacks: { title: it => SEMANA_LONGO[order[it[0].dataIndex]], label: c => `Média: ${fmt(c.parsed.y)} por dia` } } }, scales: axes() },
    });

    // onde mais gasta
    const mer = {};
    for (const t of txs) { if (!isSpend(t)) continue; const k = merchant(t.desc); (mer[k] ||= { v: 0, n: 0, cat: t.cat }).v -= t.amount; mer[k].n++; }
    const topM = Object.entries(mer).sort((a, b) => b[1].v - a[1].v).slice(0, 7);
    const maxM = topM[0]?.[1].v || 1;
    $('#top-merchants').innerHTML = topM.length ? topM.map(([k, m]) => `
      <li data-merchant="${esc(k)}">${tile(m.cat)}<div class="t"><div>${esc(k)}</div><small>${m.n} ${m.n > 1 ? 'vezes' : 'vez'} · média ${fmt(m.v / m.n)}</small><div class="bar"><i style="width:${m.v / maxM * 100}%"></i></div></div><span class="v">${fmt(m.v)}</span></li>`).join('')
      : `<p class="empty-note">Nada por aqui ainda.</p>`;

    // recorrentes
    const recTotal = rec.reduce((s, x) => s + x.avg, 0);
    $('#recurring').innerHTML = rec.length ? rec.slice(0, 8).map(x => `
      <li data-merchant="${esc(x.name)}">${tile(x.cat)}<div class="t"><div>${esc(x.name)}</div><small>todo dia ~${x.day} · há ${x.months} meses</small></div><span class="v">${fmt(x.avg)}</span></li>`).join('')
      + `<li class="total"><span>Total por mês</span><b>${fmt(recTotal)} <span style="color:var(--muted);font-weight:600">· ${fmtShort(recTotal * 12)}/ano</span></b></li>`
      : `<p class="empty-note">Com 2 meses de dados eu encontro as cobranças que se repetem.</p>`;
    $$('#top-merchants li[data-merchant], #recurring li[data-merchant]').forEach(li => li.addEventListener('click', () => {
      ui.list = { ...ui.list, merchant: li.dataset.merchant, q: '', cat: '', type: '', limit: 80 };
      go('lancamentos');
    }));
  }

  // cartão de crédito: só a fatura atual (desde o último pagamento/fechamento; sem isso, desde o dia 1 do mês)
  function cardPaidNow(b) {
    const o = cardOpen(b.id), last = (cardCfg(b.id).paid || []).at(-1);
    return !o.total && last && last.to >= addDays(o.from, -1) ? last : null;
  }
  function cardFaturaHtml(b) {
    const o = cardOpen(b.id), last = (cardCfg(b.id).paid || []).at(-1);
    const paidNow = !o.total && last && last.to >= addDays(o.from, -1);
    return `<div><div class="a-type">${paidNow ? `Fatura paga em ${shortDate(last.at).slice(0, 5)}` : `Fatura desde ${shortDate(o.from).slice(0, 5)}`}</div><div class="a-val">${paidNow ? '✓ Paga' : fmt(o.total)}</div></div>`;
  }
  function renderAccounts() {
    const strip = $('#acct-strip'), showA = showOpt('accts');
    $('#acct-head').classList.toggle('hidden', !showA); strip.classList.toggle('hidden', !showA);
    if (!showA) { strip.innerHTML = ''; return; }
    const cards = db.banks.map(b => {
      const now = bankNow(b);
      const isCard = b.type === 'credito';
      const c = acctColor(b);
      return `<button class="acct ${ui.bank && ui.bank !== b.id ? 'dim' : ''} ${ui.bank === b.id ? 'sel' : ''}" data-bank="${b.id}" style="background:linear-gradient(140deg, ${c}, ${shade(c, .55)})">
        <div class="a-top">${mono(b)}<div style="min-width:0"><div class="a-name">${esc(b.name)}</div><div class="a-type">${TYPES[b.type]?.name || ''}</div></div></div>
        ${isCard ? cardFaturaHtml(b) : `<div><div class="a-type">Saldo</div><div class="a-val">${fmt(now)}</div></div>`}</button>`;
    }).join('');
    strip.innerHTML = `<button class="acct all ${ui.bank ? 'dim' : 'sel'}" data-bank="">
      <div class="a-top"><span class="mono" style="background:var(--bg-4)">${svg('dots')}</span><div class="a-name">Todas</div></div>
      <div><div class="a-type">${db.banks.length} conta${db.banks.length === 1 ? '' : 's'}</div><div class="a-val">Visão geral</div></div></button>` + cards;
    strip.querySelectorAll('.acct').forEach(el => el.addEventListener('click', () => {
      if (!el.dataset.bank) { ui.bank = ''; renderDashboard(); return; }
      openAcctInfo(el.dataset.bank);
    }));
    $('#acct-note').textContent = ui.bank ? `Mostrando só ${acctLabel(bankById(ui.bank))}` : 'Toque para ver e editar';
  }

  function findRecurring(all) {
    const g = {};
    for (const t of all) { if (!isSpend(t)) continue; (g[merchant(t.desc)] ||= []).push(t); }
    const out = [];
    for (const [name, list] of Object.entries(g)) {
      const byMonth = {};
      list.forEach(t => { (byMonth[t.date.slice(0, 7)] ||= []).push(t); });
      const ms = Object.keys(byMonth).sort();
      if (ms.length < 2 || list.length > ms.length * 1.5) continue;
      const vals = ms.map(m => -byMonth[m].reduce((s, t) => s + t.amount, 0));
      if (Math.max(...vals) / Math.min(...vals) > 1.3) continue;
      let streak = 1;
      for (let i = ms.length - 1; i > 0; i--) {
        const [y1, m1] = ms[i - 1].split('-').map(Number), [y2, m2] = ms[i].split('-').map(Number);
        if ((y2 * 12 + m2) - (y1 * 12 + m1) === 1) streak++; else break;
      }
      if (streak < 2) continue;
      const days = list.map(t => +t.date.slice(8)).sort((a, b) => a - b);
      out.push({ name, cat: list[0].cat, months: streak, avg: vals.slice(-streak).reduce((s, v) => s + v, 0) / streak, day: days[Math.floor(days.length / 2)] });
    }
    return out.sort((a, b) => b.avg - a.avg);
  }

  function renderStories({ r, txs, T, P, all }) {
    const s = [];
    const catTot = {};
    for (const t of txs) if (isSpend(t)) catTot[t.cat] = (catTot[t.cat] || 0) - t.amount;
    const topCat = Object.entries(catTot).sort((a, b) => b[1] - a[1])[0];
    if (topCat) s.push(['g1', 'Maior categoria', CAT[topCat[0]].name, `${fmt(topCat[1])} · ${pct(topCat[1] / T.out)} de tudo que saiu`]);
    if (T.out > 0) {
      const { min } = dataBounds(all);
      const days = Math.max(1, daysBetween(min > r.from ? min : r.from, r.to));
      s.push(['g2', 'Gasto médio', `${fmt(T.out / days)}/dia`, `Cerca de ${fmtShort(T.out / days * 30)} por mês`]);
    }
    if (P && P.out > 0 && T.out > 0) {
      const ch = (T.out - P.out) / P.out;
      if (Math.abs(ch) >= 0.03) s.push([ch > 0 ? 'g5' : 'g6', 'Comparado ao período anterior', `${ch > 0 ? '+' : '−'}${pct(Math.abs(ch))}`, `Você gastou ${ch > 0 ? 'mais' : 'menos'}: ${fmtShort(P.out)} → ${fmtShort(T.out)}`]);
    }
    const big = txs.filter(isSpend).sort((a, b) => a.amount - b.amount)[0];
    if (big) s.push(['g3', 'Maior gasto', fmt(-big.amount), `${merchant(big.desc)} · ${shortDate(big.date)}`]);
    const vrAcc = db.banks.filter(b => b.type === 'vr' || b.type === 'va').map(b => b.id);
    const vr = txs.filter(t => vrAcc.includes(t.bank) && isSpend(t));
    if (vr.length) s.push(['g6', 'Vale-refeição e alimentação', fmt(-vr.reduce((a, t) => a + t.amount, 0)), `gastos em ${vr.length} compras com o benefício`]);
    const delivery = txs.filter(t => isSpend(t) && /ifood|rappi|delivery|ze delivery/.test(norm(t.desc)));
    if (delivery.length >= 3) s.push(['g5', 'Delivery', `${delivery.length} pedidos`, `${fmt(-delivery.reduce((a, t) => a + t.amount, 0))} no período`]);
    const fees = txs.filter(t => t.cat === 'taxas').reduce((a, t) => a - t.amount, 0);
    if (fees > 0) s.push(['g4', 'Tarifas e juros', fmt(fees), 'pagos ao banco neste período']);
    $('#stories').innerHTML = s.map(([g, k, b, p]) => `<div class="story ${g}"><span class="kick">${esc(k)}</span><div><div class="big">${esc(b)}</div><p>${esc(p)}</p></div></div>`).join('')
      || `<div class="story g2"><span class="kick">Dica</span><div><div class="big">Comece</div><p>Registre gastos ou importe um extrato.</p></div></div>`;
  }

  /* =================== período (sheet) =================== */
  function openPeriod() {
    $$('#period-list button').forEach(b => b.classList.toggle('on', !ui.monthPick && b.dataset.period === ui.period));
    $('#period-sheet').classList.remove('hidden'); $('#period-backdrop').classList.remove('hidden');
  }
  const closePeriod = () => { $('#period-sheet').classList.add('hidden'); $('#period-backdrop').classList.add('hidden'); };
  $('#period-btn').addEventListener('click', openPeriod);
  $('#period-backdrop').addEventListener('click', closePeriod);
  $('#period-list').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    ui.period = b.dataset.period; ui.monthPick = null;
    try { localStorage.setItem(STORE_KEY + ':period', ui.period); } catch (err) { /* */ }
    closePeriod(); renderDashboard();
  });

  /* =================== detalhe =================== */
  function openDrill({ cat, bank }) {
    const r = getRange();
    const base = (bank ? active().filter(t => t.bank === bank) : scoped()).filter(t => isSpend(t) && (!cat || t.cat === cat));
    const list = base.filter(t => inRange(t, r)).sort((a, b) => (b.date + (b.time || '')).localeCompare(a.date + (a.time || '')));
    const total = -list.reduce((s, t) => s + t.amount, 0);
    const T = totals(scoped().filter(t => inRange(t, r)));
    const b = bankById(bank);
    const color = cat ? CAT[cat].color : acctColor(b);
    $('#drill-icon').outerHTML = cat ? tile(cat, 'big', 'drill-icon') : mono(b, 'tile big', 'drill-icon');
    $('#drill-title').textContent = cat ? CAT[cat].name : acctLabel(b);
    $('#drill-sub').textContent = `${fmt(total)} · ${pct(T.out ? total / T.out : 0)} dos gastos · ${list.length} ${list.length === 1 ? 'lançamento' : 'lançamentos'}`;
    const months = monthsIn(r.months === 1 && !r.picked && r.prev ? { from: r.prev.from, to: r.to } : r);
    const per = {}; base.forEach(t => { const k = t.date.slice(0, 7); per[k] = (per[k] || 0) - t.amount; });
    $('#drill-sheet').classList.remove('hidden'); $('#drill-backdrop').classList.remove('hidden');
    setChart('drill', $('#chart-drill'), {
      type: 'bar', data: { labels: months.map(monthLabel), datasets: [{ data: months.map(k => per[k] || 0), backgroundColor: vGrad(color, 0.25), borderRadius: 10, borderSkipped: false, maxBarThickness: 26 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { ...tooltip, callbacks: { label: c => fmt(c.parsed.y) } } }, scales: axes() },
    });
    $('#drill-list').innerHTML = txRows(list.slice(0, 80));
    bindTxRows($('#drill-list'));
  }
  const closeDrill = () => { $('#drill-sheet').classList.add('hidden'); $('#drill-backdrop').classList.add('hidden'); };
  $('#drill-close').addEventListener('click', closeDrill);
  $('#drill-backdrop').addEventListener('click', closeDrill);

  /* =================== extrato =================== */
  function txRows(list, grouped) {
    let html = '', last = null;
    const dayTot = {};
    if (grouped) list.forEach(t => { dayTot[t.date] = r2((dayTot[t.date] || 0) + (isNeutral(t) || t.off || isCovered(t) ? 0 : t.amount)); });
    for (const t of list) {
      if (grouped && t.date !== last) { last = t.date; html += `<div class="day-head"><span>${dayLabel(t.date)}</span><span>${fmt(dayTot[t.date])}</span></div>`; }
      const c = CAT[t.cat] || CAT.outros; const b = bankById(t.bank);
      const cov = isCovered(t);
      html += `<div class="tx ${t.off ? 'off' : ''} ${t.virtual ? 'auto' : ''} ${cov ? 'covered' : ''} ${sel.ids.has(t.id) ? 'sel' : ''}" data-id="${t.id}" role="button" tabindex="0"><span class="check">${svg('ok')}</span>${tile(t.cat)}
        <div class="t"><div class="d">${t.off ? '<span class="off-tag">desligado</span>' : ''}${t.virtual ? `<span class="auto-tag">${t.parc ? 'parcela' : t.sub ? 'assinatura' : 'automática'}</span>` : ''}${t.source === 'notif' ? '<span class="auto-tag notif">notificação</span>' : ''}${t.source === 'ajuste' ? '<span class="auto-tag adj">ajuste</span>' : ''}${esc(t.desc)}</div><div class="m">${cov ? 'já descontada do salário · ' : ''}${t.fix ? `${fmt(t.gross)} − ${fmt(t.fix)} de parcelas e assinaturas · ` : ''}${grouped ? '' : shortDate(t.date) + ' · '}${t.time ? t.time + ' · ' : ''}${t.items?.length ? `${t.items.length} ${t.items.length === 1 ? 'item' : 'itens'} · ` : ''}${t.note ? 'anotação · ' : ''}${t.photos?.length ? '📷 · ' : ''}${esc(c.name)}${t.method && methodById(t.method) ? ' · ' + esc(methodById(t.method).name) + (b ? ' ' + esc(b.name) : '') : b ? ' · ' + esc(acctLabel(b)) : ''}</div></div>
        <span class="a ${t.amount > 0 ? 'in' : ''}">${t.amount > 0 ? '+' : '−'} ${fmt(Math.abs(t.amount))}</span></div>`;
    }
    return html || `<p class="empty-note" style="padding:20px 4px">Nenhum lançamento encontrado.</p>`;
  }
  function bindTxRows(root, selectable) {
    root.dataset.sel = selectable ? '1' : '';
    if (root.dataset.bound) return;
    root.dataset.bound = '1';
    let timer = null, x0 = 0, y0 = 0, t0 = 0, longFired = false, holdEl = null, moved = false;
    const cancel = () => { clearTimeout(timer); timer = null; };
    const rowOf = e => e.target.closest('.tx');
    const canSelect = el => root.dataset.sel && !el.dataset.id.startsWith('inc:') && !el.dataset.id.startsWith('parc:') && !el.dataset.id.startsWith('sub:');
    // pressionar e segurar: entra no modo de seleção (marca o item; os próximos toques marcam/desmarcam outros)
    const fireLong = el => {
      if (longFired || !el || !canSelect(el)) return;
      cancel(); longFired = true;
      if (navigator.vibrate) navigator.vibrate(25);
      if (sel.on) { if (!sel.ids.has(el.dataset.id)) toggleSel(el.dataset.id); } else startSelect(el.dataset.id);
    };
    root.addEventListener('pointerdown', e => {
      const el = rowOf(e); if (!el || !canSelect(el)) return;
      longFired = false; moved = false; x0 = e.clientX; y0 = e.clientY; t0 = Date.now(); holdEl = el;
      cancel();
      timer = setTimeout(() => fireLong(holdEl), 380);
    });
    root.addEventListener('pointermove', e => { if (timer && Math.hypot(e.clientX - x0, e.clientY - y0) > 12) { moved = true; cancel(); } }, { passive: true });
    root.addEventListener('pointerup', cancel);
    root.addEventListener('pointerleave', cancel);
    // no Android o próprio sistema "pega" o toque longo e cancela o toque: se o dedo ficou parado segurando, vale como toque longo
    root.addEventListener('pointercancel', () => { if (timer && !moved && Date.now() - t0 > 250) fireLong(holdEl); else cancel(); });
    // o sinal de "toque longo" do celular também entra na seleção (e não abre menu nem seleção de texto)
    root.addEventListener('contextmenu', e => { const el = rowOf(e); if (!el) return; e.preventDefault(); if (!moved) fireLong(el); });
    root.addEventListener('click', e => {
      const el = rowOf(e); if (!el) return;
      if (longFired) { longFired = false; return; }
      if (el.dataset.id.startsWith('sub:')) { if (!sel.on) openSub(subs().find(x => x.id === el.dataset.id.split(':')[1])); return; }
      if (el.dataset.id.startsWith('parc:')) { if (!sel.on) openParc(parcs().find(p => p.id === el.dataset.id.split(':')[1])); return; }
      if (el.dataset.id.startsWith('inc:')) { if (!sel.on) { const sid = el.dataset.id.split(':')[1]; if (sid === '__inv') go('invest'); else openInc(incomes().find(s => s.id === sid)); } return; }
      if (root.dataset.sel && sel.on) { toggleSel(el.dataset.id); return; }
      closeDrill(); openTxInfo(el.dataset.id);
    });
  }

  /* ---------- seleção de vários lançamentos ---------- */
  const sel = { on: false, ids: new Set(), visible: [] };
  function startSelect(id) {
    sel.on = true;
    if (id) sel.ids.add(id);
    syncSel();
  }
  function toggleSel(id) {
    if (sel.ids.has(id)) sel.ids.delete(id); else sel.ids.add(id);
    syncSel();
  }
  function endSelect() {
    sel.on = false; sel.ids.clear();
    syncSel();
  }
  function syncSel() {
    document.body.classList.toggle('selecting', sel.on);
    $('#selbar').classList.toggle('hidden', !sel.on);
    $$('#tx-list .tx').forEach(el => el.classList.toggle('sel', sel.ids.has(el.dataset.id)));
    const n = sel.ids.size;
    const chosen = db.txs.filter(t => sel.ids.has(t.id));
    $('#sel-count').textContent = n ? `${n} selecionado${n > 1 ? 's' : ''}` : 'Toque para selecionar';
    const sum = chosen.filter(t => !t.off).reduce((s, t) => s + t.amount, 0);
    $('#sel-sum').textContent = n ? `soma ${fmt(sum)}` : '';
    const allOff = n && chosen.every(t => t.off);
    $('#sel-off span').textContent = allOff ? 'Ligar' : 'Desligar';
    $('#sel-all').textContent = sel.visible.length && sel.visible.every(id => sel.ids.has(id)) ? 'Limpar' : 'Todos';
    ['#sel-off', '#sel-update', '#sel-del'].forEach(k => { $(k).disabled = !n; });
    $('#sel-edit').disabled = n !== 1;
  }
  $('#sel-close').addEventListener('click', endSelect);
  $('#select-btn').addEventListener('click', () => startSelect());
  $('#sel-all').addEventListener('click', () => {
    const all = sel.visible.every(id => sel.ids.has(id));
    sel.visible.forEach(id => all ? sel.ids.delete(id) : sel.ids.add(id));
    syncSel();
  });
  $('#sel-off').addEventListener('click', () => {
    const chosen = db.txs.filter(t => sel.ids.has(t.id));
    const turnOn = chosen.every(t => t.off);
    chosen.forEach(t => { if (turnOn) delete t.off; else t.off = true; });
    save(); toast(`${chosen.length} lançamento${chosen.length > 1 ? 's' : ''} ${turnOn ? 'ligado' : 'desligado'}${chosen.length > 1 ? 's' : ''}`);
    endSelect(); renderList();
  });
  $('#sel-edit').addEventListener('click', () => {
    const t = db.txs.find(x => sel.ids.has(x.id));
    endSelect(); if (t) openTxSheet(t);
  });
  $('#sel-del').addEventListener('click', async () => {
    const n = sel.ids.size;
    if (!(await ask({ title: `Excluir ${n} lançamento${n > 1 ? 's' : ''}?`, text: 'Não dá para desfazer. Se quiser só tirar das contas, use “Desligar”.', ok: 'Excluir', danger: true }))) return;
    db.txs = db.txs.filter(t => !sel.ids.has(t.id));
    save(); toast(`${n} lançamento${n > 1 ? 's' : ''} excluído${n > 1 ? 's' : ''}`);
    endSelect(); renderList();
  });
  // atualizar em lote: categoria, conta ou inverter entrada/saída
  function openBulk() {
    const n = sel.ids.size;
    $('#bulk-title').textContent = `Atualizar ${n} lançamento${n > 1 ? 's' : ''}`;
    $('#bulk-cats').innerHTML = CATS.map(c => `<button type="button" class="pick" data-cat="${c.id}">${tile(c.id)}${c.name}</button>`).join('');
    const srcs = pocketSources();
    $('#bulk-pockets-lbl').classList.toggle('hidden', !srcs.length);
    $('#bulk-pockets').innerHTML = srcs.map(s => `<button type="button" class="pick" data-pocket="${s.id}">${incTile(s.type)}${esc(s.name)}</button>`).join('');
    $('#bulk-accts').innerHTML = db.banks.map(b => `<button type="button" class="pick" data-bank="${b.id}">${mono(b)}${esc(acctLabel(b))}</button>`).join('');
    $('#bulk-sheet').classList.remove('hidden'); $('#bulk-backdrop').classList.remove('hidden');
  }
  const closeBulk = () => { $('#bulk-sheet').classList.add('hidden'); $('#bulk-backdrop').classList.add('hidden'); };
  function applyBulk(fn, msg) {
    const chosen = db.txs.filter(t => sel.ids.has(t.id));
    chosen.forEach(fn);
    save(); closeBulk(); toast(`${msg} em ${chosen.length} lançamento${chosen.length > 1 ? 's' : ''}`);
    endSelect(); renderList();
  }
  $('#sel-update').addEventListener('click', openBulk);
  $('#bulk-backdrop').addEventListener('click', closeBulk);
  $('#bulk-close').addEventListener('click', closeBulk);
  $('#bulk-cats').addEventListener('click', e => { const b = e.target.closest('button'); if (b) applyBulk(t => { t.cat = b.dataset.cat; }, `Categoria “${CAT[b.dataset.cat].name}” aplicada`); });
  $('#bulk-pockets').addEventListener('click', e => { const b = e.target.closest('button'); if (b) applyBulk(t => { t.pocket = b.dataset.pocket; }, `Saldo “${incomes().find(s => s.id === b.dataset.pocket)?.name}” aplicado`); });
  $('#bulk-accts').addEventListener('click', e => { const b = e.target.closest('button'); if (b) applyBulk(t => { t.bank = b.dataset.bank; }, `Conta “${acctLabel(bankById(b.dataset.bank))}” aplicada`); });
  $('#bulk-flip').addEventListener('click', () => applyBulk(t => { t.amount = -t.amount; }, 'Entrada e saída invertidas'));
  $('#bulk-date').addEventListener('change', e => { const v = e.target.value; e.target.value = ''; syncFieldBtns(); if (v) applyBulk(t => { t.date = v; }, 'Data alterada'); });
  function renderList() {
    const L = ui.list;
    const chip = (key, val, label, extra = '') => `<button class="chip ${L[key] === val ? 'on' : ''}" data-k="${key}" data-v="${esc(val)}">${extra}${esc(label)}</button>`;
    $('#list-chips').innerHTML = (L.merchant ? `<button class="chip on" data-k="merchant" data-v="">${esc(L.merchant)} ✕</button>` : '')
      + chip('type', '', 'Tudo') + chip('type', 'out', 'Saídas') + chip('type', 'in', 'Entradas')
      + db.banks.map(b => chip('bank', b.id, acctLabel(b), `<i style="background:${acctColor(b)}"></i>`)).join('');
    $('#list-cats').innerHTML = chip('cat', '', 'Todas as categorias') + CATS.filter(c => db.txs.some(t => t.cat === c.id)).map(c => chip('cat', c.id, c.name, `<i style="background:${c.color}"></i>`)).join('');
    $$('#list-chips .chip, #list-cats .chip').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.k, v = b.dataset.v;
      if (k === 'merchant') L.merchant = null; else L[k] = (L[k] === v && v !== '') ? '' : v;
      L.limit = 80; renderList();
    }));
    $('#search').value = L.q;
    const q = norm(L.q);
    const list = db.txs.concat(virtualIncome(), virtualParcels(), virtualSubs()).filter(t =>
      (!L.bank || t.bank === L.bank) && (!L.cat || t.cat === L.cat) &&
      (!L.type || (L.type === 'in' ? t.amount > 0 : t.amount < 0)) &&
      (!L.merchant || merchant(t.desc) === L.merchant) &&
      (!q || norm(t.desc).includes(q) || norm(t.note).includes(q) || (t.items || []).some(it => norm(it.name).includes(q)) || norm(CAT[t.cat]?.name).includes(q) || String(Math.abs(t.amount)).includes(q.replace(',', '.')))
    ).sort((a, b) => (b.date + (b.time || '')).localeCompare(a.date + (a.time || '')));
    const T = totals(list);
    $('#list-summary').innerHTML = `<div><small>Entradas</small><b style="color:var(--in)">${fmt(T.inc)}</b></div><div><small>Saídas</small><b style="color:var(--out)">${fmt(T.out)}</b></div>`;
    const box = $('#tx-list');
    box.innerHTML = txRows(list.slice(0, L.limit), true) + (list.length > L.limit ? `<button class="ghost load-more" id="load-more">Mostrar mais (${list.length - L.limit})</button>` : '');
    sel.visible = list.slice(0, L.limit).filter(t => !t.virtual).map(t => t.id);
    bindTxRows(box, true);
    if (sel.on) syncSel();
    const offN = list.filter(t => t.off).length;
    $('#off-note').textContent = offN ? `${offN} desligado${offN > 1 ? 's' : ''} (fora das contas)` : '';
    $('#load-more')?.addEventListener('click', () => { L.limit += 200; renderList(); });
  }
  let searchT;
  $('#search').addEventListener('input', e => { clearTimeout(searchT); searchT = setTimeout(() => { ui.list.q = e.target.value; ui.list.limit = 80; renderList(); }, 150); });

  /* =================== novo lançamento (teclado próprio) =================== */
  const sheet = { editing: null, type: 'out', cat: null, catTouched: false, autoWhen: true, amt: '', bank: null, pocket: null, method: null, items: [] };
  // ---------- itens do lançamento (nome + valor de cada um; o total vira o valor) ----------
  const money2 = v => (Math.round(v * 100) / 100).toFixed(2).replace('.', ',').replace(/,00$/, '');
  const itemsSum = () => sheet.items.reduce((a, it) => { const v = Parsers.parseAmount(it.v); return a + (isFinite(v) ? Math.abs(v) : 0); }, 0);
  function renderItems(focusLast) {
    const has = sheet.items.length > 0;
    $('#items-list').innerHTML = sheet.items.map((it, i) => `
      <div class="item-row" data-i="${i}">
        <input class="it-name" placeholder="Item ${i + 1} (ex.: arroz)" value="${esc(it.name)}" maxlength="60" aria-label="Nome do item ${i + 1}">
        <input class="it-val" inputmode="decimal" placeholder="0,00" value="${esc(it.v)}" aria-label="Valor do item ${i + 1}">
        <button type="button" class="it-rm" aria-label="Remover item ${i + 1}">×</button>
      </div>`).join('');
    $('#items-add').textContent = has ? '+ Item' : '+ Itens';
    $('#items-box').classList.toggle('hidden', !has);
    $('#keypad').classList.toggle('hidden', has);
    syncItemsTotal();
    if (focusLast) setTimeout(() => $('#items-list .item-row:last-child .it-name')?.focus(), 30);
  }
  function syncItemsTotal() {
    const has = sheet.items.length > 0;
    $('#items-total').classList.toggle('hidden', !has);
    if (!has) return;
    const sum = itemsSum();
    sheet.amt = sum ? money2(sum) : '';
    syncAmount();
    $('#items-total').innerHTML = `<span>${sheet.items.length} ${sheet.items.length === 1 ? 'item' : 'itens'}</span><b>Total ${fmt(sum)}</b>`;
  }
  $('#items-add').addEventListener('click', () => {
    // ao começar a detalhar, o valor já digitado vira o primeiro item
    if (!sheet.items.length && sheet.amt) sheet.items.push({ name: $('#tx-desc').value.trim(), v: sheet.amt });
    sheet.items.push({ name: '', v: '' });
    renderItems(true);
  });
  $('#items-list').addEventListener('input', e => {
    const row = e.target.closest('.item-row'); if (!row) return;
    const it = sheet.items[+row.dataset.i];
    if (e.target.classList.contains('it-name')) it.name = e.target.value; else { it.v = e.target.value; syncItemsTotal(); }
  });
  $('#items-list').addEventListener('click', e => {
    const b = e.target.closest('.it-rm'); if (!b) return;
    sheet.items.splice(+b.closest('.item-row').dataset.i, 1);
    if (!sheet.items.length) sheet.amt = '';
    renderItems(); syncAmount();
  });
  const PAY_KEY = () => spaceKey(spaces.active) + ':pay';
  const lastPay = () => { try { return JSON.parse(localStorage.getItem(PAY_KEY())) || {}; } catch (e) { return {}; } };
  // escolhe um banco válido para a forma de pagamento (o último usado com ela, se houver)
  function fitBank() {
    const m = methodById(sheet.method);
    if (!m?.bank) { sheet.bank = null; return; }
    const list = banksFor(m);
    if (list.some(b => b.id === sheet.bank)) return;
    const remembered = lastPay().banks?.[m.id];
    sheet.bank = list.find(b => b.id === remembered)?.id || list[0]?.id || (m.bank === 'dinheiro' ? '__new' : null);
  }
  // o valor é digitado com o teclado do próprio celular (numérico)
  function syncAmount() {
    const inp = $('#amount-input'), has = sheet.items.length > 0;
    inp.readOnly = has;
    if (document.activeElement !== inp || has) inp.value = sheet.amt || '';
    fitAmount();
    $('#amount-text').textContent = amountText();
  }
  // o campo cresce junto com o número, para o "R$" ficar colado no valor
  let amtMeter = null;
  const fitAmount = () => {
    const inp = $('#amount-input'), cs = getComputedStyle(inp);
    if (!amtMeter) { amtMeter = document.createElement('span'); amtMeter.setAttribute('aria-hidden', 'true'); amtMeter.style.cssText = 'position:absolute;left:-9999px;top:0;white-space:pre;visibility:hidden'; document.body.append(amtMeter); }
    for (const k of ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'fontVariantNumeric']) amtMeter.style[k] = cs[k];
    amtMeter.textContent = inp.value || inp.placeholder || '0';
    inp.style.width = `${Math.ceil(amtMeter.getBoundingClientRect().width) + 6}px`;
  };
  $('#amount-input').addEventListener('input', e => {
    let v = e.target.value.replace(/\./g, ',').replace(/[^\d,]/g, '');
    const i = v.indexOf(','); if (i >= 0) v = v.slice(0, i + 1) + v.slice(i + 1).replace(/,/g, '').slice(0, 2);
    v = v.replace(/^0+(?=\d)/, '');
    if (v.split(',')[0].length > 9) v = v.slice(0, 9) + (i >= 0 ? v.slice(v.indexOf(',')) : '');
    if (v !== e.target.value) e.target.value = v;
    sheet.amt = v; fitAmount();
  });
  $('#amount-input').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#tx-desc').focus(); } });
  function amountText() {
    if (!sheet.amt) return '0';
    const [i, d] = sheet.amt.split(',');
    const int = (+i || 0).toLocaleString('pt-BR');
    return d !== undefined ? `${int},${d}` : int;
  }
  function openTxSheet(tx, type) {
    closeDrill(); closePeriod();
    sheet.editing = tx || null;
    sheet.type = tx ? (tx.amount > 0 ? 'in' : 'out') : (type || 'out');
    sheet.cat = tx ? tx.cat : null;
    sheet.catTouched = !!tx;
    sheet.autoWhen = !tx;
    sheet.amt = tx ? Math.abs(tx.amount).toFixed(2).replace('.', ',').replace(/,00$/, '') : '';
    let last = null;
    try { last = localStorage.getItem(spaceKey(spaces.active) + ':lastBank'); } catch (e) { /* */ }
    // null = automático (pelo banco); '' = a pessoa escolheu “Nenhum”
    sheet.pocket = tx ? (tx.pocket === 'none' ? '' : tx.pocket || null) : null;
    sheet.bank = tx ? tx.bank : (bankById(last) ? last : (db.banks.find(b => b.type !== 'credito')?.id || db.banks[0]?.id || null));
    const enabled = enabledMethods();
    sheet.method = tx ? (tx.method || methodFromBank(bankById(tx.bank)) || enabled[0]?.id) : (enabled.some(m => m.id === lastPay().method) ? lastPay().method : enabled[0]?.id);
    if (!tx) { sheet.bank = null; fitBank(); }
    $('#tx-desc').value = tx ? tx.desc : '';
    kpShow(true);
    sheet.items = (tx?.items || []).map(it => ({ name: it.name || '', v: money2(Math.abs(it.v || 0)) }));
    renderItems();
    sheetPhotos = [...(tx?.photos || [])]; renderSheetPhotos();
    $('#tx-date').value = tx ? tx.date : todayStr();
    $('#tx-time').value = tx ? (tx.time || '') : nowTime();
    syncFieldBtns();
    $('#when-inputs').classList.add('hidden');
    $('#tx-delete').classList.toggle('hidden', !tx);
    $('#tx-off').classList.toggle('hidden', !tx);
    $('#tx-off').textContent = tx?.off ? 'Ligar' : 'Desligar';
    syncSheet();
    $('#tx-sheet').classList.remove('hidden'); $('#sheet-backdrop').classList.remove('hidden');
    // lançamento novo: o teclado numérico do celular já abre no valor
    if (!tx) { const inp = $('#amount-input'); inp.focus({ preventScroll: true }); try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) { /* */ } }
  }
  function syncSheet() {
    const f = $('#tx-sheet');
    f.classList.toggle('is-in', sheet.type === 'in'); f.classList.toggle('is-out', sheet.type === 'out');
    $$('#tx-sheet .seg button').forEach(b => b.classList.toggle('active', b.dataset.type === sheet.type));
    syncAmount();
    const acctType = bankById(sheet.bank)?.type;
    if (!sheet.catTouched) {
      const d = $('#tx-desc').value;
      sheet.cat = d.trim() ? guessCat(d, sheet.type === 'in' ? 1 : -1, acctType) : (sheet.type === 'in' ? (acctType === 'vr' || acctType === 'va' ? 'beneficios' : 'receitas') : null);
    }
    const opts = CATS.filter(c => sheet.type === 'in' ? (c.income || c.neutral || c.id === 'pessoas') : !c.income);
    if (sheet.cat) opts.sort((a, b) => (b.id === sheet.cat) - (a.id === sheet.cat));
    $('#cat-picker').innerHTML = opts.map(c => `<button type="button" class="pick ${sheet.cat === c.id ? 'on' : ''}" data-cat="${c.id}">${tile(c.id)}${c.name}</button>`).join('');
    // como pagou → de qual banco/cartão
    const methods = enabledMethods();
    if (sheet.method && !methods.some(m => m.id === sheet.method) && methodById(sheet.method)) methods.push(methodById(sheet.method));
    $('#method-lbl').textContent = sheet.type === 'in' ? 'Como você recebeu?' : 'Como você pagou?';
    $('#method-picker').innerHTML = methods.map(m => `<button type="button" class="pick ${sheet.method === m.id ? 'on' : ''}" data-method="${m.id}"><span class="tile" style="background:var(--bg-4);color:var(--text-2)">${svg(m.ic)}</span>${esc(m.name)}</button>`).join('')
      + `<button type="button" class="pick add" data-method="__manage">+ Formas</button>`;
    const m = methodById(sheet.method);
    const showBank = !!m?.bank;
    $('#bank-lbl').classList.toggle('hidden', !showBank);
    $('#acct-picker').classList.toggle('hidden', !showBank);
    if (showBank) {
      $('#bank-lbl').textContent = sheet.type === 'in' && m.bank === 'conta' ? 'Em qual banco?' : BANK_ASK[m.bank];
      let list = banksFor(m);
      if (!list.length && m.bank === 'dinheiro') list = [{ id: '__new', name: 'Carteira', inst: 'carteira', type: 'dinheiro' }];
      $('#acct-picker').innerHTML = list.map(b => `<button type="button" class="pick ${sheet.bank === b.id ? 'on' : ''}" data-bank="${b.id}">${mono(b)}${esc(b.name)}</button>`).join('')
        + (list.length ? '' : `<span class="pick-hint">Nenhum cadastrado ainda (opcional)</span>`)
        + `<button type="button" class="pick add" data-bank="__add">+ ${m.bank === 'credito' ? 'Novo cartão' : m.bank === 'vr' || m.bank === 'va' ? 'Novo vale' : m.bank === 'dinheiro' ? 'Outra carteira' : 'Novo banco'}</button>`;
    }
    const srcs = pocketSources();
    $('#pocket-pick').classList.toggle('hidden', !srcs.length);
    if (srcs.length) {
      const auto = pocketOf({ bank: sheet.bank, amount: -1 }, srcs);
      const cur = sheet.pocket === '' ? '' : (sheet.pocket || auto);
      $('#pocket-pick-lbl').textContent = sheet.type === 'in' ? 'Entra no saldo' : 'Sai do saldo';
      $('#pocket-picker').innerHTML = (sheet.type === 'in' ? `<button type="button" class="pick ${!cur ? 'on' : ''}" data-pocket="">Nenhum</button>` : '') +
        srcs.map(s => `<button type="button" class="pick ${cur === s.id ? 'on' : ''}" data-pocket="${s.id}">${incTile(s.type)}${esc(s.name)}</button>`).join('');
    }
    updateWhen();
  }
  function updateWhen() {
    const d = $('#tx-date').value, t = $('#tx-time').value;
    const pk = sheet.pocket ? incomeSources().find(x => x.id === sheet.pocket)?.name : '';
    $('#tx-more-sum').textContent = (sheet.autoWhen ? `hoje, ${nowTime()}` : `${d ? shortDate(d) : ''}${t ? ' ' + t : ''}`) + (pk ? ` · saldo ${pk}` : '');
    $('#when-text').textContent = sheet.autoWhen ? `Hoje, ${nowTime()} · anotado automaticamente` : `${d ? dayLabel(d) : ''}${t ? ', ' + t : ''}`;
  }
  // o teclado do valor fica preso embaixo da janela; some enquanto o teclado do celular estiver aberto
  const kpShow = () => {};
  $('#tx-sheet').addEventListener('focusin', e => { if (e.target.matches('input, textarea')) kpShow(false); });
  // saiu do campo (fechou o teclado do celular): o teclado do valor volta sozinho
  $('#tx-sheet').addEventListener('focusout', () => setTimeout(() => { if (!$('#tx-sheet').contains(document.activeElement) || !document.activeElement.matches('input, textarea')) kpShow(true); }, 60));
  $('#tx-desc').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } });
  $('#amount-display').addEventListener('click', () => { if (!sheet.items.length) $('#amount-input').focus(); });
  $('#kp-show').addEventListener('click', () => { document.activeElement?.blur?.(); kpShow(true); });
  $('#keypad').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (navigator.vibrate) navigator.vibrate(8);
    const k = b.dataset.k === 'back' ? 'back' : b.textContent.trim();
    let a = sheet.amt;
    if (k === 'back') a = a.slice(0, -1);
    else if (k === ',') { if (!a.includes(',')) a = (a || '0') + ','; }
    else {
      const [i, d] = a.split(',');
      if (d !== undefined) { if (d.length < 2) a += k; }
      else if ((i || '').replace(/^0+/, '').length < 9) a = (a === '0' ? '' : a) + k;
    }
    sheet.amt = a;
    syncAmount();
  });
  $('#tx-sheet .seg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; sheet.type = b.dataset.type; if (sheet.cat && !!CAT[sheet.cat].income !== (sheet.type === 'in')) sheet.catTouched = false; syncSheet(); });
  $('#cat-picker').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; sheet.cat = b.dataset.cat; sheet.catTouched = true; syncSheet(); });
  $('#acct-picker').addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.bank === '__add') {
      const m = methodById(sheet.method);
      const name = await askText({
        title: m.bank === 'credito' ? 'Novo cartão de crédito' : m.bank === 'vr' || m.bank === 'va' ? 'Novo vale' : m.bank === 'dinheiro' ? 'Novo lugar para o dinheiro' : 'Novo banco',
        icon: m.bank === 'credito' ? 'card' : m.bank === 'vr' ? 'food' : m.bank === 'va' ? 'cart' : m.bank === 'dinheiro' ? 'cash' : 'bank', ok: 'Adicionar',
        input: { placeholder: m.bank === 'credito' ? 'ex.: Nubank, Itaú' : m.bank === 'vr' || m.bank === 'va' ? 'ex.: VR, Alelo, Ticket' : m.bank === 'dinheiro' ? 'ex.: Carteira, Cofrinho' : 'ex.: Nubank, Santander' } });
      if (!name?.trim()) return;
      const n = norm(name);
      const inst = INSTS.find(i => i.id !== 'outro' && n.includes(norm(i.name).split(' ')[0]));
      const acc = ensureAccount({ name: name.trim(), inst: inst?.id || (m.bank === 'dinheiro' ? 'carteira' : 'outro'), type: m.bank });
      save(); sheet.bank = acc.id; syncSheet(); return;
    }
    sheet.bank = b.dataset.bank; syncSheet();
  });
  $('#method-picker').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.method === '__manage') { closeSheet(); go('ajustes'); setTimeout(() => $('#methods-edit').scrollIntoView({ behavior: 'smooth', block: 'center' }), 200); return; }
    sheet.method = b.dataset.method; sheet.bank = null; fitBank(); syncSheet();
  });
  $('#pocket-picker').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; sheet.pocket = b.dataset.pocket || ''; syncSheet(); });
  $('#tx-desc').addEventListener('input', () => { if (!sheet.catTouched) syncSheet(); });
  $('#when-edit').addEventListener('click', () => { sheet.autoWhen = false; $('#when-inputs').classList.toggle('hidden'); updateWhen(); });
  $('#tx-date').addEventListener('input', updateWhen); $('#tx-time').addEventListener('input', updateWhen);
  const closeSheet = () => { $('#tx-sheet').classList.add('hidden'); $('#sheet-backdrop').classList.add('hidden'); };
  $('#tx-cancel').addEventListener('click', closeSheet);
  $('#sheet-backdrop').addEventListener('click', closeSheet);
  $('#tx-off').addEventListener('click', () => {
    const t = sheet.editing && db.txs.find(x => x.id === sheet.editing.id);
    if (!t) return;
    if (t.off) delete t.off; else t.off = true;
    save(); closeSheet(); render(); toast(t.off ? 'Lançamento desligado: fica salvo, mas fora das contas' : 'Lançamento ligado de novo');
  });
  $('#tx-delete').addEventListener('click', async () => {
    if (!sheet.editing || !(await ask({ title: 'Excluir este lançamento?', text: `${sheet.editing.desc} · ${fmt(Math.abs(sheet.editing.amount))}. Não dá para desfazer.`, ok: 'Excluir', danger: true }))) return;
    db.txs = db.txs.filter(t => t.id !== sheet.editing.id); save(); closeSheet(); render(); toast('Lançamento excluído');
  });
  $('#tx-sheet').addEventListener('submit', async e => {
    e.preventDefault();
    // itens: guarda só os preenchidos; o total vira o valor do lançamento
    const items = sheet.items.map(it => ({ name: it.name.trim(), v: Math.abs(Parsers.parseAmount(it.v)) })).filter(it => it.name || (isFinite(it.v) && it.v > 0)).map(it => ({ name: it.name || 'Item', v: isFinite(it.v) ? r2(it.v) : 0 }));
    if (sheet.items.length) {
      if (!items.some(it => it.v > 0)) { $('#items-list .it-val')?.focus(); toast('Digite o valor dos itens'); return; }
      sheet.amt = money2(items.reduce((a, it) => a + it.v, 0));
    }
    const v = Math.abs(Parsers.parseAmount(sheet.amt || '0'));
    if (!v || !isFinite(v)) {
      const el = $('#amount-display'); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
      toast('Digite o valor no teclado'); return;
    }
    const amount = sheet.type === 'in' ? v : -v;
    const itemsName = items.length ? (items.length <= 2 ? items.map(i => i.name).join(' e ') : `${items.slice(0, 2).map(i => i.name).join(', ')} e mais ${items.length - 2}`) : '';
    const desc = $('#tx-desc').value.trim() || itemsName || (CAT[sheet.cat]?.name ?? (sheet.type === 'in' ? 'Entrada' : 'Gasto'));
    const meth = methodById(sheet.method);
    let bankId = sheet.bank;
    if (bankId === '__new' || (meth?.bank === 'dinheiro' && !bankId)) bankId = ensureAccount({ name: 'Carteira', inst: 'carteira', type: 'dinheiro' }).id;
    if (meth?.bank && !bankId && banksFor(meth).length) { toast(`${BANK_ASK[meth.bank]} Escolha um ou toque em “+ Novo”.`); return; }
    if (!meth?.bank) bankId = null;
    try {
      if (bankId) localStorage.setItem(spaceKey(spaces.active) + ':lastBank', bankId);
      const lp = lastPay(); lp.method = sheet.method; lp.banks ||= {}; if (bankId) lp.banks[sheet.method] = bankId;
      localStorage.setItem(PAY_KEY(), JSON.stringify(lp));
    } catch (err) { /* */ }
    const cat = sheet.cat || guessCat(desc, amount, bankById(bankId)?.type);
    const when = sheet.autoWhen ? { date: todayStr(), time: nowTime() } : { date: $('#tx-date').value || todayStr(), time: $('#tx-time').value || null };
    // saldo: entrada vai inteira para o saldo escolhido (automático: o da conta); gasto sem escolha segue o automático
    const pkSrcs = pocketSources();
    const pkv = sheet.pocket === '' ? (amount > 0 ? 'none' : null) : (sheet.pocket || (amount > 0 && pkSrcs.length ? pocketOf({ bank: bankId, method: sheet.method, amount: -1 }, pkSrcs) : null));
    if (sheet.editing) {
      const t = db.txs.find(x => x.id === sheet.editing.id);
      const changed = t.cat !== cat;
      Object.assign(t, { amount, desc, bank: bankId, cat, method: sheet.method, ...when });
      if (items.length) t.items = items; else delete t.items;
      if (sheetPhotos.length) t.photos = [...sheetPhotos]; else delete t.photos;
      if (pkv) t.pocket = pkv; else delete t.pocket;
      if (changed) {
        const key = merchant(desc);
        const others = db.txs.filter(x => x.id !== t.id && merchant(x.desc) === key && x.cat !== cat && Math.sign(x.amount) === Math.sign(amount));
        db.rules[norm(key)] = cat;
        if (others.length && await ask({ title: 'Mudar os parecidos também?', text: `Há mais ${others.length} lançamento${others.length > 1 ? 's' : ''} de “${key}”. Colocar todos em ${CAT[cat].name}?`, ok: 'Mudar todos', cancel: 'Só este', icon: 'sliders' })) others.forEach(x => { x.cat = cat; });
      }
      toast('Lançamento atualizado');
    } else {
      db.txs.push({ id: uid(), date: when.date, time: when.time, amount, desc, cat, bank: bankId, method: sheet.method, source: 'manual', createdAt: new Date().toISOString(), ...(pkv ? { pocket: pkv } : {}), ...(items.length ? { items } : {}), ...(sheetPhotos.length ? { photos: [...sheetPhotos] } : {}) });
      toast(`${sheet.type === 'in' ? 'Entrada' : 'Gasto'} de ${fmt(v)} registrado`);
    }
    save(); closeSheet(); render();
    if (amount < 0 && vrMove({ date: when.date, amount, cat, bank: bankId, method: sheet.method })) vrAskFrom(when.date);
  });

  /* =================== importar =================== */
  const TIP_GENERIC = 'Os nomes dos menus mudam um pouco de versão para versão, mas o caminho costuma ser parecido.';
  function tipFor(inst, type) {
    const i = INST[inst];
    if (!i || inst === 'outro') return 'No app ou no site do banco, abra o extrato, escolha o período e procure por “Exportar”, “Compartilhar” ou “Baixar”. Prefira OFX, CSV ou Excel; PDF também funciona.';
    if (i.kind === 'benefit') return `No app ${i.name}, abra o cartão do benefício e entre em “Extrato”. Se houver opção de exportar ou compartilhar, salve em PDF ou planilha. Se o app não deixar exportar, preencha a planilha modelo (aqui embaixo) ou registre os gastos pelo botão +.`;
    if (type === 'credito') return `No app ${i.name}, vá em Cartão de crédito › Faturas, abra a fatura do mês e procure “Exportar”, “Baixar PDF” ou “Enviar por e-mail”. Alguns bancos mandam a fatura em CSV por e-mail. Importe uma fatura por mês.`;
    const extra = { nubank: ' No Nubank, o extrato pode ser pedido pelo app e chega por e-mail (PDF, CSV ou OFX).', santander: ' No Santander, o internet banking costuma oferecer Excel e OFX, além de PDF.', inter: ' No Inter, o extrato costuma poder ser exportado em PDF, CSV ou OFX.' }[inst] || '';
    return `No app ${i.name}, abra a Conta › Extrato, escolha o período e toque em “Exportar” ou “Compartilhar”. Prefira OFX, CSV ou Excel; PDF também funciona.${extra}`;
  }

  let slots = null;
  function initSlots() {
    const accs = db.banks.filter(b => b.type !== 'dinheiro');
    slots = (accs.length ? accs : [null]).map(b => b ? { inst: b.inst, name: b.name, type: b.type, files: [] } : { inst: '', name: '', type: 'conta', files: [] });
  }
  function renderImport() {
    if (!slots) initSlots();
    $('#import-step1').classList.remove('hidden'); $('#import-step2').classList.add('hidden');
    drawSlots();
  }
  function drawSlots() {
    $('#bank-count').textContent = slots.length;
    const instBtn = (s, i) => `<button type="button" class="inst ${s.inst === i.id ? 'on' : ''}" data-inst="${i.id}"><span class="mono" style="background:${i.color}">${esc(i.mono)}</span><span>${esc(i.name.replace(' Benefícios', ''))}</span></button>`;
    $('#bank-slots').innerHTML = slots.map((s, n) => {
      const inst = INST[s.inst];
      const b = { name: s.name || inst?.name || `${n + 1}`, inst: s.inst || 'outro' };
      return `<div class="slot" data-i="${n}">
        <div class="slot-head">${mono(b)}<div class="grow"><b>${esc(s.name || inst?.name || `Conta ${n + 1}`)}</b><small>${TYPES[s.type].name}${s.files.length ? ` · ${s.files.length} arquivo${s.files.length > 1 ? 's' : ''}` : ''}</small></div></div>
        ${s.inst && !s.picking ? `<button type="button" class="ghost small change-inst" style="margin-top:0">Trocar banco ou benefício</button>` : `
        <label class="lbl">Banco</label>
        <div class="inst-grid">${INSTS.filter(i => i.kind === 'bank').map(i => instBtn(s, i)).join('')}</div>
        <label class="lbl">Vale-refeição / alimentação</label>
        <div class="inst-grid">${INSTS.filter(i => i.kind === 'benefit').map(i => instBtn(s, i)).join('')}</div>`}
        ${s.inst === 'outro' ? `<input class="slot-name" style="margin-top:10px" placeholder="Nome (ex.: Sicredi, Neon)" value="${esc(s.name)}">` : ''}
        <label class="lbl">Tipo de extrato</label>
        <div class="types">${['conta', 'credito', 'vr', 'va'].map(t => `<button type="button" class="type ${s.type === t ? 'on' : ''}" data-type="${t}">${svg(TYPES[t].ic)}${TYPES[t].name}</button>`).join('')}</div>
        <details class="tip"><summary>Como baixar este extrato</summary><p>${esc(tipFor(s.inst, s.type))}</p><p style="opacity:.7">${TIP_GENERIC}</p></details>
        <label class="drop"><input type="file" multiple accept=".pdf,.ofx,.qfx,.csv,.txt,.xls,.xlsx,.ods,.json" hidden>
          <span class="tile">${svg('file')}</span><span><b>Escolher arquivos</b><small>PDF, OFX, CSV, Excel ou TXT · vários de uma vez</small></span></label>
        <ul class="files">${s.files.map((f, j) => `<li><span>${esc(f.name)}</span><em>${Math.max(1, Math.round(f.size / 1024))} KB</em><button data-rm="${j}" aria-label="Remover">×</button></li>`).join('')}</ul>
      </div>`;
    }).join('');
    $$('#bank-slots .slot').forEach(el => {
      const s = slots[+el.dataset.i];
      el.querySelectorAll('.inst').forEach(b => b.addEventListener('click', () => {
        const i = INST[b.dataset.inst];
        s.inst = i.id; s.name = i.id === 'outro' ? '' : i.name; s.picking = false;
        if (i.kind === 'benefit' && !['vr', 'va'].includes(s.type)) s.type = 'vr';
        if (i.kind === 'bank' && ['vr', 'va'].includes(s.type)) s.type = 'conta';
        drawSlots();
      }));
      el.querySelector('.change-inst')?.addEventListener('click', () => { s.picking = true; drawSlots(); });
      el.querySelector('.slot-name')?.addEventListener('input', e => { s.name = e.target.value; updateReadBtn(); });
      el.querySelectorAll('.type').forEach(b => b.addEventListener('click', () => { s.type = b.dataset.type; drawSlots(); }));
      const input = el.querySelector('input[type=file]');
      input.addEventListener('change', async () => {
        const picked = [...input.files]; input.value = '';
        for (const f of picked) {
          const bkData = await looksLikeBackupFile(f);
          if (bkData) { toast('Esse arquivo é um backup do app, não um extrato'); await restoreBackup(bkData); return; }
          if (!s.files.some(x => x.name === f.name && x.size === f.size)) s.files.push(f);
        }
        drawSlots();
      });
      el.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); s.files.splice(+b.dataset.rm, 1); drawSlots(); }));
    });
    updateReadBtn();
  }
  function updateReadBtn() {
    const n = slots.reduce((a, x) => a + x.files.length, 0);
    const missing = slots.some(s => s.files.length && !s.inst);
    $('#files-total').textContent = !n ? 'Escolha a instituição e os arquivos de cada conta.' : missing ? 'Escolha o banco ou benefício de cada conta com arquivos.' : `${n} arquivo${n > 1 ? 's' : ''} pronto${n > 1 ? 's' : ''} para ler`;
    $('#read-files').disabled = !n || missing;
  }
  $('#bank-plus').addEventListener('click', () => { if (slots.length < 12) { slots.push({ inst: '', name: '', type: 'conta', files: [] }); drawSlots(); } });
  $('#bank-minus').addEventListener('click', async () => {
    if (slots.length <= 1) return;
    const last = slots[slots.length - 1];
    if (last.files.length && !(await ask({ title: `Remover a conta ${slots.length}?`, text: `Ela tem ${last.files.length} arquivo${last.files.length > 1 ? 's' : ''} escolhido${last.files.length > 1 ? 's' : ''} para importar.`, ok: 'Remover', danger: true }))) return;
    slots.pop(); drawSlots();
  });
  $('#template-btn').addEventListener('click', () => {
    const d = new Date(); const dd = `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    download('planilha-modelo-extrato.csv', '﻿Data;Descrição;Valor\n' + `${dd};Almoço no restaurante;-32,50\n${dd};Mercado;-120,00\n${dd};Recarga do benefício;800,00\n`, 'text/csv');
  });

  let review = [];
  $('#read-files').addEventListener('click', async () => {
    const btn = $('#read-files');
    btn.disabled = true;
    review = [];
    const keyOf = (acc, t) => `${acc}|${t.date}|${t.amount.toFixed(2)}|${norm(merchant(t.desc))}`;
    const existing = {};
    for (const t of db.txs) { const b = bankById(t.bank); const k = keyOf(`${norm(b?.name)}:${b?.type}`, t); existing[k] = (existing[k] || 0) + 1; }
    const total = slots.reduce((a, x) => a + x.files.length, 0);
    let done = 0;
    for (const [i, s] of slots.entries()) {
      const name = (s.name || INST[s.inst]?.name || `Conta ${i + 1}`).trim();
      const accKey = `${norm(name)}:${s.type}`;
      for (const f of s.files) {
        btn.textContent = `Lendo ${++done} de ${total}…`;
        const entry = { name, inst: s.inst, type: s.type, file: f.name, kind: '', txs: [], error: null, balance: null, opening: null };
        try {
          const res = await Parsers.parseFile(f, { accountType: s.type, askPassword: (fname, retry) => askText({ title: retry ? 'Senha incorreta' : 'PDF com senha', icon: 'file', ok: 'Abrir', text: `“${fname}” está protegido. Em muitos bancos a senha são números do CPF.`, input: { type: 'password', placeholder: 'Senha do PDF' } }) });
          entry.kind = res.kind; entry.balance = res.balance; entry.opening = res.opening ?? null;
          const seen = {};
          entry.txs = res.transactions.map(t => {
            const tt = { ...t, desc: t.description, cat: guessCat(t.description, t.amount, s.type) };
            const k = keyOf(accKey, tt);
            seen[k] = (seen[k] || 0) + 1;
            tt.dup = (existing[k] || 0) >= seen[k];
            tt.include = !tt.dup;
            return tt;
          });
          for (const [k, n] of Object.entries(seen)) existing[k] = Math.max(existing[k] || 0, n);
          if (!entry.txs.length) entry.error = 'Não encontrei lançamentos neste arquivo. Confira se é o extrato (e não um comprovante) ou tente exportar em OFX, CSV ou Excel.';
        } catch (e) { entry.error = e.message || String(e); }
        review.push(entry);
      }
    }
    btn.textContent = 'Ler extratos'; btn.disabled = false;
    drawReview();
  });

  function drawReview() {
    $('#import-step1').classList.add('hidden'); $('#import-step2').classList.remove('hidden');
    const catOpts = sel => CATS.map(c => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${c.name}</option>`).join('');
    $('#review-files').innerHTML = review.map((f, fi) => {
      const on = f.txs.filter(t => t.include);
      const T = totals(on);
      const dups = f.txs.filter(t => t.dup).length;
      return `<div class="review-file" data-f="${fi}">
        <div class="slot-head" style="margin:0">${mono({ name: f.name, inst: f.inst })}<div class="grow"><h3>${esc(f.name)} · ${TYPES[f.type].short}</h3><p class="rs" style="margin:0">${esc(f.file)}</p></div></div>
        ${f.error ? `<p class="err">${esc(f.error)}</p>` : `
        <p class="rs" style="margin-top:8px">${f.kind} · ${f.txs.length} lançamentos · entrou ${fmt(T.inc)} · saiu ${fmt(T.out)}${dups ? ` · ${dups} já existiam` : ''}</p>
        <div class="rv-actions"><button class="ghost" data-flip="${fi}">Inverter sinais</button><button class="ghost" data-all="${fi}">${on.length === f.txs.length ? 'Desmarcar todos' : 'Marcar todos'}</button></div>
        <div class="review-table">${f.txs.map((t, ti) => `
          <div class="rv ${t.include ? '' : 'off'}" data-t="${ti}">
            <input type="checkbox" ${t.include ? 'checked' : ''} aria-label="Importar">
            <span class="dt">${shortDate(t.date)}</span>
            <span class="dsc">${esc(t.desc)}${t.dup ? '<span class="dup">já importado antes</span>' : ''}</span>
            <span class="amt ${t.amount > 0 ? 'in' : ''}">${t.amount > 0 ? '+' : '−'} ${fmt(Math.abs(t.amount))}</span>
            <select aria-label="Categoria">${catOpts(t.cat)}</select>
          </div>`).join('')}</div>`}
      </div>`;
    }).join('');
    const n = review.reduce((a, f) => a + f.txs.filter(t => t.include).length, 0);
    $('#review-save').textContent = `Importar ${n} lançamento${n === 1 ? '' : 's'}`;
    $('#review-save').disabled = !n;
    $$('#review-files .review-file').forEach(el => {
      const f = review[+el.dataset.f];
      el.querySelectorAll('.rv').forEach(row => {
        const t = f.txs[+row.dataset.t];
        row.querySelector('input').addEventListener('change', e => { t.include = e.target.checked; const y = window.scrollY; drawReview(); window.scrollTo({ top: y }); });
        row.querySelector('select').addEventListener('change', e => { t.cat = e.target.value; });
      });
    });
    $$('[data-flip]').forEach(b => b.addEventListener('click', () => { const f = review[+b.dataset.flip]; f.txs.forEach(t => { t.amount = -t.amount; t.cat = guessCat(t.desc, t.amount, f.type); }); drawReview(); }));
    $$('[data-all]').forEach(b => b.addEventListener('click', () => { const f = review[+b.dataset.all]; const all = f.txs.every(t => t.include); f.txs.forEach(t => { t.include = !all; }); drawReview(); }));
  }
  $('#read-files').addEventListener('click', () => window.scrollTo({ top: 0 }));
  $('#review-back').addEventListener('click', () => { $('#import-step2').classList.add('hidden'); $('#import-step1').classList.remove('hidden'); });
  $('#review-save').addEventListener('click', () => {
    let n = 0;
    for (const f of review) {
      const chosen = f.txs.filter(t => t.include);
      if (!chosen.length) continue;
      const acc = ensureAccount({ name: f.name, inst: f.inst, type: f.type });
      const isNew = !db.txs.some(t => t.bank === acc.id);
      if (isNew && f.opening != null && !(+acc.initial)) acc.initial = f.opening;
      for (const t of chosen) { db.txs.push({ id: uid(), date: t.date, time: null, amount: t.amount, desc: t.desc, cat: t.cat, bank: acc.id, source: 'import', file: f.file, createdAt: new Date().toISOString() }); n++; }
      if (f.balance != null && !(+acc.initial)) {
        const sum = db.txs.filter(t => t.bank === acc.id).reduce((s, t) => s + t.amount, 0);
        acc.initial = Math.round((f.balance - sum) * 100) / 100;
      }
    }
    save(); slots = null; review = []; ui.monthPick = null;
    toast(`${n} lançamentos importados`);
    go('panorama');
  });

  /* =================== mais / exportar =================== */
  function renderMethods() {
    const off = methodsCfg().off;
    $('#methods-edit').innerHTML = allMethods().map(m => `
      <div class="method-row">
        <span class="tile sm" style="background:var(--bg-4);color:var(--text-2)">${svg(m.ic)}</span>
        <div class="grow"><b>${esc(m.name)}</b><small>${m.bank ? BANK_ASK[m.bank].replace('?', '') : 'Não pergunta banco'} · ${m.bank ? banksFor(m).length + ' cadastrado(s)' : ''}</small></div>
        ${m.custom ? `<button class="del" data-mdel="${m.id}" aria-label="Excluir">${svg('trash')}</button>` : ''}
        <button class="switch ${off.includes(m.id) ? '' : 'on'}" data-mtoggle="${m.id}" role="switch" aria-checked="${!off.includes(m.id)}" aria-label="Usar ${esc(m.name)}"><i></i></button>
      </div>`).join('');
    $$('#methods-edit [data-mtoggle]').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.mtoggle, i = off.indexOf(id);
      if (i >= 0) off.splice(i, 1); else {
        if (enabledMethods().length <= 1) { toast('Deixe pelo menos uma forma ligada'); return; }
        off.push(id);
      }
      save(); renderMethods();
    }));
    $$('#methods-edit [data-mdel]').forEach(b => b.addEventListener('click', async () => {
      const m = methodById(b.dataset.mdel);
      if (!(await ask({ title: `Excluir “${m.name}”?`, text: 'Os lançamentos que já usaram essa forma de pagamento continuam salvos.', ok: 'Excluir', danger: true }))) return;
      methodsCfg().custom = methodsCfg().custom.filter(x => x.id !== m.id); save(); renderMethods();
    }));
  }
  $('#method-new').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#method-new-name').value.trim();
    if (!name) { $('#method-new-name').focus(); return; }
    methodsCfg().custom.push({ id: 'm' + uid(), name: name.slice(0, 30), bank: $('#method-new-bank').value || null });
    save(); $('#method-new-name').value = ''; renderMethods(); toast(`“${name}” adicionada às formas de pagamento`);
  });
  const SHOW_OPTS = [
    ['accts', '“Contas e cartões” no Início', 'Os cartões de cada conta com o saldo e a fatura (as contas continuam em Mais › Contas e cartões)'],
    ['thermo', '“Como estão suas finanças” no Início', 'Dinheiro, VR e geral: uma frase dizendo se está indo bem e em quantos dias chega ao zero'],
    ['pillar', 'Blocos do mês no Início', 'Pilastra com o que você tem × parcelas, assinaturas e consumo'],
    ['wealth', 'Gráfico “Saldo em conta no tempo”', 'A linha de subida e descida do saldo no Início'],
    ['pat', 'Aba Patrimônio nos investimentos', 'O crescimento do patrimônio dia a dia com os proventos'],
  ];
  function renderShowOpts() {
    $('#show-opts').innerHTML = SHOW_OPTS.map(([k, t, d]) => `<div class="toggle-row" style="margin-top:0"><div class="grow"><b>${t}</b><small>${d}</small></div><button type="button" class="switch ${showOpt(k) ? 'on' : ''}" data-show="${k}" role="switch" aria-label="${t}"><i></i></button></div>`).join('');
  }
  $('#show-opts').addEventListener('click', e => {
    const b = e.target.closest('[data-show]'); if (!b) return;
    db.show = { ...(db.show || {}), [b.dataset.show]: !showOpt(b.dataset.show) }; save(); renderShowOpts();
    toast(showOpt(b.dataset.show) ? 'Voltou a aparecer' : 'Escondido. Para mostrar de novo, volte aqui');
  });
  function renderSettings() {
    renderAcct();
    { const old = $('#notif-card'); const html = notifCardHtml(); if (old) old.outerHTML = html || '<div id="notif-card" hidden></div>'; else if (html) $('#acct-card').insertAdjacentHTML('afterend', html); bindNotifCard(); }
    renderShowOpts();
    renderBackup();
    renderLook();
    renderMethods();
    $('#banks-edit').innerHTML = db.banks.map(b => `
      <div class="bank-edit" data-id="${b.id}">${mono(b)}
        <input class="bn" value="${esc(b.name)}" aria-label="Nome da conta">
        <button class="del" data-del="${b.id}" aria-label="Excluir conta">${svg('trash')}</button>
        <div class="meta"><select class="bt" aria-label="Tipo">${Object.entries(TYPES).map(([k, t]) => `<option value="${k}" ${b.type === k ? 'selected' : ''}>${t.name}</option>`).join('')}</select>
        <input class="ib" inputmode="decimal" value="${(+b.initial || 0).toFixed(2).replace('.', ',')}" aria-label="Saldo inicial"></div>
        ${b.type === 'credito' ? (() => { const pd0 = cardPaidNow(b), o = cardOpen(b.id); return `<div class="paid-row ${pd0 ? 'on' : ''}"><span class="grow">${pd0 ? `✓ Fatura paga em ${shortDate(pd0.at)}` : `Fatura aberta: <b>${fmt(o.total)}</b> desde ${shortDate(o.from)}`}</span>
          <button type="button" class="ghost small" data-paid="${b.id}">${pd0 ? 'Desfazer' : 'Já paguei'}</button></div>`; })() : ''}
      </div>`).join('') || `<p class="empty-note">As contas aparecem quando você importa extratos ou registra um gasto.</p>`;
    $$('#banks-edit .bank-edit').forEach(row => {
      const b = bankById(row.dataset.id);
      row.querySelector('.bn').addEventListener('change', e => { b.name = e.target.value.trim() || b.name; save(); renderSettings(); });
      row.querySelector('.bt').addEventListener('change', e => { b.type = e.target.value; save(); renderSettings(); toast('Tipo atualizado'); });
      row.querySelector('[data-paid]')?.addEventListener('click', async () => { await cycleAction(cardPaidNow(b) ? 'undo' : 'paid', b.id); renderSettings(); });
      row.querySelector('.ib').addEventListener('change', e => { const v = Parsers.parseAmount(e.target.value); b.initial = isNaN(v) ? 0 : v; save(); toast('Saldo inicial salvo'); });
      row.querySelector('[data-del]').addEventListener('click', async () => {
        const n = db.txs.filter(t => t.bank === b.id).length;
        if (!(await ask({ title: `Excluir “${acctLabel(b)}”?`, text: n ? `Os ${n} lançamentos dessa conta também serão apagados. Não dá para desfazer.` : 'Não dá para desfazer.', ok: 'Excluir', danger: true }))) return;
        db.txs = db.txs.filter(t => t.bank !== b.id); db.banks = db.banks.filter(x => x.id !== b.id);
        incomes().forEach(s => { if (s.bank === b.id) s.bank = null; });
        if (ui.bank === b.id) ui.bank = '';
        save(); renderSettings();
      });
    });
  }
  $('#add-bank').addEventListener('click', async () => {
    const name = await askText({ title: 'Nova conta', icon: 'bank', ok: 'Adicionar', input: { placeholder: 'ex.: Santander, VR, Carteira' } }); if (!name) return;
    const n = norm(name);
    const inst = INSTS.find(i => i.id !== 'outro' && n.includes(norm(i.name).split(' ')[0]));
    ensureAccount({ name, inst: inst?.id || 'outro', type: inst?.kind === 'benefit' ? 'vr' : /carteira|dinheiro/.test(n) ? 'dinheiro' : 'conta' });
    save(); renderSettings();
  });

  // iPhone/iPad: salvar abre a folha de compartilhar (Salvar em Arquivos, Google Drive, WhatsApp, e-mail…)
  async function saveBlob(name, blob) {
    if (IS_IOS && navigator.canShare) {
      const file = new File([blob], name, { type: blob.type });
      if (navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: name }); return true; }
        catch (e) { if (e.name === 'AbortError') return false; /* sem permissão de compartilhar: baixa do jeito normal */ }
      }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    return true;
  }
  function download(name, content, type) {
    if (window.Android?.saveFile) { window.Android.saveFile(name, type, content); return Promise.resolve(null); }
    return saveBlob(name, new Blob([content], { type }));
  }
  function downloadBase64(name, b64, type) {
    if (window.Android?.saveBase64) { window.Android.saveBase64(name, type, b64); return Promise.resolve(null); }
    const bin = atob(b64); const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return saveBlob(name, new Blob([bytes], { type }));
  }

  // Um arquivo só: resumo + uma aba por conta/cartão/vale + todos os lançamentos
  async function exportAll() {
    if (!hasData()) { toast('Ainda não há lançamentos para exportar'); return; }
    toast('Montando a planilha…');
    try { await Parsers.loadXLSX(); } catch (e) { toast('Não consegui carregar o gerador de planilhas'); return; }
    const X = window.XLSX;
    const MONEY = '"R$" #,##0.00;[Red]-"R$" #,##0.00';
    const toDate = s => { const d = pd(s); return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12)); };
    const sheetFrom = (rows, widths, moneyCols = [], dateCols = [], headerRow = 0) => {
      const ws = X.utils.aoa_to_sheet(rows, { cellDates: true });
      ws['!cols'] = widths.map(w => ({ wch: w }));
      const range = X.utils.decode_range(ws['!ref']);
      for (let R = headerRow + 1; R <= range.e.r; R++) {
        for (const C of moneyCols) { const c = ws[X.utils.encode_cell({ r: R, c: C })]; if (c && c.t === 'n') c.z = MONEY; }
        for (const C of dateCols) { const c = ws[X.utils.encode_cell({ r: R, c: C })]; if (c && (c.t === 'd' || c.t === 'n')) c.z = 'dd/mm/yyyy'; }
      }
      return ws;
    };
    const wb = X.utils.book_new();
    const now = new Date();
    const everything = [...db.txs].sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
    const sorted = db.txs.filter(t => !t.off).concat(groupVirtual(virtualIncome())).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));

    // Resumo
    const resumo = [[`Finanças · ${currentSpace().name} · exportado em ${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} às ${nowTime()}`], [],
      ['Conta', 'Instituição', 'Tipo', 'Lançamentos', 'Entradas', 'Saídas', 'Saldo atual']];
    for (const b of db.banks) {
      const bt = sorted.filter(t => t.bank === b.id);
      const inc = bt.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0);
      const out = -bt.filter(t => t.amount < 0).reduce((s, t) => s + t.amount, 0);
      resumo.push([b.name, instOf(b).id === 'outro' ? b.name : instOf(b).name, TYPES[b.type]?.name || '', bt.length, inc, out, (+b.initial || 0) + inc - out]);
    }
    resumo.push([], ['Gastos por categoria', '', '', '', 'Total', '% dos gastos']);
    const catTot = {}; let spent = 0;
    for (const t of db.txs) if (isSpend(t)) { catTot[t.cat] = (catTot[t.cat] || 0) - t.amount; spent -= t.amount; }
    Object.entries(catTot).sort((a, b) => b[1] - a[1]).forEach(([c, v]) => resumo.push([CAT[c]?.name || c, '', '', '', v, spent ? `${(v / spent * 100).toFixed(1).replace('.', ',')}%` : '']));
    if (incomes().length) {
      resumo.push([], ['Renda cadastrada', 'Tipo', 'Como conta', 'Conta', 'Por mês', 'Contado até hoje']);
      for (const src of incomes()) {
        const counted = virtualIncome().filter(t => t.inc === src.id).reduce((s, t) => s + t.amount, 0);
        resumo.push([src.name, INC_TYPES[src.type]?.name || '', { daily: 'Todo dia', payday: `Dia ${src.payday}`, off: 'Não conta' }[src.mode], acctLabel(bankById(src.bank)) || '—', src.monthly, r2(counted)]);
      }
    }
    X.utils.book_append_sheet(wb, sheetFrom(resumo, [26, 18, 20, 13, 16, 16, 16], [4, 5, 6], [], 2), 'Resumo');
    if (db.invest?.holdings?.length) {
      const rows = [['Aplicação', 'Tipo', 'Rende pelo', 'Taxa', 'Valor investido', 'Renda por mês (estimada)']];
      for (const h of invCfg().holdings) rows.push([h.name, h.kind === 'fixa' ? 'Renda fixa' : 'Renda variável', h.kind === 'fixa' ? INDEXES[h.index]?.name || '' : '% ao ano', h.kind === 'fixa' ? `${String(h.rate).replace('.', ',')}${INDEXES[h.index]?.unit || ''}` : `${String(h.rate).replace('.', ',')}% a.a.`, h.amount || 0, r2(holdingMonthly(h))]);
      const tt = invTotals(); rows.push([], ['Total', '', '', '', tt.amount, tt.monthly]);
      const aps = invCfg().holdings.flatMap(h => (h.aportes || []).map(x => [h.name, toDate(x.d), x.v]));
      if (aps.length) { rows.push([], ['O que você investiu', 'Data', 'Valor']); aps.sort((a, b) => a[1] - b[1]).forEach(r => rows.push(r)); }
      const mm = invCfg().holdings.flatMap(h => monthsOf(h).map(x => [h.name, x.m, +x.v || 0, +x.bal || '']));
      if (mm.length) { rows.push([], ['Mês a mês', 'Mês', 'Rendeu', 'Montante']); mm.sort((a, b) => a[1].localeCompare(b[1])).forEach(r => rows.push(r)); }
      X.utils.book_append_sheet(wb, sheetFrom(rows, [28, 16, 20, 14, 18, 22], [2, 4, 5]), 'Investimentos');
    }

    // Uma aba por conta
    const used = new Set(['Resumo', 'Todos os lançamentos']);
    for (const b of db.banks) {
      const bt = sorted.filter(t => t.bank === b.id);
      if (!bt.length) continue;
      let run = +b.initial || 0;
      const rows = [['Data', 'Hora', 'Descrição', 'Categoria', 'Entrada', 'Saída', 'Valor', 'Saldo']];
      for (const t of bt) { run += t.amount; rows.push([toDate(t.date), t.time || '', t.desc, CAT[t.cat]?.name || '', t.amount > 0 ? t.amount : '', t.amount < 0 ? -t.amount : '', t.amount, Math.round(run * 100) / 100]); }
      rows.push([], ['', '', 'Total', '', bt.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0), -bt.filter(t => t.amount < 0).reduce((s, t) => s + t.amount, 0), bt.reduce((s, t) => s + t.amount, 0), '']);
      let name = `${b.name} - ${TYPES[b.type]?.short || ''}`.replace(/[\\/?*[\]:]/g, ' ').slice(0, 31).trim();
      let k = 2; while (used.has(name)) name = `${name.slice(0, 28)} ${k++}`;
      used.add(name);
      X.utils.book_append_sheet(wb, sheetFrom(rows, [12, 7, 42, 22, 14, 14, 14, 14], [4, 5, 6, 7], [0]), name);
    }

    // Parcelas e assinaturas
    if (parcs().length) {
      const rows = [['Compra', 'Cartão/conta', 'Categoria', 'Parcelas', 'Valor da parcela', 'Total', 'Primeira', 'Última', 'Pagas', 'Falta pagar', 'Lança como gasto']];
      for (const p of parcs()) { const st = parcStatus(p); rows.push([p.name, acctLabel(bankById(p.bank)) || '', CAT[p.cat]?.name || '', p.n, parcValue(p, 0), p.total, mShort(p.first), mShort(st.last.slice(0, 7)), st.paid, st.left, p.post ? 'Sim' : 'Não']); }
      X.utils.book_append_sheet(wb, sheetFrom(rows, [28, 20, 18, 9, 14, 14, 10, 10, 8, 14, 14], [4, 5, 9]), 'Parcelados');
    }
    if (subs().length) {
      const rows = [['Assinatura', 'Valor por mês', 'Por ano', 'Dia da cobrança', 'Desde', 'Cartão/conta', 'Categoria', 'Situação', 'Lança como gasto']];
      for (const x of subs()) rows.push([x.name, +x.value, r2(x.value * 12), x.day, x.start ? toDate(x.start) : '', acctLabel(bankById(x.bank)) || '', CAT[x.cat]?.name || '', x.end && x.end <= todayStr() ? `Cancelada em ${shortDate(x.end)}` : 'Ativa', x.post ? 'Sim' : 'Não']);
      X.utils.book_append_sheet(wb, sheetFrom(rows, [24, 14, 14, 10, 12, 20, 18, 22, 14], [1, 2], [4]), 'Assinaturas');
    }
    // Todos
    const allRows = [['Data', 'Hora', 'Conta', 'Tipo de conta', 'Descrição', 'Categoria', 'Valor', 'Origem', 'Situação', 'Itens']];
    for (const t of everything.concat(groupVirtual(virtualIncome()), virtualParcels(), virtualSubs()).sort((a, b) => a.date.localeCompare(b.date))) { const b = bankById(t.bank); allRows.push([toDate(t.date), t.time || '', b?.name || '', TYPES[b?.type]?.name || '', t.desc, CAT[t.cat]?.name || '', t.amount, t.parc ? 'Parcela' : t.sub ? 'Assinatura' : t.virtual ? 'Renda automática' : t.source === 'manual' ? 'Manual' : 'Extrato', t.off ? 'Desligado' : 'Ativo', (t.items || []).map(it => `${it.name} ${fmt(it.v)}`).join('; ')]); }
    X.utils.book_append_sheet(wb, sheetFrom(allRows, [12, 7, 18, 18, 42, 22, 14, 10, 11, 50], [6], [0]), 'Todos os lançamentos');

    const b64 = X.write(wb, { bookType: 'xlsx', type: 'base64', cellDates: true });
    downloadBase64(`financas-${norm(currentSpace().name).replace(/[^a-z0-9]+/g, '-')}-${todayStr()}.xlsx`, b64, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    if (!window.Android && !IS_IOS) toast('Planilha baixada');
  }

  $('#export-csv').addEventListener('click', () => {
    const rows = [['Data', 'Hora', 'Conta', 'Tipo', 'Descrição', 'Categoria', 'Valor']].concat(
      [...db.txs].sort((a, b) => a.date.localeCompare(b.date)).map(t => { const b = bankById(t.bank); return [shortDate(t.date), t.time || '', b?.name || '', TYPES[b?.type]?.name || '', t.desc, CAT[t.cat]?.name || t.cat, t.amount.toFixed(2).replace('.', ',')]; }));
    download(`financas-${todayStr()}.csv`, '﻿' + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\n'), 'text/csv');
  });
  $('#clear-all').addEventListener('click', async () => {
    if (!(await ask({ title: 'Apagar este painel?', text: `Todas as contas e lançamentos de “${currentSpace().name}” serão apagados. Não dá para desfazer.`, ok: 'Apagar tudo', danger: true }))) return;
    db = emptyDb(); save(); ui.bank = ''; slots = null; toast('Painel apagado'); go('panorama');
  });

  // volta o app ao estado de recém-instalado (nada de dados pessoais fica no celular)
  $('#wipe-all').addEventListener('click', async () => {
    if (!(await ask({ title: 'Apagar tudo deste aparelho?', text: 'Todos os painéis, contas, lançamentos, parcelas, assinaturas, rendas, investimentos, aparência e preferências serão apagados, e o backup automático é desligado. O app fica como recém-instalado.\n\nOs arquivos de backup que você já salvou não são apagados. Não dá para desfazer.', ok: 'Apagar tudo', danger: true }))) return;
    if (!(await ask({ title: 'Tem certeza?', text: 'Última confirmação: depois disso, só um arquivo de backup traz os dados de volta.', ok: 'Sim, apagar tudo', danger: true }))) return;
    try { if (window.Android?.setAutoBackup) window.Android.setAutoBackup(false); } catch (e) { /* */ }
    for (const s of spaces.list) { try { idbWall.del(s.id).catch(() => {}); } catch (e) { /* */ } delete wallCache[s.id]; }
    try { Object.keys(localStorage).filter(k => k.startsWith(STORE_KEY)).forEach(k => localStorage.removeItem(k)); } catch (e) { /* */ }
    try { if (window.Android?.stashBackup) window.Android.stashBackup(''); } catch (e) { /* */ }
    location.reload();
  });

  /* =================== sua renda =================== */
  const incTile = k => { const t = INC_TYPES[k], c = CAT[t.cat].color; return `<span class="tile" style="background:${alpha(c, .14)};color:${c}">${svg(t.ic)}</span>`; };
  const modeText = s => s.mode === 'daily' ? `todo dia (${fmt(perDayNow(s))}/dia agora)` : s.mode === 'payday' ? `${fmt(freeMonthly(s))} no dia ${s.payday}` : 'não entra nas contas';
  const isLive = s => s.mode !== 'off' && freeMonthly(s) > 0 && s.start <= todayStr() && (!s.end || s.end >= todayStr());
  function incomeNumbers() {
    const today = todayStr(), month = today.slice(0, 7);
    const v = virtualIncome();
    const perDay = incomes().filter(s => isLive(s) && s.mode === 'daily').reduce((a, s) => a + perDayNow(s, s.monthly), 0);
    return {
      today: v.filter(t => t.date === today).reduce((a, t) => a + t.amount, 0),
      perDay,
      month: v.filter(t => t.date.startsWith(month)).reduce((a, t) => a + t.amount, 0),
      monthly: incomes().filter(isLive).reduce((a, s) => a + s.monthly, 0),
      offTotal: incomes().filter(s => s.mode === 'off').reduce((a, s) => a + (s.monthly || 0), 0),
    };
  }
  // entradas dos extratos que parecem a mesma renda cadastrada aqui (contaria duas vezes)
  function findDupIncome() {
    const out = new Set();
    for (const src of incomes()) {
      if (src.mode === 'off' || !(src.monthly > 0) || src.type === 'invest') continue;
      const cat = INC_TYPES[src.type].cat;
      for (const t of db.txs) {
        if (t.off || t.dupOk || t.amount <= 0 || t.cat !== cat || t.date < src.start || (src.end && t.date > src.end)) continue;
        if (Math.abs(t.amount - src.monthly) / src.monthly <= 0.2) out.add(t);
      }
    }
    return [...out];
  }
  /* ---------- saldos separados por renda, com virada de dia ----------
     Cada fonte (salário, VR, rendimentos, outras) é um saldo próprio:
     saldo de hoje = o que sobrou (ou faltou) ontem + o que entrou hoje − o que saiu hoje. */
  const pocketSources = () => incomeSources().filter(s => s.mode !== 'off' && freeMonthly(s) > 0 && s.start);
  // entrada que você registrou (à mão ou pela notificação) entra inteira num saldo; extrato importado só se você escolher;
  // "Nenhum" (pocket: 'none') fica de fora. Benefício (recarga do VR) e transferências entre contas não contam.
  function entryPocket(t, srcs = pocketSources()) {
    if (t.off || !(t.amount > 0) || t.virtual || isNeutral(t) || t.pocket === 'none' || ['beneficios', 'invest', 'fatura'].includes(t.cat)) return null;
    if (t.pocket) return srcs.some(s => s.id === t.pocket) ? t.pocket : null;
    if (t.source !== 'manual' && t.source !== 'notif') return null;
    return pocketOf(t, srcs);
  }
  function pocketOf(t, srcs = pocketSources()) {
    if (t.pocket && srcs.some(s => s.id === t.pocket)) return t.pocket;
    if (t.method === 'vr' || t.method === 'va') { const v = srcs.find(s => s.type === 'vr'); if (v) return v.id; }
    if (t.method === 'folha') { const s = srcs.find(x => x.type === 'salario'); if (s) return s.id; }
    const bySrc = srcs.find(s => s.bank && s.bank === t.bank);
    if (bySrc) return bySrc.id;
    const b = bankById(t.bank);
    if (b && (b.type === 'vr' || b.type === 'va')) { const v = srcs.find(s => s.type === 'vr'); if (v) return v.id; }
    return (srcs.find(s => s.type === 'salario') || srcs.find(s => s.type === 'extra') || srcs[0])?.id || null;
  }
  // "Na recarga, recomeçar pelo saldo real" (renda contada todo dia, como o VR)
  const cycleOn = s => !!(s.cycle && s.mode === 'daily');
  const isCycleDay = (s, d) => +d.slice(8) === Math.min(+s.payday || 1, dimOf(d));
  // ajustes ao saldo real: um conjunto para cada forma de dividir (o significado é diferente)
  const adjKey = left => left ? 'pocketAdjL' : 'pocketAdj';
  const setAdj = (id, d, v, left = false) => { const k = adjKey(left); db[k] ||= {}; db[k][id] ||= {}; if (v == null) delete db[k][id][d]; else db[k][id][d] = r2(v); };
  let pCache = null;
  function pockets() {
    const srcs = pocketSources();
    const today = todayStr();
    const key = `${today}|${dataVer}|${spaces.active}`;
    if (pCache && pCache.db === db && pCache.key === key) return pCache.list;
    const inc = {}, out = {};
    for (const t of virtualIncome()) { const k = `${t.inc}|${t.date}`; inc[k] = r2((inc[k] || 0) + t.amount); }
    // custo fixo do mês (parcelas + assinaturas) ÷ dias do mês: sai todo dia do saldo escolhido,
    // e não mais no dia de cada parcela/cobrança
    const fx0 = netSrc();
    const parcKeys = fx0 ? new Set(parcs().map(p => p.src).filter(Boolean)) : null;
    const subKeys = fx0 ? new Set(subs().map(x => x.src).filter(Boolean)) : null;
    const fixd = {};
    // (o custo fixo do dia já vem descontado na entrada automática da renda; aqui só não conta as parcelas/assinaturas de novo)
    for (const t of db.txs.concat(fx0 ? [] : virtualParcels(), fx0 ? [] : virtualSubs())) {
      if (fx0 && t.amount < 0 && (parcKeys.size && parcKeys.has(parcKeyOf(t)) || subKeys.size && subKeys.has(`${norm(merchant(t.desc))}|${t.bank}`))) continue;
      if (t.off || isNeutral(t)) continue;
      const p = t.amount > 0 ? entryPocket(t, srcs) : pocketOf(t, srcs); if (!p) continue;
      const k = `${p}|${t.date}`;
      if (t.amount > 0) inc[k] = r2((inc[k] || 0) + t.amount); else out[k] = r2((out[k] || 0) - t.amount);
    }
    const VB = vrBalance(), vrOne = VB && VB.srcs.length === 1 ? VB.srcs[0].id : null;
    const list = srcs.map(s => {
      const end = s.end && s.end < today ? s.end : today;
      // VR: dia a dia acumulado (já tinha + VR ÷ dias do mês a cada dia − gastos no VR), os mesmos gastos do saldo do cartão
      if (s.id === vrOne) {
        const days = VB.daily.map(x => ({ ...x }));
        const last = days[days.length - 1] || { d: today, open: VB.open, inc: 0, out: 0, fix: 0, bal: VB.open, mark: '' };
        return { src: s, days, today: last, ended: !!(s.end && s.end < today), need: null };
      }
      const adj = (db.pocketAdj || {})[s.id] || {};
      const cyc = cycleOn(s) && !leftMode(s);
      let bal = 0; const days = []; let need = null;
      // VR com a conta do VR importada/cadastrada: o saldo atual é o da própria conta (extrato), não uma estimativa
      const vb = s.type === 'vr' && leftMode(s) ? bankById(s.bank) : null;
      const vTx = vb ? db.txs.filter(t => !t.off && t.bank === vb.id) : [];
      if (vb && (+vb.initial || vTx.some(t => t.amount > 0))) {
        const adj = (db.pocketAdjL || {})[s.id] || {};
        const byDay = {}; let before = +vb.initial || 0;
        for (const t of vTx) { if (t.date < s.start) before += t.amount; else (byDay[t.date] ||= { i: 0, o: 0 })[t.amount > 0 ? 'i' : 'o'] += Math.abs(t.amount); }
        let bal = r2(before);
        for (let d = s.start; d <= end; d = addDays(d, 1)) {
          const x = byDay[d] || { i: 0, o: 0 }, i = r2(x.i), o = r2(x.o);
          let have = r2(bal + i), mark = '';
          if (adj[d] != null) { have = adj[d]; mark = 'adj'; }
          const left = daysLeft(s, d), close = r2(Math.max(0, have - o)), share = r2(close / left);
          days.push({ d, open: bal, inc: i, out: o, fix: 0, bal: close, have, share, left, avail: share, mark });
          bal = close;
        }
        const last = days[days.length - 1] || { d: today, open: 0, inc: 0, out: 0, bal: 0, have: 0, share: 0, left: 1, avail: 0 };
        return { src: s, days, today: { ...last, total: last.bal, bal: last.avail }, ended: !!(s.end && s.end < today), need: null, left: true, acct: vb.id };
      }
      if (leftMode(s)) {
        const adj = (db.pocketAdjL || {})[s.id] || {};
        // o que sobrou de verdade ÷ dias que faltam. Vale-refeição não fica negativo: acabou, é zero.
        const floor = s.type === 'vr';
        for (let d = s.start; d <= end; d = addDays(d, 1)) {
          const f = fixd[`${s.id}|${d}`] || 0;
          const i = inc[`${s.id}|${d}`] || 0, o = r2((out[`${s.id}|${d}`] || 0) + f);
          let have, mark = '';
          if (adj[d] != null) { have = adj[d]; mark = 'adj'; }
          else { have = r2(bal + i); if (d === s.start && +s.openBal) { have = r2(have + +s.openBal); mark = 'ini'; } }
          if (floor) have = Math.max(0, have);
          // por dia = saldo atual (depois dos gastos de hoje) ÷ dias que faltam no mês
          const left = daysLeft(s, d);
          let close = r2(have - o);
          if (floor) close = Math.max(0, close);
          const share = r2(close / left), avail = share;
          days.push({ d, open: bal, inc: i, out: o, fix: f, bal: close, have, share, left, avail, mark });
          bal = close;
        }
        const last = days[days.length - 1] || { d: today, open: 0, inc: 0, out: 0, bal: 0, have: 0, share: 0, left: 1, avail: 0 };
        return { src: s, days, today: { ...last, total: last.bal, bal: last.avail }, ended: !!(s.end && s.end < today), need: null, left: true };
      }
      for (let d = s.start; d <= end; d = addDays(d, 1)) {
        const f = fixd[`${s.id}|${d}`] || 0;
        const i = inc[`${s.id}|${d}`] || 0, o = r2((out[`${s.id}|${d}`] || 0) + f);
        let open = bal, mark = '';
        if (adj[d] != null) { open = adj[d]; mark = 'adj'; }
        else if (d === s.start && +s.openBal) { open = +s.openBal; mark = 'ini'; }
        else if (cyc && d > s.start && isCycleDay(s, d)) {
          // dia da recarga: o acumulado do mês anterior não vale; começa do zero até você dizer quanto sobrou
          open = 0; mark = 'cycle';
          if (d >= addDays(today, -6)) need = d;
        }
        bal = r2(open + i - o);
        days.push({ d, open, inc: i, out: o, fix: f, bal, mark });
      }
      const last = days[days.length - 1] || { d: today, open: 0, inc: 0, out: 0, bal: 0 };
      return { src: s, days, today: last, ended: !!(s.end && s.end < today), need };
    });
    pCache = { db, key, list };
    return list;
  }
  const POCKET_GRAD = { salario: ['#0d8f68', '#17306f'], vr: ['#1f7a3a', '#6b5a12'], invest: ['#0b6e73', '#1b3b8f'], extra: ['#5b2f6e', '#17306f'] };
  const sign = v => (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v));
  function pocketCard(p, big) {
    const t = p.today, ty = INC_TYPES[p.src.type], g = POCKET_GRAD[p.src.type] || POCKET_GRAD.extra;
    return `<button class="pocket ${big ? 'big' : ''}" data-pocket="${p.src.id}" style="background:linear-gradient(145deg, ${g[0]}, ${g[1]})">
      <div class="pk-top"><span class="pk-ic">${svg(ty.ic)}</span><span class="pk-name">${esc(p.src.name)}</span>${p.ended ? '<span class="pk-tag">encerrada</span>' : ''}</div>
      <div class="pk-lbl">${p.ended ? 'Saldo final' : 'Disponível hoje'}</div>
      <div class="pk-val ${t.bal < 0 ? 'neg' : ''}">${t.bal < 0 ? '−' : ''}${fmt(Math.abs(t.bal))}</div>
      ${p.left
        ? `<div class="pk-flow"><span>Saldo ${fmt(t.total)} ÷ ${t.left} dia${t.left > 1 ? 's' : ''}${p.vr ? ' até a recarga' : ''}</span><span>Saiu hoje −${fmt(t.out)}</span></div>`
        : `<div class="pk-flow"><span>${t.mark === 'adj' ? 'Saldo real' : t.mark === 'ini' ? 'Já tinha' : t.mark === 'cycle' ? 'Recomeçou' : 'Ontem'} ${sign(t.open)}</span><span>Entrou +${fmt(t.inc)}</span>${t.fix ? `<span>Fixos −${fmt(t.fix)}</span>` : ''}<span>Gastou −${fmt(r2(t.out - (t.fix || 0)))}</span></div>`}
      ${p.need ? `<div class="pk-need">${svg('edit')} A recarga chegou: toque e diga quanto sobrou</div>` : ''}
      ${big ? `<div class="pk-spark"><canvas id="spark-${p.src.id}"></canvas></div>` : ''}
    </button>`;
  }
  function bindPockets(root) {
    root.querySelectorAll('.pocket').forEach(el => el.addEventListener('click', () => openPocket(el.dataset.pocket)));
  }
  function drawPocketSparks(list) {
    for (const p of list) {
      const c = document.getElementById(`spark-${p.src.id}`); if (!c) continue;
      const days = p.days.slice(-30);
      setChart(`spark-${p.src.id}`, c, {
        type: 'bar',
        data: { labels: days.map(d => d.d), datasets: [{ data: days.map(d => d.bal), backgroundColor: days.map(d => d.bal < 0 ? 'rgba(255,168,168,0.9)' : 'rgba(255,255,255,0.85)'), borderRadius: 3, borderSkipped: false, barPercentage: 0.7, categoryPercentage: 0.9, maxBarThickness: 9, minBarLength: 2 }] },
        options: { responsive: true, maintainAspectRatio: false, animation: { duration: 500 }, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: { display: false }, y: { display: false } }, events: [] },
      });
    }
  }
  function openPocket(id) {
    const p = pockets().find(x => x.src.id === id); if (!p) return;
    const ty = INC_TYPES[p.src.type];
    const c = CAT[ty.cat].color;
    $('#pocket-icon').style.cssText = `background:${alpha(c, .14)};color:${c}`;
    $('#pocket-icon').innerHTML = svg(ty.ic);
    $('#pocket-title').textContent = p.src.name;
    $('#pocket-sub').textContent = `Hoje: ${p.today.bal < 0 ? '−' : ''}${fmt(Math.abs(p.today.bal))} · ${p.src.mode === 'daily' ? (p.left ? `${fmt(p.today.share)} por dia (saldo atual ${fmt(p.today.total)} ÷ ${p.today.left} dia${p.today.left > 1 ? 's' : ''} ${p.vr ? `até a recarga de ${shortDate(nextPay(p.src, todayStr())).slice(0, 5)}` : `que falta${p.today.left > 1 ? 'm' : ''} no mês`})` : `${fmt(freeMonthly(p.src) / dimOf(todayStr()))} por dia (÷ ${dimOf(todayStr())} dias do mês)${p.today.fix ? ` − ${fmt(p.today.fix)} de parcelas e assinaturas = ${fmt(r2(freeMonthly(p.src) / dimOf(todayStr()) - p.today.fix))} livres` : ''}`) : `${fmt(freeMonthly(p.src))} no dia ${p.src.payday}`}`;
    const days = p.days.slice(-31);
    setChart('pocket', $('#chart-pocket'), {
      type: 'bar',
      data: { labels: days.map(d => `${+d.d.slice(8)}/${+d.d.slice(5, 7)}`), datasets: [{ data: days.map(d => d.bal), backgroundColor: days.map(d => d.bal < 0 ? '#ff7a6b' : '#5ee49a'), borderRadius: 5, borderSkipped: false, maxBarThickness: 14 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { ...tooltip, callbacks: { title: it => dayLabel(days[it[0].dataIndex].d), label: c => `Fechou o dia em ${fmt(c.parsed.y)}` } } }, scales: { ...axes(), x: { ...axes().x, ticks: { maxTicksLimit: 6, maxRotation: 0 } } } },
    });
    $('#pocket-days').innerHTML = (p.left ? `<div class="dt-row dt-head"><span>Dia</span><span>Tinha</span><span>Saiu</span><span>Sobrou</span><span>Por dia</span></div>` +
      [...p.days].reverse().slice(0, 62).map(d => `<div class="dt-row ${d.mark ? 'mk ' + d.mark : ''}" ${d.mark ? `data-mk="${d.d}"` : ''}><span>${d.d === todayStr() ? 'Hoje' : `${pad(+d.d.slice(8))}/${d.d.slice(5, 7)}`}${d.mark ? `<i>${d.mark === 'adj' ? 'real' : 'já tinha'}</i>` : d.inc ? `<i>${p.src.type === 'vr' ? 'recarga' : 'entrou'}</i>` : ''}</span><span>${fmt(d.have)}</span><span class="neg">${d.out ? '−' + fmt(d.out) : '—'}</span><span class="${d.bal < 0 ? 'neg' : ''}">${d.bal < 0 ? '−' : ''}${fmt(Math.abs(d.bal))}</span><b class="pos">${fmt(d.share)}</b></div>`).join('') : '') + (p.left ? '' : `<div class="dt-row dt-head"><span>Dia</span><span>Veio de ontem</span><span>Entrou</span><span>Saiu</span><span>Fechou</span></div>` +
      [...p.days].reverse().slice(0, 62).map(d => `<div class="dt-row ${d.mark ? 'mk ' + d.mark : ''}" ${d.mark ? `data-mk="${d.d}"` : ''}><span>${d.d === todayStr() ? 'Hoje' : `${pad(+d.d.slice(8))}/${d.d.slice(5, 7)}`}${d.mark ? `<i>${d.mark === 'adj' ? 'real' : d.mark === 'ini' ? 'já tinha' : p.src.type === 'vr' ? 'recarga' : 'pagto'}</i>` : ''}</span><span class="${d.open < 0 ? 'neg' : ''}">${sign(d.open)}</span><span class="pos">+${fmt(d.inc)}</span><span class="neg">${d.out ? '−' + fmt(d.out) : '—'}</span><b class="${d.bal < 0 ? 'neg' : ''}">${d.bal < 0 ? '−' : ''}${fmt(Math.abs(d.bal))}</b></div>`).join(''));
    // recarga chegou e ainda não sabemos quanto sobrou
    const isVr = p.src.type === 'vr', word = isVr ? 'recarga' : 'pagamento';
    $('#pocket-ask').classList.toggle('hidden', !p.need);
    if (p.need) $('#pocket-ask').innerHTML = `<div class="grow"><b>${cap(word)} ${p.need === todayStr() ? 'de hoje' : `de ${dayLabel(p.need).toLowerCase()}`}</b><small>O acumulado do mês anterior foi zerado. Se ainda sobrava dinheiro${isVr ? ' no cartão' : ''} antes da ${word}, diga quanto: ele soma no saldo, mas não conta como renda.</small></div><button type="button" class="cta small" id="pocket-left">Informar quanto sobrou</button>`;
    pocketOpen = id;
    $('#pocket-sheet').classList.remove('hidden'); $('#pocket-backdrop').classList.remove('hidden');
  }
  let pocketOpen = null;
  async function askAmount(title, text, value) {
    const v = await openDlg({ title, text, icon: 'wallet', ok: 'Salvar', input: { value: (+value || 0).toFixed(2).replace('.', ','), placeholder: '0,00', mode: 'decimal' } });
    if (typeof v !== 'string') return null;
    const n = Parsers.parseAmount(v); return isFinite(n) ? n : null;
  }
  // diz quanto sobrou antes da recarga/pagamento: vira o "veio de ontem" daquele dia
  $('#pocket-ask').addEventListener('click', async e => {
    if (!e.target.closest('#pocket-left')) return;
    const p = pockets().find(x => x.src.id === pocketOpen); if (!p?.need) return;
    const n = await askAmount('Quanto sobrou antes da recarga?', `Em “${p.src.name}”. Ex.: se tinha R$ 11,00 no cartão quando a recarga caiu, digite 11. Se não sobrou nada, digite 0.`, 0);
    if (n == null) return;
    setAdj(p.src.id, p.need, n); save(); render(); openPocket(p.src.id);
    toast(n ? `${fmt(n)} somados ao saldo de ${p.src.name}` : 'Pronto: começou do zero na recarga');
  });
  // corrige o saldo de hoje para o valor real (o que o app do banco/VR mostra)
  $('#pocket-adjust').addEventListener('click', async () => {
    const p = pockets().find(x => x.src.id === pocketOpen); if (!p) return;
    const t = p.today;
    const n = await askAmount('Quanto você tem agora?', `Digite o saldo real de “${p.src.name}” agora (o que aparece no app${p.src.type === 'vr' ? ' do VR' : ' do banco'}). A partir de hoje o app conta em cima desse valor.`, p.left ? t.total : t.bal);
    if (n == null) return;
    setAdj(p.src.id, t.d, p.left ? r2(n + t.out) : r2(n - t.inc + t.out), !!p.left); save(); render(); openPocket(p.src.id);
    toast(`Saldo de ${p.src.name} ajustado para ${fmt(n)}`);
  });
  // tocar num dia ajustado: desfazer o ajuste
  $('#pocket-days').addEventListener('click', async e => {
    const r = e.target.closest('[data-mk]'); if (!r || !pocketOpen) return;
    const isLeft = !!pockets().find(x => x.src.id === pocketOpen)?.left;
    const adj = db[adjKey(isLeft)]?.[pocketOpen]?.[r.dataset.mk];
    if (adj == null) { $('#pocket-ask').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
    if (!(await ask({ title: 'Desfazer este ajuste?', text: `Em ${dayLabel(r.dataset.mk).toLowerCase()} o saldo foi ajustado (veio ${fmt(adj)}). Desfazendo, o app volta a calcular sozinho.`, ok: 'Desfazer', icon: 'sliders' }))) return;
    setAdj(pocketOpen, r.dataset.mk, null, isLeft); save(); render(); openPocket(pocketOpen); toast('Ajuste desfeito');
  });
  const closePocket = () => { pocketOpen = null; $('#pocket-sheet').classList.add('hidden'); $('#pocket-backdrop').classList.add('hidden'); };
  $('#pocket-close').addEventListener('click', closePocket);
  $('#pocket-backdrop').addEventListener('click', closePocket);

  /* ---------- Pilastra: o que você tem para gastar × parcelas + assinaturas + consumo ---------- */
  let pillarMode = 'month', pillarSel = null, pillarGroup = 'cat';
  // o que entra no tijolo de consumo (sem VR, sem parcelas e assinaturas, que têm tijolo próprio)
  function consumes(t) {
    if (t.off || t.amount >= 0 || isNeutral(t) || isVRtx(t)) return false;
    const pKeys = new Set(parcs().map(p => p.src).filter(Boolean)), sKeys = new Set(subs().map(x => x.src).filter(Boolean));
    return !(parcParse(t) || (pKeys.size && pKeys.has(parcKeyOf(t))) || (sKeys.size && sKeys.has(`${norm(merchant(t.desc))}|${t.bank}`)));
  }
  const bankBrickName = b => !b ? 'Sem conta' : b.type === 'credito' ? `Fatura ${b.name}` : b.type === 'dinheiro' ? 'Dinheiro' : acctLabel(b);
  let pillarScope = 'cash', pillarHistSel = null, pillarHistOpen = false;
  /* ----- fatura do cartão: aberta desde o último pagamento/fechamento ----- */
  const cardCfg = id => (db.cards || {})[id] || { paid: [] };
  function lastClosing(id, ref = todayStr()) {
    const cd = +cardCfg(id).closeDay; if (!cd) return null;
    const x = pd(ref); let c = ds(new Date(x.getFullYear(), x.getMonth(), Math.min(cd, dimOf(ref))));
    if (c >= ref) { const p = new Date(x.getFullYear(), x.getMonth() - 1, 1); c = ds(new Date(p.getFullYear(), p.getMonth(), Math.min(cd, new Date(p.getFullYear(), p.getMonth() + 1, 0).getDate()))); }
    return c;
  }
  function cycleStart(id) {
    const c = cardCfg(id), last = (c.paid || []).at(-1);
    let s0 = last ? addDays(last.to, 1) : todayStr().slice(0, 8) + '01';
    const lc = lastClosing(id); if (lc && addDays(lc, 1) > s0) s0 = addDays(lc, 1);
    return s0;
  }
  const cardOpen = id => { const from = cycleStart(id); const txs = db.txs.concat(virtualParcels(), virtualSubs()).filter(t => !t.off && t.bank === id && t.amount < 0 && !isNeutral(t) && t.date >= from && t.date <= todayStr()); return { from, txs, total: r2(txs.reduce((a, t) => a - t.amount, 0)) }; };
  const edited0 = adj => adj.free != null || adj.have != null;
  function pillarData(month = todayStr().slice(0, 7), mode = pillarMode, scope = pillarScope, group = pillarGroup) {
    const today = todayStr(), cur = month === today.slice(0, 7), dim = dimOf(month + '-01'), day = mode === 'day' && cur, div = day ? dim : 1;
    const mEnd = `${month}-${pad(dim)}`, vr = scope === 'vr';
    // o que você tem: renda livre (dinheiro) ou o VR
    const srcs = incomes().filter(x => x.mode !== 'off' && (vr ? x.type === 'vr' : x.type !== 'vr' && x.type !== 'invest') && x.start <= mEnd && (!x.end || x.end >= `${month}-01`));
    // ajuste à mão do mês (quanto você tem / quanto já saiu), por Dinheiro e VR
    const adj = (db.pillarAdj || {})[vr ? 'vr' : 'cash']?.[month] || {};
    const haveAuto = r2(srcs.reduce((a, x) => a + freeMonthly(x), 0));
    let have = r2((adj.have != null ? +adj.have : haveAuto) / div);
    // fixos do mês (só no dinheiro): saem do que você tem, antes do consumo
    const pKeys = new Set(parcs().map(p => p.src).filter(Boolean));
    let parcM = 0, subM = 0;
    if (!vr) {
      parcM = parcMonthTotal(month);
      for (const t of db.txs) if (!t.off && t.amount < 0 && t.date.slice(0, 7) === month && parcParse(t) && !(pKeys.size && pKeys.has(parcKeyOf(t))) && !isVRtx(t)) parcM = r2(parcM - t.amount);
      subM = subMonthTotal(month);
    }
    const fixed = [
      { id: 'parc', name: 'Parcelas', v: r2(parcM / div), color: '#ffb84d', hint: day ? `${fmt(parcM)} no mês ÷ ${dim} dias, cortado do que você tem` : 'cobradas neste mês, cortadas do que você tem' },
      { id: 'subs', name: 'Assinaturas', v: r2(subM / div), color: '#c084fc', hint: day ? `${fmt(subM)} no mês ÷ ${dim} dias, cortado do que você tem` : 'cobradas neste mês, cortadas do que você tem' },
    ].filter(x => x.v > 0);
    const fixedV = r2(fixed.reduce((a, x) => a + x.v, 0));
    // o tijolo verde (livre) editado à mão manda: "você tem" = livre + parcelas + assinaturas
    if (adj.free != null) have = r2(+adj.free / div + fixedV);
    // entradas avulsas (registradas por você, com saldo): somam inteiras no que você tem, no dia em que entram
    const extraIds = new Set(pocketSources().filter(x => x.type !== 'vr' && x.type !== 'invest').map(x => x.id));
    // VR com renda cadastrada (no mês): "você tem" = o que sobrou no cartão até o mês anterior + o que entrou no mês
    // (recarga e estornos). Assim o disponível do VR é exatamente tijolinho verde − gastos no VR.
    const VB = vr && !day && !edited0(adj) ? vrBalance() : null;
    let extraIn = 0, carry = 0, vrIn = 0;
    if (VB) {
      const m0 = `${month}-01`;
      carry = mEnd < VB.start ? 0 : VB.at(addDays(m0, -1));
      vrIn = r2(VB.days.filter(x => x.d.slice(0, 7) === month).reduce((a, x) => a + x.inc, 0));
      have = r2(carry + vrIn);
    } else if (!vr) {
      const ps = pocketSources();
      extraIn = r2(db.txs.reduce((a, t) => { if (!(t.amount > 0) || !(day ? t.date === today : t.date.slice(0, 7) === month)) return a; const pk = entryPocket(t, ps); return pk && extraIds.has(pk) ? a + t.amount : a; }, 0));
      have = r2(have + extraIn);
    }
    const free = VB ? have : r2(Math.max(0, have - fixedV)), freeAuto = VB ? have : r2(Math.max(0, haveAuto / div - fixedV + extraIn));
    // consumo: o que você gastou (VR só com VR; dinheiro sem VR, sem parcelas e sem assinaturas)
    const isCons = t => vr ? (!t.off && t.amount < 0 && !isNeutral(t) && isVRtx(t) && (!VB || (t.date >= VB.start && t.date <= today))) : consumes(t);
    const inPeriod = t => day ? t.date === today : t.date.slice(0, 7) === month;
    const cons = {}, hints = {}, paidInfo = [];
    const byBank = group === 'bank' && !vr;
    const cards = byBank && cur && !day ? db.banks.filter(x => x.type === 'credito') : [];
    for (const t of db.txs) {
      if (!isCons(t)) continue;
      const card = cards.find(c => c.id === t.bank);
      if (card) continue; // cartão: entra pela fatura aberta (abaixo)
      if (!inPeriod(t)) continue;
      const key = byBank ? `bank:${t.bank || ''}` : t.cat;
      cons[key] = r2((cons[key] || 0) - t.amount);
    }
    for (const c of cards) {
      const o = cardOpen(c.id), v = r2(o.txs.filter(t => isCons(t)).reduce((a, t) => a - t.amount, 0));
      if (v) { cons[`bank:${c.id}`] = v; hints[`bank:${c.id}`] = `fatura aberta desde ${shortDate(o.from)}`; }
      const last = (cardCfg(c.id).paid || []).at(-1); if (last && last.at.slice(0, 7) === month) paidInfo.push({ id: c.id, name: `Fatura ${c.name}`, total: last.total, at: last.at });
    }
    let list = Object.entries(cons).sort((x, y) => y[1] - x[1]);
    let rest = [];
    if (list.length > 6) { rest = list.slice(5).map(x => x[0]); list = list.slice(0, 5).concat([['__rest', r2(list.slice(5).reduce((a, [, v]) => a + v, 0))]]); }
    const bricks = list.map(([c, v]) => {
      if (c.startsWith('bank:')) { const bb = bankById(c.slice(5)); return { id: c, name: bankBrickName(bb), v: r2(v), color: bb ? acctColor(bb) : '#8a90a2', hint: hints[c] || (day ? 'gasto hoje nessa conta' : 'gasto neste mês nessa conta') }; }
      return { id: c, name: c === '__rest' ? 'Outros consumos' : CAT[c]?.name || 'Outros', v: r2(v), color: c === '__rest' ? '#8a90a2' : CAT[c]?.color || '#8a90a2', hint: day ? 'gasto hoje' : 'gasto neste mês', rest: c === '__rest' ? rest : null };
    }).filter(x => x.v > 0);
    const used = r2(bricks.reduce((a, x) => a + x.v, 0));
    const edited = adj.free != null || adj.have != null;
    return { have, haveAuto, adj, edited, fixed, fixedV, free, freeAuto, used, bricks, day, dim, month, vr, hasIncome: srcs.length > 0 || edited || extraIn > 0 || !!VB, paidInfo, extraIn, carry, vrIn, card: !!VB };
  }
  function pillarHistory(scope) {
    const out = [];
    for (let i = 5; i >= 0; i--) {
      const k = addMonths(todayStr().slice(0, 7), -i);
      const P = pillarData(k, 'month', scope, 'cat');
      if (!P.hasIncome && !P.used) continue;
      out.push({ k, free: P.free, used: P.used, fixed: P.fixedV, parc: P.fixed.find(x => x.id === 'parc')?.v || 0, subs: P.fixed.find(x => x.id === 'subs')?.v || 0, have: P.have, dim: P.dim });
    }
    return out;
  }
  /* ---------- Termômetros: dinheiro, VR e geral ----------
     Nota de 0 a 100 juntando três coisas:
     • ritmo: quanto do livre já foi gasto × o esperado até hoje (no dia 15 de 30, o esperado é metade)
     • saldo do dia: no vermelho tira pontos (cada "dia de gasto" no negativo pesa), no azul dá um bônus
     • velocidade: melhor ou pior que no mesmo dia do mês passado */
  const THERMO_LEVELS = [
    { min: 85, name: 'Indo muito bem', short: 'Muito bem', color: '#22c55e', glow: '#4ade80', tip: 'Gastando bem menos que o ritmo do mês. Continue assim.' },
    { min: 70, name: 'Bem', short: 'Bem', color: '#84cc16', glow: '#bef264', tip: 'Dentro do ritmo. Dá para manter.' },
    { min: 55, name: 'Atenção', short: 'Atenção', color: '#eab308', glow: '#fde047', tip: 'Um pouco acima do ritmo. Segure os próximos dias.' },
    { min: 40, name: 'Gastando muito', short: 'Gastando muito', color: '#f97316', glow: '#fdba74', tip: 'Gastando mais rápido do que o dinheiro entra.' },
    { min: 25, name: 'Muito gasto', short: 'Muito gasto', color: '#ef4444', glow: '#fca5a5', tip: 'Bem acima do que tem. Hora de frear.' },
    { min: 0, name: 'Crítico: gastando muito mais do que tem', short: 'Crítico', color: '#b91c1c', glow: '#f87171', tip: 'No vermelho e sem recuperar. Só o essencial até o fim do mês.' },
  ];
  const levelOf = sc => THERMO_LEVELS.find(l => sc >= l.min);
  const lerp = (x, pts) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0); } return pts[pts.length - 1][1]; };
  function usedUntil(month, scope, dayN) {
    const vr = scope === 'vr', lim = `${month}-${pad(dayN)}`;
    let v = 0;
    for (const t of db.txs) {
      if (t.date.slice(0, 7) !== month || t.date > lim) continue;
      if (vr ? !(!t.off && t.amount < 0 && !isNeutral(t) && isVRtx(t)) : !consumes(t)) continue;
      v -= t.amount;
    }
    return r2(v);
  }
  function thermoData(scope) {
    const today = todayStr(), month = today.slice(0, 7), day = +today.slice(8), dim = dimOf(today);
    const P = pillarData(month, 'month', scope, 'cat');
    if (!P.hasIncome) return null;
    // no começo do mês o esperado conta como pelo menos 5 dias (um gasto no dia 1 não vira "1000% mais rápido")
    const free = P.free, used = P.used, f = Math.max(day, Math.min(5, dim)) / dim, expected = r2(free * f);
    const pace = expected > 0 ? used / expected : (used > 0 ? 9 : 0);
    let score = lerp(pace, [[0.6, 100], [0.85, 88], [1, 75], [1.15, 60], [1.35, 45], [1.7, 28], [2.2, 12], [3, 0]]);
    // saldo do dia (os saldos das rendas desse tipo)
    const ps = pockets().filter(p => !p.ended && (scope === 'vr' ? p.src.type === 'vr' : p.src.type !== 'vr' && p.src.type !== 'invest'));
    const bal = r2(ps.reduce((a, p) => a + (p.left ? p.today.total : p.today.bal), 0));
    const daily = free / dim || 1, balDays = bal / daily;
    const balAdj = balDays < 0 ? -Math.min(40, Math.abs(balDays) * 4) : Math.min(8, balDays);
    // velocidade: comparado ao mesmo dia do mês passado
    const prev = addMonths(month, -1), Pp = pillarData(prev, 'month', scope, 'cat');
    const prevPace = Pp.free > 0 ? usedUntil(prev, scope, Math.min(day, dimOf(prev + '-01'))) / (Pp.free * Math.min(day, dimOf(prev + '-01')) / dimOf(prev + '-01')) : null;
    const trendAdj = prevPace == null ? 0 : Math.max(-10, Math.min(10, (prevPace - pace) * 20));
    score = Math.round(Math.max(0, Math.min(100, score + balAdj + trendAdj)));
    // já passou do livre do mês inteiro: no máximo "Muito gasto"; passou mais de 30%: crítico
    if (free > 0 && used > free) score = Math.min(score, used > free * 1.3 ? 18 : 35);
    const left = r2(free - used), daysLeft = dim - day + 1, perDay = r2(left / daysLeft);
    // dias até o zero: o saldo do dia anda (o que entra por dia − o que você gasta por dia, em média)
    const inDay = free / dim, spendDay = used / day, net = inDay - spendDay;
    const zero = bal < 0 ? (net > 0.01 ? { kind: 'back', days: Math.ceil(-bal / net) } : { kind: 'never' })
      : (net < -0.01 ? { kind: 'hit', days: Math.floor(bal / -net) } : { kind: 'safe' });
    return { scope, score, level: levelOf(score), free, used, expected, pace, bal, balDays, prevPace, trendAdj, perDay, normalDay: r2(free / dim), daysLeft, zero, spendDay: r2(spendDay), inDay: r2(inDay), boxes: P.vr ? [] : boxesSummary() };
  }
  function boxesSummary() {
    const out = [];
    for (const s0 of incomes()) {
      if (s0.mode === 'off') continue;
      if (s0.invest?.on) out.push({ name: 'Investir', v: investPart(s0), color: '#38d9a9' });
      (s0.boxes || []).forEach((x, i) => {
        const v = boxValue(s0, x), since = x.since || s0.start || todayStr();
        const months = Math.max(1, (+todayStr().slice(0, 4) - +since.slice(0, 4)) * 12 + (+todayStr().slice(5, 7) - +since.slice(5, 7)) + 1);
        out.push({ name: x.name, v, saved: r2(v * months), color: ['#ffb84d', '#8fb8ff', '#f78fb3', '#c084fc', '#ffd166', '#7ee8fa'][i % 6] });
      });
    }
    return out;
  }
  let thermoSel = null;
  // cor da frase: do vermelho ao verde pela nota; no vermelho, a saturação aumenta conforme piora
  // cada frase tem o seu tom; nos tons de vermelho, a saturação sobe conforme a nota cai
  function moodColor(score) {
    const lv = [[85, 145, 55], [70, 95, 55], [55, 46, 78], [40, 26, 85], [25, 8, 82], [0, 0, 90]].find(x => score >= x[0]);
    const extra = score < 55 ? Math.round((lv[0] + 15 - score) * 0.4) : 0;
    return `hsl(${lv[1]} ${Math.min(100, lv[2] + extra)}% ${score < 25 ? 57 : 61}%)`;
  }
  const PHRASES = [
    { min: 85, text: 'Indo muito bem' }, { min: 70, text: 'Bem' }, { min: 55, text: 'Atenção' },
    { min: 40, text: 'Gastando muito' }, { min: 25, text: 'Muito gasto' }, { min: 0, text: 'Crítico' },
  ];
  const phraseOf = sc => PHRASES.find(p => sc >= p.min).text;
  function zeroText(t) {
    const z = t.zero; if (!z) return '';
    if (z.kind === 'back') return z.days <= t.daysLeft ? `Volta ao zero em ${z.days} dia${z.days === 1 ? '' : 's'} nesse ritmo` : `Volta ao zero em ${z.days} dias, depois do fim do mês`;
    if (z.kind === 'never') return 'Nesse ritmo, não volta ao zero';
    if (z.kind === 'hit') return z.days <= 0 ? 'Chega no zero hoje nesse ritmo' : z.days >= t.daysLeft ? 'Nesse ritmo, o saldo dura o mês todo' : `Nesse ritmo, zera em ${z.days} dia${z.days === 1 ? '' : 's'}`;
    return 'Nesse ritmo, sobra dinheiro no fim do mês';
  }
  // versão minimalista: três etiquetas + uma frase dizendo onde está o problema
  const SHORT = sc => sc >= 85 ? 'Muito bem' : sc >= 70 ? 'Bem' : sc >= 55 ? 'Atenção' : sc >= 40 ? 'Gastando muito' : sc >= 25 ? 'Muito gasto' : 'Crítico';
  // o motivo mais direto do problema
  function problemText(t) {
    const lc = x => x.replace('Nesse ritmo, ', '').replace(/^./, c => c.toLowerCase());
    if (t.bal < 0) return `${fmt(Math.abs(t.bal))} no negativo, ${lc(zeroText(t))}`;
    if (t.used > t.free) return `já passou ${fmt(t.used - t.free)} do livre do mês`;
    if (t.pace > 1.05) { const d = +todayStr().slice(8); return t.pace > 2 ? `já usou ${t.free ? Math.round(t.used / t.free * 100) : 0}% do livre do mês em ${d} dia${d > 1 ? 's' : ''}` : `gastando ${Math.round((t.pace - 1) * 100)}% mais rápido que o normal`; }
    return lc(zeroText(t));
  }
  function renderThermo() {
    const el = $('#thermo-card');
    if (!showOpt('thermo')) { el.classList.add('hidden'); return; }
    const cash = thermoData('cash'), vr = thermoData('vr');
    if (!cash && !vr) { el.classList.add('hidden'); return; }
    const parts = [cash && { ...cash, title: 'Dinheiro' }, vr && { ...vr, title: 'VR' }].filter(Boolean);
    const wsum = parts.reduce((a, t) => a + Math.max(1, t.free), 0);
    const gScore = Math.round(parts.reduce((a, t) => a + t.score * Math.max(1, t.free), 0) / wsum);
    const list = parts.length > 1 ? parts.concat([{ scope: 'all', title: 'Geral', score: gScore, perDay: r2(parts.reduce((a, t) => a + t.perDay, 0)) }]) : parts;
    const worst = parts.reduce((a, t) => t.score < a.score ? t : a, parts[0]);
    el.classList.remove('hidden');
    const sel = list.find(t => t.scope === thermoSel);
    const msg = sel
      ? (sel.perDay > 0 ? `${sel.title}: dá para gastar até <b>${fmt(sel.perDay)}/dia</b> até o fim do mês.` : `${sel.title}: o livre do mês acabou. Só o essencial.`)
      : worst.score >= 70 ? `Tudo certo: ${zeroText(worst).toLowerCase().replace('nesse ritmo, ', '')}.`
      : `O problema está no <b>${worst.title}</b>: ${problemText(worst)}.`;
    el.innerHTML = `<div class="mood-pills">${list.map(t => `<button type="button" class="mood-pill ${thermoSel === t.scope ? 'on' : ''}" data-th="${t.scope}" style="--mc:${moodColor(t.score)}"><i></i><span>${t.title}</span><b>${SHORT(t.score)}</b></button>`).join('')}</div>
      <p class="mood-msg" style="--mc:${moodColor(sel ? sel.score : worst.score)}">${msg}</p>`;
    el.onclick = e => { const b = e.target.closest('[data-th]'); if (b) { thermoSel = thermoSel === b.dataset.th ? null : b.dataset.th; renderThermo(); } };
  }
  // alturas em pixels que somam exatamente a altura proporcional ao total (sem inflar com mínimos)
  function stackPx(vals, max, H) {
    const tot = vals.reduce((a, v) => a + Math.max(0, v), 0), target = Math.round(tot / max * H);
    if (!tot) return vals.map(() => 0);
    const raw = vals.map(v => Math.max(0, v) / tot * target), px = raw.map(Math.floor);
    let left = target - px.reduce((a, v) => a + v, 0);
    raw.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { px[i]++; left--; } });
    // tijolos muito finos ficam com 3px, tirando do maior (o total não muda)
    for (let i = 0; i < px.length; i++) if (vals[i] > 0 && px[i] < 3) { const big = px.indexOf(Math.max(...px)); const need = 3 - px[i]; if (px[big] - need >= 3) { px[big] -= need; px[i] = 3; } }
    return px;
  }
  // editar o tijolo verde (o livre) do mês — vazio volta ao automático
  async function editGreen(P) {
    const scope = P.vr ? 'vr' : 'cash', k = P.month, mes = mLong(k).toLowerCase();
    const v = await openDlg({ title: P.day ? `Livre por dia em ${mes}` : `Livre em ${mes}`,
      text: `${P.vr ? 'VR' : 'Dinheiro'} livre para gastar${P.fixedV ? ' (já sem parcelas e assinaturas)' : ''}. Automático: ${fmt(P.freeAuto)}${P.day ? '/dia' : ''}. Deixe vazio para voltar ao automático.`,
      icon: 'edit', ok: 'Salvar', input: { value: P.edited ? (+P.free).toFixed(2).replace('.', ',') : '', placeholder: (+P.freeAuto).toFixed(2).replace('.', ','), mode: 'decimal', allowEmpty: true } });
    if (v === null || v === true) return;
    db.pillarAdj ||= {}; db.pillarAdj[scope] ||= {};
    if (!String(v).trim()) { delete db.pillarAdj[scope][k]; save(); render(); toast('Verde de volta ao automático'); return; }
    const n = Parsers.parseAmount(v); if (!isFinite(n) || n < 0) { toast('Valor inválido'); return; }
    db.pillarAdj[scope][k] = { free: r2(P.day ? n * P.dim : n) };
    save(); render(); toast(`Livre${P.day ? ' por dia' : ''} em ${mes}: ${fmt(n)}`);
  }
  function renderPillar() {
    const el = $('#pillar-card');
    if (!showOpt('pillar')) { el.classList.add('hidden'); return; }
    const P = pillarData();
    if (!P.hasIncome && !P.bricks.length && !P.fixed.length) { el.classList.add('hidden'); return; }
    el.classList.remove('hidden');
    const leftTot = Math.max(P.have, P.fixedV);
    // as duas colunas na mesma régua: "você tem" (fixos + livre) × "saiu" (os mesmos fixos + consumo)
    const max = Math.max(leftTot, P.fixedV + P.used, 1), H = 230;
    const LH = stackPx(P.fixed.map(b => b.v).concat([P.free]), max, H), RH = stackPx(P.fixed.map(b => b.v).concat(P.bricks.map(b => b.v)), max, H);
    const freePx = Math.round(P.free / max * H) + LH.slice(0, P.fixed.length).reduce((a, v) => a + v, 0);
    const over = r2(P.used - P.free), pct = P.free ? Math.round(P.used / P.free * 100) : (P.used ? 999 : 0);
    const all = P.fixed.concat(P.bricks);
    const sel = all.find(b => b.id === pillarSel);
    const per = P.day ? 'hoje' : 'neste mês';
    const status = !P.hasIncome ? `Cadastre ${P.vr ? 'o VR' : 'sua renda'} em Renda para ver quanto ainda dá para gastar.`
      : over > 0 ? `Passou <b class="neg">${fmt(over)}</b> do que estava livre ${per}.`
      : pct >= 85 ? `Atenção: já usou <b>${pct}%</b> do livre. Sobram <b>${fmt(-over)}</b>.`
      : `Usou <b>${pct}%</b> do livre. Ainda sobram <b class="pos">${fmt(-over)}</b> ${per}.`;
    const hist = pillarHistory(P.vr ? 'vr' : 'cash');
    // histórico em pares de tijolinhos (você tem × saiu), todos os meses na mesma régua; no modo Dia, média por dia
    const hd = P.day, hv = (h, v) => hd ? r2(v / h.dim) : v;
    const HH = 110, hmax = Math.max(1, ...hist.map(h => hv(h, Math.max(h.have, h.fixed + h.used))));
    const histSel = hist.find(h => h.k === pillarHistSel);
    const trend = hist.length >= 2 ? (() => { const a = hist[hist.length - 2], z = hist[hist.length - 1]; const pa = a.free ? a.used / a.free : 0, pz = z.free ? z.used / z.free : 0; return pz < pa ? `<span class="pos">usando ${Math.round((pa - pz) * 100)} pontos a menos que no mês passado</span>` : pz > pa ? `<span class="neg">usando ${Math.round((pz - pa) * 100)} pontos a mais que no mês passado</span>` : 'igual ao mês passado'; })() : '';
    el.innerHTML = `<div class="card-head"><div><h3>Seu ${P.day ? 'dia' : 'mês'} em blocos</h3><p>Toque no verde para editar o valor; nos outros, para ver.</p></div>
        <div class="pl-segs">
          <div class="seg small pl-seg"><button type="button" data-ps="cash" class="${P.vr ? '' : 'active'}">Dinheiro</button><button type="button" data-ps="vr" class="${P.vr ? 'active' : ''}">VR</button></div>
          <div class="seg small pl-seg"><button type="button" data-pm="month" class="${P.day ? '' : 'active'}">Mês</button><button type="button" data-pm="day" class="${P.day ? 'active' : ''}">Dia</button></div>
          ${P.vr ? '' : `<div class="seg small pl-seg"><button type="button" data-pg="cat" class="${pillarGroup === 'cat' ? 'active' : ''}">Categoria</button><button type="button" data-pg="bank" class="${pillarGroup === 'bank' ? 'active' : ''}">Conta</button></div>`}
        </div></div>
      <div class="pillar-wrap">
        ${P.hasIncome ? `<div class="pl-limit" style="bottom:${34 + LH.reduce((a, v) => a + v, 0)}px"><span>você tem</span></div>` : ''}
        <div class="pl-stack" style="height:${H}px">
          ${P.fixed.map((b, i) => `<div class="pl-brick fixed ${pillarSel === b.id ? 'on' : ''}" data-pb="${b.id}" style="height:${LH[i]}px;background:${b.color}">${LH[i] >= 22 ? `<span>${esc(b.name)}</span>` : ''}</div>`).join('')}
          <div class="pl-have ${P.edited ? 'edited' : ''}" data-pedit="1" style="height:${Math.max(LH[P.fixed.length], 26)}px" role="button" aria-label="Editar o valor livre"><span>${fmt(P.free)} ${svg('edit')}</span></div>
        </div>
        <div class="pl-stack" style="height:${H}px">
          ${P.fixed.map((b, i) => `<div class="pl-brick fixed ${pillarSel === b.id ? 'on' : ''}" data-pb="${b.id}" style="height:${RH[i]}px;background:${b.color}">${RH[i] >= 22 ? `<span>${esc(b.name)}</span>` : ''}</div>`).join('')}
          ${P.bricks.map((b, i) => `<div class="pl-brick ${pillarSel === b.id ? 'on' : ''}" data-pb="${b.id}" style="height:${RH[P.fixed.length + i]}px;background:${b.color}">${RH[P.fixed.length + i] >= 22 ? `<span>${esc(b.name)}</span>` : ''}</div>`).join('') || (P.fixed.length ? '' : '<div class="pl-empty">Nada gasto ainda</div>')}
        </div>
        <small>${P.vr ? 'VR' : 'Você tem'} ${fmt(P.have)}</small><small>Saiu ${fmt(r2(P.fixedV + P.used))}</small>
      </div>
      <div class="pl-detail">${sel ? `<i style="background:${sel.color}"></i><span class="grow"><b>${esc(sel.name)}</b> · ${fmt(sel.v)}${P.have ? ` · ${Math.round(sel.v / P.have * 100)}% do que você tem` : ''}<small>${esc(sel.hint)}</small></span><button type="button" class="pl-only" data-only="${esc(sel.id)}">Ver só isso ›</button>`
        : `<span>${status}${P.edited ? ` <small>Verde editado por você (automático seria ${fmt(P.freeAuto)}).</small>` : ''}${P.card ? ` <small>Verde = sobrou no cartão até o mês passado (${fmt(P.carry)}) + entrou neste mês (${fmt(P.vrIn)}).</small>` : ''}${P.extraIn ? ` <small>Inclui ${fmt(P.extraIn)} de entradas que você registrou.</small>` : ''}</span>`}</div>
      <div class="pl-legend">${all.map(b => `<button type="button" data-pb="${b.id}" class="${pillarSel === b.id ? 'on' : ''} ${P.fixed.includes(b) ? 'fx' : ''}"><i style="background:${b.color}"></i>${esc(b.name)} <b>${fmt(b.v)}</b></button>`).join('')}
        ${P.paidInfo.map(x => `<button type="button" class="paid" data-only="bank:${x.id}"><i style="background:var(--in)"></i>✓ ${esc(x.name)} paga em ${shortDate(x.at)} <b>${fmt(x.total)}</b></button>`).join('')}</div>
      ${hist.length > 1 ? `<details class="pl-hist" ${pillarHistOpen ? 'open' : ''}><summary>Histórico dos blocos${hd ? ' (média por dia)' : ''} <small>${trend}</small></summary>
        <div class="hb-row">${hist.map(h => {
          const L = stackPx([hv(h, h.parc), hv(h, h.subs), hv(h, h.free)], hmax, HH), R = stackPx([hv(h, h.parc), hv(h, h.subs), hv(h, h.used)], hmax, HH);
          const over = h.used > h.free, p = h.free ? Math.round(h.used / h.free * 100) : 0;
          const col = (px, top, cls) => `<div class="hb-col">${px[0] ? `<i class="hb-fx" style="height:${px[0]}px;background:#ffb84d"></i>` : ''}${px[1] ? `<i class="hb-fx" style="height:${px[1]}px;background:#c084fc"></i>` : ''}${px[2] ? `<i class="${cls}" style="height:${px[2]}px"></i>` : ''}</div>`;
          return `<button type="button" class="hb-m ${pillarHistSel === h.k ? 'on' : ''} ${h.k === todayStr().slice(0, 7) ? 'now' : ''}" data-hm="${h.k}">
            <div class="hb-pair" style="height:${HH}px">${col(L, 0, 'hb-free')}${col(R, 0, over ? 'hb-used over' : 'hb-used')}</div>
            <span>${mShort(h.k)}</span><b class="${p > 100 ? 'neg' : p >= 85 ? 'warn' : 'pos'}">${p}%</b></button>`;
        }).join('')}</div>
        <p class="hb-info">${histSel ? `<b>${mLong(histSel.k)}</b>: você tinha ${fmt(hv(histSel, histSel.have))}${hd ? '/dia' : ''} (${fmt(hv(histSel, histSel.fixed))} de fixos + ${fmt(hv(histSel, histSel.free))} livres) e saiu ${fmt(hv(histSel, histSel.fixed + histSel.used))}${hd ? '/dia' : ''}. Usou ${histSel.free ? Math.round(histSel.used / histSel.free * 100) : 0}% do livre.` : 'Em cada mês: à esquerda o que você tinha, à direita o que saiu. Toque num mês.'}</p>
        <p class="ph-leg"><i style="background:#ffb84d"></i>parcelas <i style="background:#c084fc"></i>assinaturas <i class="hb-free"></i>livre <i class="hb-used"></i>consumo · % = quanto do livre foi usado</p></details>` : ''}`;
    el.onclick = e => {
      if (e.target.closest('[data-pedit]')) { editGreen(P); return; }
      const hm = e.target.closest('[data-hm]'); if (hm) { pillarHistSel = pillarHistSel === hm.dataset.hm ? null : hm.dataset.hm; pillarHistOpen = true; renderPillar(); return; }
      if (e.target.closest('.pl-hist > summary')) { setTimeout(() => { pillarHistOpen = !!el.querySelector('.pl-hist')?.open; }, 0); return; }
      const sc = e.target.closest('[data-ps]'); if (sc) { pillarScope = sc.dataset.ps; pillarSel = null; renderPillar(); return; }
      const m = e.target.closest('[data-pm]'); if (m) { pillarMode = m.dataset.pm; pillarSel = null; renderPillar(); return; }
      const g = e.target.closest('[data-pg]'); if (g) { pillarGroup = g.dataset.pg; pillarSel = null; renderPillar(); return; }
      const o = e.target.closest('[data-only]'); if (o) {
        const id = o.dataset.only;
        if (id.startsWith('bank:')) { openFocus({ kind: 'bank', id: id.slice(5), onlyCons: !P.vr }); return; }
        const br = all.find(x => x.id === id); if (!br) return;
        openFocus(br.id === 'parc' ? { kind: 'parc' } : br.id === 'subs' ? { kind: 'subs' } : { kind: 'cat', id: br.id, cats: br.rest || [br.id], vr: P.vr });
        return;
      }
      const b = e.target.closest('[data-pb]'); if (b) { pillarSel = pillarSel === b.dataset.pb ? null : b.dataset.pb; if (navigator.vibrate) navigator.vibrate(6); renderPillar(); }
    };
  }
  /* ---------- Só isso: uma fatura, uma conta, uma categoria, as parcelas ou as assinaturas ---------- */
  let focus = null;
  function focusRows(f) {
    const k = f.month, rows = [];
    if (f.kind === 'parc') {
      for (const p of parcs()) for (let i = 0; i < p.n; i++) { const d = parcDate(p, i); if (d.slice(0, 7) === k) rows.push({ date: d, desc: `${p.name} (${i + 1}/${p.n})`, amount: -parcValue(p, i), cat: p.cat || 'compras', bank: p.bank, open: () => openParc(p), fut: d > todayStr() }); }
      const pKeys = new Set(parcs().map(p => p.src).filter(Boolean));
      for (const t of db.txs) if (!t.off && t.amount < 0 && t.date.slice(0, 7) === k && parcParse(t) && !(pKeys.size && pKeys.has(parcKeyOf(t))) && !isVRtx(t)) rows.push({ ...t, open: () => openTxInfo(t.id) });
    } else if (f.kind === 'subs') {
      for (const x of subs()) { const d = subDate(x, k); if (x.start && d >= x.start && !(x.end && d > x.end)) rows.push({ date: d, desc: x.name, amount: -x.value, cat: x.cat || 'assinaturas', bank: x.bank, open: () => openSub(x), fut: d > todayStr() }); }
    } else {
      const src = db.txs.concat(virtualParcels(), virtualSubs());
      for (const t of src) {
        if (t.off || t.date.slice(0, 7) !== k) continue;
        if (f.kind === 'bank') { if ((t.bank || '') !== f.id) continue; if (f.onlyCons && !consumes(t)) continue; }
        if (f.kind === 'cat') { if (t.virtual || !(f.vr ? (t.amount < 0 && !isNeutral(t) && isVRtx(t)) : consumes(t)) || !f.cats.includes(t.cat)) continue; }
        rows.push({ ...t, open: () => t.parc ? openParc(parcs().find(p => p.id === t.parc)) : t.sub ? openSub(subs().find(x => x.id === t.sub)) : openTxInfo(t.id) });
      }
    }
    return rows.sort((a, b) => (b.date + (b.time || '')).localeCompare(a.date + (a.time || '')));
  }
  function openFocus(f) {
    focus = { month: todayStr().slice(0, 7), sub: null, ...f };
    renderFocus();
    $('#focus-sheet').classList.remove('hidden'); $('#focus-backdrop').classList.remove('hidden');
    $('#focus-sheet').scrollTop = 0;
  }
  const closeFocus = () => { focus = null; $('#focus-sheet').classList.add('hidden'); $('#focus-backdrop').classList.add('hidden'); };
  function renderFocus() {
    const f = focus; if (!f) return;
    const b = f.kind === 'bank' ? bankById(f.id) : null;
    $('#focus-title').textContent = f.kind === 'parc' ? 'Parcelas' : f.kind === 'subs' ? 'Assinaturas' : f.kind === 'bank' ? bankBrickName(b) : f.cats.length > 1 ? 'Outros consumos' : CAT[f.id]?.name || 'Categoria';
    $('#focus-icon').innerHTML = f.kind === 'bank' ? (b ? mono(b, 'big') : '') : tile(f.kind === 'parc' ? 'compras' : f.kind === 'subs' ? 'assinaturas' : f.cats.length > 1 ? 'outros' : f.id, 'big');
    $('#focus-sub').textContent = f.kind === 'bank' ? (f.onlyCons ? 'só o consumo (sem parcelas, assinaturas e VR)' : `${TYPES[b?.type]?.name || ''} · só esta ${b?.type === 'credito' ? 'fatura' : 'conta'}`) : f.kind === 'cat' ? (f.vr ? 'só esta categoria, no VR' : 'só esta categoria, sem VR') : 'só o que cai neste mês';
    $('#focus-month').textContent = mLong(f.month);
    let rows = focusRows(f);
    // divisão: por categoria (numa conta) ou por conta (numa categoria)
    const by = {};
    for (const r of rows) if (r.amount < 0) { const key = f.kind === 'bank' ? r.cat : r.bank || ''; by[key] = r2((by[key] || 0) - r.amount); }
    const chips = Object.entries(by).sort((a, z) => z[1] - a[1]);
    if (f.sub != null) rows = rows.filter(r => (f.kind === 'bank' ? r.cat : r.bank || '') === f.sub);
    const out = r2(rows.filter(r => r.amount < 0).reduce((a, r) => a - r.amount, 0)), inn = r2(rows.filter(r => r.amount > 0).reduce((a, r) => a + r.amount, 0));
    const fut = rows.filter(r => r.fut).length;
    $('#focus-tot').innerHTML = `<div><small>${b?.type === 'credito' ? 'Fatura do mês' : 'Saiu'}</small><b class="out">${fmt(out)}</b></div>${inn ? `<div><small>${b?.type === 'credito' ? 'Pagamentos/estornos' : 'Entrou'}</small><b class="in">${fmt(inn)}</b></div>` : ''}<div><small>Itens</small><b>${rows.length}${fut ? ` <em>(${fut} a vencer)</em>` : ''}</b></div>`;
    $('#focus-chips').innerHTML = chips.length > 1 ? chips.map(([key, v]) => { const nm = f.kind === 'bank' ? (CAT[key]?.name || 'Outros') : bankBrickName(bankById(key)); const col = f.kind === 'bank' ? CAT[key]?.color : bankById(key) ? acctColor(bankById(key)) : '#8a90a2'; return `<button type="button" class="${f.sub === key ? 'on' : ''}" data-fsub="${esc(key)}"><i style="background:${col || '#8a90a2'}"></i>${esc(nm)} <b>${fmt(v)}</b></button>`; }).join('') : '';
    const list = rows.slice(0, 300);
    $('#focus-list').innerHTML = list.length ? list.map((r, i) => { const bb = bankById(r.bank); return `<button type="button" class="tx focus-row ${r.fut ? 'fut' : ''}" data-fi="${i}">${tile(r.cat)}<div class="t"><div class="d">${esc(r.desc)}</div><div class="m">${shortDate(r.date)}${r.time ? ' · ' + r.time : ''} · ${esc(CAT[r.cat]?.name || '')}${f.kind !== 'bank' && bb ? ' · ' + esc(bankBrickName(bb)) : ''}${r.fut ? ' · a vencer' : ''}</div></div><div class="a ${r.amount > 0 ? 'in' : 'out'}">${r.amount > 0 ? '+' : '−'} ${fmt(Math.abs(r.amount))}</div></button>`; }).join('') : `<p class="muted-note">Nada em ${mLong(f.month).toLowerCase()}.</p>`;
    $('#focus-list').onclick = e => { const el = e.target.closest('[data-fi]'); if (el) list[+el.dataset.fi]?.open?.(); };
    renderCycle();
    renderRecon();
  }
  // ----- fatura do cartão: aberta, paga, histórico -----
  function renderCycle() {
    const el = $('#focus-cycle'), f = focus;
    const b = f && f.kind === 'bank' ? bankById(f.id) : null;
    if (!b || b.type !== 'credito') { el.innerHTML = ''; return; }
    const o = cardOpen(b.id), c = cardCfg(b.id), paid = (c.paid || []).slice().reverse();
    const lc = lastClosing(b.id);
    el.innerHTML = `<div class="cycle">
      <div class="cy-top"><div class="grow"><small>Fatura aberta desde ${shortDate(o.from)}</small><b>${fmt(o.total)}</b><em>${o.txs.length} compra${o.txs.length === 1 ? '' : 's'}${c.closeDay ? ` · fecha todo dia ${c.closeDay}` : ''}</em></div>
        <button type="button" class="cta small" data-cy="paid">✓ Fatura paga</button></div>
      <div class="cy-bricks">${o.txs.length ? (() => { const by = {}; for (const t of o.txs) by[t.cat] = (by[t.cat] || 0) - t.amount; return Object.entries(by).sort((x, y) => y[1] - x[1]).map(([k, v]) => `<i title="${esc(CAT[k]?.name || '')}" style="flex:${Math.max(1, v)};background:${CAT[k]?.color || '#8a90a2'}"></i>`).join(''); })() : '<span>Fatura zerada: nenhuma compra nova ainda</span>'}</div>
      <div class="cy-links"><button type="button" class="link" data-cy="close">${c.closeDay ? `Fecha dia ${c.closeDay} · mudar` : 'Informar dia de fechamento'}</button>${paid.length ? `<button type="button" class="link" data-cy="undo">Desfazer último pagamento</button>` : ''}</div>
      ${paid.length ? `<details class="cy-hist"><summary>Faturas pagas <b>${paid.length}</b></summary>${paid.map((x, i) => { const prev = paid[i + 1]; const delta = prev ? r2(x.total - prev.total) : null; return `<div class="cy-row"><span>${shortDate(x.from)} a ${shortDate(x.to)}<small>paga em ${shortDate(x.at)}</small></span><b>${fmt(x.total)}${delta != null ? `<small class="${delta > 0 ? 'neg' : 'pos'}">${delta > 0 ? '▲' : '▼'} ${fmt(Math.abs(delta))}</small>` : ''}</b></div>`; }).join('')}</details>` : ''}
    </div>`;
  }
  async function cycleAction(act, bankId = focus?.id) {
    const b = bankById(bankId); if (!b) return;
    db.cards ||= {}; db.cards[b.id] ||= { paid: [] }; const c = db.cards[b.id]; c.paid ||= [];
    if (act === 'close') {
      const v = await openDlg({ title: 'Dia de fechamento', text: `Em que dia a fatura do ${b.name} fecha? Depois desse dia, as compras entram na fatura seguinte. Deixe vazio para não usar.`, icon: 'card', ok: 'Salvar', input: { value: c.closeDay ? String(c.closeDay) : '', placeholder: 'ex.: 3', mode: 'numeric', allowEmpty: true } });
      if (v === null || v === true) return; const n = parseInt(v, 10);
      if (n >= 1 && n <= 31) c.closeDay = n; else delete c.closeDay;
      save(); render(); renderFocus(); return;
    }
    if (act === 'undo') {
      const last = c.paid.pop(); save(); render(); renderFocus(); toast(last ? `Pagamento de ${shortDate(last.at)} desfeito: a fatura voltou a ficar aberta` : 'Nada para desfazer'); return;
    }
    // fatura paga: até quando ela vai? a partir de quando começa a nova?
    const today = todayStr(), from = cycleStart(b.id), lc = lastClosing(b.id);
    const opts = [
      { id: 'today', label: `Até hoje: a nova começa amanhã` },
      { id: 'month', label: `Até o fim do mês passado: a nova começa no dia 1` },
      ...(lc && lc >= from ? [{ id: 'close', label: `Até o fechamento (${shortDate(lc)})` }] : []),
      { id: 'pick', label: 'Escolher a data em que a fatura fechou' },
    ];
    const ch = await pickChoice(`Fatura ${b.name} paga: ela ia até quando?`, opts, null);
    if (!ch) return;
    let to = ch === 'today' ? today : ch === 'month' ? addDays(today.slice(0, 8) + '01', -1) : ch === 'close' ? lc : await pickDate(today, { title: 'A fatura fechou em' });
    if (!to) return;
    if (to < addDays(from, -1)) to = addDays(from, -1);
    const total = r2(db.txs.concat(virtualParcels(), virtualSubs()).filter(t => !t.off && t.bank === b.id && t.amount < 0 && !isNeutral(t) && t.date >= from && t.date <= to).reduce((a, t) => a - t.amount, 0));
    c.paid.push({ at: today, from, to, total });
    save(); render(); renderFocus();
    toast(`Fatura de ${fmt(total)} marcada como paga. A nova começa em ${shortDate(addDays(to, 1))}`);
  }
  $('#focus-cycle').addEventListener('click', e => { const b = e.target.closest('[data-cy]'); if (b) cycleAction(b.dataset.cy); });

  // ----- saldo de cada conta (o VR é saldo, não fatura) -----
  const isVRbank = b => !!b && ['vr', 'va'].includes(b.type);
  // com um só cartão de vale, o saldo dele é o "disponível no VR" (o mesmo número no app todo)
  function vrLinked(b) { return isVRbank(b) && db.banks.filter(isVRbank).length === 1 ? availableToSpend('vr') : null; }
  function bankNow(b) {
    const A = vrLinked(b); if (A) return A.avail;
    return r2((+b.initial || 0) + active().filter(t => t.bank === b.id).reduce((s, t) => s + t.amount, 0));
  }

  // ----- conferir com o banco: o que está no app × o que o banco mostra -----
  const reconOf = (bankId, k) => db.recon?.[bankId]?.[k] || null;
  function appValueFor(b, k) {
    const isCard = b.type === 'credito';
    const all = db.txs.concat(virtualParcels(), virtualSubs()).filter(t => !t.off && t.bank === b.id);
    if (isCard) return r2(all.filter(t => t.date.slice(0, 7) === k && !isNeutral(t) && (t.amount < 0 || t.adj)).reduce((a, t) => a - t.amount, 0));
    if (k === todayStr().slice(0, 7) && vrLinked(b)) return bankNow(b);
    const end = k === todayStr().slice(0, 7) ? todayStr() : `${k}-${pad(dimOf(k + '-01'))}`;
    return r2((+b.initial || 0) + active().filter(t => t.bank === b.id && t.date <= end).reduce((a, t) => a + t.amount, 0));
  }
  // compara item a item (mesmo valor, até 3 dias de diferença)
  function reconDiff(b, k, items) {
    const isCard = b.type === 'credito';
    const app = db.txs.concat(virtualParcels(), virtualSubs()).filter(t => !t.off && t.bank === b.id && t.date.slice(0, 7) === k && (isCard ? t.amount < 0 && !isNeutral(t) : true));
    const used = new Set(), onlyBank = [], ok = [], diff = [];
    const near = (t, it, days) => Math.sign(t.amount) === Math.sign(it.amount) && Math.abs(pd(t.date) - pd(it.date)) <= days * 86400000;
    // 1) certo: mesmo valor, até 3 dias de diferença
    for (const it of items) {
      const j = app.findIndex((t, i) => !used.has(i) && near(t, it, 3) && Math.abs(Math.abs(t.amount) - Math.abs(it.amount)) < 0.005);
      if (j >= 0) { used.add(j); ok.push({ bank: it, app: app[j] }); } else onlyBank.push(it);
    }
    // 2) confuso: parece o mesmo gasto, mas com valor diferente (mesmo nome, ou valor até 15% diferente no mesmo dia)
    const word = d => norm(merchant(d)).split(' ')[0];
    const stillBank = [];
    for (const it of onlyBank) {
      const j = app.findIndex((t, i) => !used.has(i) && near(t, it, 3) && (word(t.desc) === word(it.desc) || (Math.abs(Math.abs(t.amount) - Math.abs(it.amount)) / Math.abs(it.amount) <= 0.15 && near(t, it, 1))));
      if (j >= 0) { used.add(j); diff.push({ bank: it, app: app[j] }); } else stillBank.push(it);
    }
    return { ok, diff, onlyBank: stillBank, onlyApp: app.filter((_, i) => !used.has(i)) };
  }
  let reconSel = null;
  function renderRecon() {
    const f = focus, el = $('#focus-recon');
    if (!f || f.kind !== 'bank') { el.innerHTML = ''; return; }
    const b = bankById(f.id); if (!b) { el.innerHTML = ''; return; }
    const isCard = b.type === 'credito', what = isCard ? 'a fatura' : 'o saldo', k = f.month;
    const r = reconOf(b.id, k), appV = appValueFor(b, k);
    if (!r) {
      el.innerHTML = `<div class="recon empty"><div class="grow"><b>Conferir com o banco</b><small>O ${isCard ? 'valor da fatura' : 'saldo'} no app do banco está diferente? Digite quanto o banco mostra ou anexe ${isCard ? 'a fatura' : 'o extrato'}: a diferença aparece em tijolinhos.</small></div>
        <div class="recon-btns"><button type="button" class="ghost small" data-rc="type">Digitar valor do banco</button><button type="button" class="cta small" data-rc="file">Anexar ${isCard ? 'fatura' : 'extrato'}</button></div></div>`;
      return;
    }
    const bankV = r2(r.v), diff = r2(bankV - appV), max = Math.max(appV, bankV, 1), H = 150, h = v => Math.round(Math.abs(v) / max * H);
    const ok = Math.abs(diff) < 0.01;
    const lower = Math.min(appV, bankV);
    const col = (label, v, isBank) => `<div class="rc-col"><div class="rc-stack" style="height:${H}px">
        <div class="rc-base ${isBank ? 'bank' : 'app'}" style="height:${h(lower)}px"></div>
        ${!ok && v > lower ? `<div class="rc-diff ${diff > 0 ? 'more' : 'less'}" style="height:${Math.max(2, h(v) - h(lower))}px">${h(v) - h(lower) >= 18 ? `<span>+${fmt(Math.abs(diff))}</span>` : `<span class="rc-out">+${fmt(Math.abs(diff))}</span>`}</div>` : ''}
      </div><b>${fmt(v)}</b><small>${label}</small></div>`;
    const d = r.items ? reconDiff(b, k, r.items) : null;
    if (d) return renderReconItems(b, k, r, d, appV, bankV);
    const listHtml = (arr, title, cls) => arr.length ? `<details class="rc-list ${cls}"><summary>${title} <b>${arr.length}</b> · ${fmt(arr.reduce((a, t) => a + Math.abs(t.amount), 0))}</summary>${arr.slice(0, 60).map(t => `<div class="rc-it"><span>${shortDate(t.date)} · ${esc(t.desc)}</span><b>${t.amount > 0 ? '+' : '−'} ${fmt(Math.abs(t.amount))}</b></div>`).join('')}</details>` : '';
    el.innerHTML = `<div class="recon">
      <div class="rc-head"><b>Conferência com o banco</b><small>${r.file ? `fatura anexada: ${esc(r.file)}` : 'valor digitado por você'} · ${fmtWhen(r.at)}</small></div>
      <div class="rc-cols">${col(`no app (${isCard ? 'fatura' : 'saldo'})`, appV, false)}${col(`no banco`, bankV, true)}</div>
      <p class="rc-msg ${ok ? 'ok' : diff > 0 ? 'more' : 'less'}">${ok ? 'Bateu: o app e o banco mostram o mesmo valor.'
        : diff > 0 ? `O banco mostra <b>${fmt(diff)}</b> a mais${isCard ? ': há gastos na fatura que ainda não estão no app' : ''}.`
        : `O app mostra <b>${fmt(-diff)}</b> a mais que o banco${isCard ? ': há lançamentos no app que não estão na fatura (ou ainda vão entrar)' : ''}.`}</p>
      ${d ? listHtml(d.onlyBank, 'No banco e não no app', 'more') + listHtml(d.onlyApp, 'No app e não no banco', 'less') : ''}
      ${d && d.onlyBank.length ? `<button type="button" class="cta small" data-rc="add">Lançar no app os ${d.onlyBank.length} que faltam</button>` : ''}
      ${ok ? '' : fixBtns(diff, isCard)}
      <div class="recon-btns"><button type="button" class="ghost small" data-rc="type">Mudar valor</button><button type="button" class="ghost small" data-rc="file">Anexar ${isCard ? 'fatura' : 'extrato'}</button><button type="button" class="ghost small danger" data-rc="del">Apagar</button></div>
    </div>`;
  }
  // Início: faturas (e saldos) que não batem com o banco
  function renderFatDiv() {
    const el = $('#fat-div'); if (!el) return;
    const k = todayStr().slice(0, 7), order = { conta: 0, poupanca: 0, carteira: 1, vr: 2, va: 2, credito: 3 };
    const all = [...db.banks].sort((a, b) => (order[a.type] ?? 1) - (order[b.type] ?? 1));
    const banks = all.filter(b => !b.noRecon && !vrLinked(b)), hidden = all.filter(b => b.noRecon);
    if (!all.length) { el.innerHTML = ''; return; }
    // divergências de meses anteriores que ficaram abertas também aparecem
    const old = [];
    for (const b of banks) if (!vrLinked(b)) for (const [m, r] of Object.entries(db.recon?.[b.id] || {})) if (m !== k) { const d = r2(r.v - appValueFor(b, m)); if (Math.abs(d) >= 0.01) old.push({ b, m, d }); }
    let nDiv = old.length, nOk = 0, nCheck = 0;
    const what = b => b.type === 'credito' ? 'Fatura' : isVRbank(b) ? 'Saldo do vale' : 'Saldo';
    const x = id => `<button type="button" class="fd-x" data-fd-hide="${id}" aria-label="Tirar da conferência" title="Tirar da conferência"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
    const row = (b, inner, attrs, cls = '') => `<div class="fd-item"><button type="button" class="fd-row ${cls}" ${attrs}>${mono(b)}${inner}</button>${x(b.id)}</div>`;
    const rows = banks.map(b => {
      nCheck++;
      const r = reconOf(b.id, k), appV = appValueFor(b, k);
      if (!r) return row(b, `<span class="grow"><b>${esc(acctLabel(b))}</b><small>${what(b)} no app: ${fmt(appV)}</small></span><span class="fd-st todo">conferir</span>`, `data-fd-set="${b.id}"`);
      const d = r2(r.v - appV);
      if (Math.abs(d) < 0.01) { nOk++; return row(b, `<span class="grow"><b>${esc(acctLabel(b))}</b><small>${what(b)}: ${fmt(appV)} no app e no banco</small></span><span class="fd-st ok">✓ bate</span>`, `data-fd="${b.id}" data-fk="${k}"`); }
      nDiv++;
      return row(b, `<span class="grow"><b>${esc(acctLabel(b))}</b><small>${what(b)}: app ${fmt(appV)} · banco ${fmt(r.v)}</small></span><span class="fd-st ${d > 0 ? 'more' : 'less'}">${d > 0 ? 'faltam' : 'sobram'}<br>${fmt(Math.abs(d))}</span>`, `data-fd="${b.id}" data-fk="${k}"`, 'div');
    }).join('') + old.map(o => row(o.b, `<span class="grow"><b>${esc(acctLabel(o.b))}</b><small>${what(o.b)} de ${mLong(o.m).toLowerCase()}</small></span><span class="fd-st ${o.d > 0 ? 'more' : 'less'}">${o.d > 0 ? 'faltam' : 'sobram'}<br>${fmt(Math.abs(o.d))}</span>`, `data-fd="${o.b.id}" data-fk="${o.m}"`, 'div')).join('');
    const sub = nDiv ? `${nDiv} com divergência · toque para ajustar até zerar` : nCheck && nOk === nCheck ? 'Tudo bate com o banco este mês' : banks.length ? 'Digite o valor real de cada conta e cartão' : 'Nenhuma conta na conferência';
    let open = !!nDiv || matchMedia('(min-width: 1024px)').matches; try { if (!open) open = localStorage.getItem(STORE_KEY + ':fdOpen') === '1'; } catch (e) {}
    const foot = `<div class="fd-foot">${hidden.length ? `<button type="button" class="link" data-fd-back>${hidden.length} fora da conferência: ${hidden.map(b => esc(b.name)).join(', ')} · trazer de volta</button>` : `<small>Toque no × para tirar da conferência uma conta que você não usa (ex.: conta sem saldo, cartão sem fatura).</small>`}</div>`;
    el.innerHTML = `<details class="card fd-card ${nDiv ? 'has-div' : ''}" ${open ? 'open' : ''}><summary class="card-head"><div><h3>${nDiv ? 'Divergência com o banco' : 'Conferir com o banco'}</h3><p>${sub}</p></div>${nDiv ? `<span class="fd-count">${nDiv}</span>` : ''}<svg class="fd-chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></summary>${rows}${foot}</details>`;
    el.querySelector('details').addEventListener('toggle', ev => { if (!nDiv) try { localStorage.setItem(STORE_KEY + ':fdOpen', ev.target.open ? '1' : '0'); } catch (e) {} });
    el.querySelectorAll('[data-fd]').forEach(b => b.addEventListener('click', () => openFocus({ kind: 'bank', id: b.dataset.fd, month: b.dataset.fk })));
    el.querySelectorAll('[data-fd-set]').forEach(b => b.addEventListener('click', () => reconAction('type', b.dataset.fdSet, k)));
    el.querySelectorAll('[data-fd-hide]').forEach(b => b.addEventListener('click', () => toggleRecon(b.dataset.fdHide)));
    el.querySelector('[data-fd-back]')?.addEventListener('click', async () => {
      const id = hidden.length === 1 ? hidden[0].id : await pickChoice('Trazer de volta para a conferência', hidden.map(b => ({ id: b.id, label: acctLabel(b), html: mono(b) })), null);
      if (id) toggleRecon(id);
    });
  }
  // tirar (ou trazer de volta) uma conta do quadro "Conferir com o banco"
  function toggleRecon(id) {
    const b = bankById(id); if (!b) return;
    if (b.noRecon) delete b.noRecon; else b.noRecon = true;
    try { localStorage.setItem(STORE_KEY + ':fdOpen', '1'); } catch (e) {}
    save(); renderFatDiv();
    toast(b.noRecon ? `${b.name} saiu da conferência` : `${b.name} voltou para a conferência`);
  }
  // quadro de divergência: completar com o que faltou ou zerar com um ajuste
  const fixBtns = (diff, isCard) => `<div class="rc-fix"><small>${isCard ? (diff > 0 ? `Faltam <b>${fmt(diff)}</b> de gastos no app.` : `Sobram <b>${fmt(-diff)}</b> de gastos no app.`) : (diff > 0 ? `O banco tem <b>${fmt(diff)}</b> a mais que o app.` : `O app tem <b>${fmt(-diff)}</b> a mais que o banco.`)} Complete com o que faltou ou zere com um ajuste.</small>
      <div class="recon-btns"><button type="button" class="ghost small" data-rc="comp">${isCard ? (diff > 0 ? 'Complementar' : 'Abater') : (diff > 0 ? 'Lançar entrada' : 'Lançar gasto')}</button><button type="button" class="cta small" data-rc="zero">Zerar diferença</button></div></div>`;
  // fatura anexada: cada compra vira um tijolinho de acordo com a situação
  function renderReconItems(b, k, r, d, appV, bankV) {
    const isCard = b.type === 'credito', A = x => Math.abs(x.amount);
    const groups = [
      { id: 'ok', name: 'Declarado certo', color: '#5ee49a', bank: r2(d.ok.reduce((a, x) => a + A(x.bank), 0)), app: r2(d.ok.reduce((a, x) => a + A(x.app), 0)), n: d.ok.length },
      { id: 'diff', name: 'Valor diferente', color: '#ffd166', bank: r2(d.diff.reduce((a, x) => a + A(x.bank), 0)), app: r2(d.diff.reduce((a, x) => a + A(x.app), 0)), n: d.diff.length },
      { id: 'miss', name: 'Faltou declarar', color: '#ff7a6b', bank: r2(d.onlyBank.reduce((a, x) => a + A(x), 0)), app: 0, n: d.onlyBank.length },
      { id: 'extra', name: 'Declarado a mais', color: '#b794ff', bank: 0, app: r2(d.onlyApp.reduce((a, x) => a + A(x), 0)), n: d.onlyApp.length },
    ];
    const tb = r2(groups.reduce((a, g) => a + g.bank, 0)), ta = r2(groups.reduce((a, g) => a + g.app, 0));
    const max = Math.max(tb, ta, 1), H = 170;
    const stack = side => { const gs = groups.filter(g => g[side] > 0), px = stackPx(gs.map(g => g[side]), max, H); return gs.map((g, i) => `<div class="rc-brick ${reconSel === g.id ? 'on' : ''}" data-rs="${g.id}" style="height:${px[i]}px;background:${g.color}">${px[i] >= 20 ? `<span>${fmt(g[side])}</span>` : ''}</div>`).join(''); };
    const sel = groups.find(g => g.id === reconSel);
    const row = (t, extra = '') => `<div class="rc-it"><span>${shortDate(t.date)} · ${esc(t.desc)}</span><b>${t.amount > 0 ? '+' : '−'} ${fmt(Math.abs(t.amount))}</b>${extra}</div>`;
    let listHtml = '';
    if (sel?.id === 'ok') listHtml = d.ok.map(x => row(x.app)).join('');
    if (sel?.id === 'diff') listHtml = d.diff.map((x, i) => `<div class="rc-pair"><div><small>No banco</small>${row(x.bank)}</div><div><small>No app</small>${row(x.app)}</div><button type="button" class="ghost small" data-rfix="${i}">Usar o valor do banco (${fmt(Math.abs(x.bank.amount))})</button></div>`).join('');
    if (sel?.id === 'miss') listHtml = d.onlyBank.map(x => row(x)).join('') + (d.onlyBank.length ? `<button type="button" class="cta small" data-rc="add">Lançar no app os ${d.onlyBank.length} que faltam</button>` : '');
    if (sel?.id === 'extra') listHtml = d.onlyApp.map((x, i) => `<div class="rc-it tap" data-rx="${i}"><span>${shortDate(x.date)} · ${esc(x.desc)}</span><b>− ${fmt(Math.abs(x.amount))}</b></div>`).join('') + (d.onlyApp.length ? `<small class="rc-tip">Toque num item para corrigir ou desligar (pode ser algo que ainda vai entrar na próxima fatura).</small>` : '');
    const diffV = r2(bankV - appV), okAll = Math.abs(diffV) < 0.01 && !d.diff.length && !d.onlyBank.length && !d.onlyApp.length;
    $('#focus-recon').innerHTML = `<div class="recon">
      <div class="rc-head"><b>Fatura × o que você declarou</b><small>${esc(r.file)} · ${fmtWhen(r.at)} · toque num tijolinho</small></div>
      <div class="rc-cols items">
        <div class="rc-col"><div class="rc-stack" style="height:${H}px">${stack('bank')}</div><b>${fmt(tb)}</b><small>na fatura</small></div>
        <div class="rc-col"><div class="rc-stack" style="height:${H}px">${stack('app')}</div><b>${fmt(ta)}</b><small>declarado no app</small></div>
      </div>
      <div class="rc-legend">${groups.map(g => `<button type="button" class="${reconSel === g.id ? 'on' : ''}" data-rs="${g.id}" ${g.n ? '' : 'disabled'}><i style="background:${g.color}"></i>${g.name} <b>${g.n}</b></button>`).join('')}</div>
      <p class="rc-msg ${okAll ? 'ok' : diffV > 0 ? 'more' : 'less'}">${okAll ? 'Tudo bateu: cada compra da fatura está declarada certinho.'
        : `${d.onlyBank.length ? `<b>${d.onlyBank.length}</b> compra${d.onlyBank.length > 1 ? 's' : ''} da fatura não ${d.onlyBank.length > 1 ? 'foram declaradas' : 'foi declarada'}. ` : ''}${d.diff.length ? `<b>${d.diff.length}</b> com valor diferente. ` : ''}${d.onlyApp.length ? `<b>${d.onlyApp.length}</b> no app que não ${d.onlyApp.length > 1 ? 'estão' : 'está'} na fatura. ` : ''}Diferença total: ${fmt(Math.abs(diffV))} ${diffV > 0 ? 'a mais no banco' : diffV < 0 ? 'a mais no app' : ''}.`}</p>
      ${sel ? `<div class="rc-sel"><div class="rc-sel-h"><i style="background:${sel.color}"></i><b>${sel.name}</b> <small>${sel.n} item${sel.n === 1 ? '' : 's'}</small></div>${listHtml || '<small>Nada aqui.</small>'}</div>` : ''}
      ${Math.abs(bankV - appV) >= 0.01 ? fixBtns(r2(bankV - appV), isCard) : ''}
      <div class="recon-btns"><button type="button" class="ghost small" data-rc="export">Exportar conferência</button><button type="button" class="ghost small" data-rc="file">Anexar outra ${isCard ? 'fatura' : 'extrato'}</button><button type="button" class="ghost small" data-rc="type">Digitar valor</button><button type="button" class="ghost small danger" data-rc="del">Apagar</button></div>
    </div>`;
    $('#focus-recon').onclick2 = { d };
  }
  async function reconAction(act, bankId = focus?.id, month = focus?.month) {
    const b = bankById(bankId); if (!b) return;
    const isCard = b.type === 'credito', k = month || todayStr().slice(0, 7), isVR = ['vr', 'va'].includes(b.type);
    db.recon ||= {}; db.recon[b.id] ||= {};
    if (act === 'type') {
      const cur = reconOf(b.id, k);
      const v = await openDlg({ title: isCard ? `Fatura de ${mLong(k).toLowerCase()} no banco` : `Saldo no banco`, text: isCard ? 'Quanto o app do banco mostra de fatura neste mês?' : `Quanto o app ${isVR ? 'do vale' : 'do banco'} mostra de saldo${k === todayStr().slice(0, 7) ? ' agora' : ` no fim de ${mLong(k).toLowerCase()}`}?`, icon: 'bank', ok: 'Conferir', input: { value: cur ? (+cur.v).toFixed(2).replace('.', ',') : '', placeholder: '0,00', mode: 'decimal' } });
      if (typeof v !== 'string') return;
      const n = Parsers.parseAmount(v); if (!isFinite(n)) { toast('Valor inválido'); return; }
      db.recon[b.id][k] = { v: isCard ? Math.abs(n) : n, at: new Date().toISOString(), ...(cur?.items ? { items: cur.items, file: cur.file } : {}) };
      save(); renderFocus(); renderFatDiv();
      const left = r2(db.recon[b.id][k].v - appValueFor(b, k));
      if (!focus && Math.abs(left) < 0.01) toast(`${acctLabel(b)}: bate com o ${isVR ? 'vale' : 'banco'}`);
      return;
    }
    if (act === 'del') { delete db.recon[b.id][k]; save(); renderFocus(); renderFatDiv(); toast('Conferência apagada'); return; }
    if (act === 'zero' || act === 'comp') {
      const r = reconOf(b.id, k); if (!r) return;
      const diff = r2(r.v - appValueFor(b, k)); if (Math.abs(diff) < 0.01) return;
      // fatura: a mais no banco = gasto que faltou (saída); a mais no app = abatimento (entrada no cartão)
      // conta: a mais no banco = entrada; a mais no app = saída
      const sign = isCard ? (diff > 0 ? -1 : 1) : (diff > 0 ? 1 : -1);
      let v = Math.abs(diff), desc = isCard ? 'Ajuste da fatura (diferença com o banco)' : isVR ? 'Ajuste do saldo do vale' : 'Ajuste do saldo (diferença com o banco)';
      if (act === 'comp') {
        const a = await openDlg({ title: diff > 0 ? 'O que faltou?' : 'Abater do app', text: `Quanto você quer ${diff > 0 ? 'completar' : 'abater'}? A diferença é de ${fmt(Math.abs(diff))}; pode lançar só uma parte.`, icon: 'card', ok: 'Continuar', input: { value: v.toFixed(2).replace('.', ','), mode: 'decimal' } });
        if (typeof a !== 'string') return;
        const n = Math.abs(Parsers.parseAmount(a)); if (!isFinite(n) || !n) { toast('Valor inválido'); return; }
        const nm = await openDlg({ title: 'Nome do lançamento', text: isCard ? (diff > 0 ? 'Ex.: compra esquecida, IOF, juros, anuidade.' : 'Ex.: estorno, desconto, compra cancelada.') : (sign > 0 ? 'Ex.: Pix recebido, rendimento, estorno, recarga do vale.' : 'Ex.: gasto esquecido, tarifa, saque.'), icon: 'edit', ok: 'Lançar', input: { value: isCard ? (diff > 0 ? 'Compra que faltou' : 'Estorno') : (sign > 0 ? 'Entrada que faltou' : 'Gasto que faltou'), placeholder: 'Nome' } });
        if (typeof nm !== 'string') return;
        v = n; desc = nm.trim().slice(0, 60) || desc;
      }
      const today = todayStr(), date = k === today.slice(0, 7) ? today : `${k}-${pad(dimOf(k + '-01'))}`;
      const amount = r2(sign * v);
      db.txs.push({ id: uid(), date, time: null, amount, desc, cat: amount < 0 ? guessCat(desc, amount, b.type) : 'outros', bank: b.id, source: 'ajuste', adj: true, ...(isVR ? { method: b.type } : {}), createdAt: new Date().toISOString() });
      save(); render(); renderFocus(); renderFatDiv();
      const left = r2(r.v - appValueFor(b, k));
      toast(Math.abs(left) < 0.01 ? 'Diferença zerada: o app bate com o banco' : `Lançado ${fmt(v)} · ainda falta ${fmt(Math.abs(left))}`);
      return;
    }
    if (act === 'export') {
      const r = reconOf(b.id, k); if (!r?.items) return;
      const d = reconDiff(b, k, r.items), money = v => v == null ? '' : (Math.round(v * 100) / 100).toFixed(2).replace('.', ',');
      const rows = [['Situação', 'Data', 'Descrição no banco', 'Valor no banco', 'Descrição no app', 'Valor no app']];
      d.ok.forEach(x => rows.push(['Declarado certo', shortDate(x.bank.date), x.bank.desc, money(x.bank.amount), x.app.desc, money(x.app.amount)]));
      d.diff.forEach(x => rows.push(['Valor diferente', shortDate(x.bank.date), x.bank.desc, money(x.bank.amount), x.app.desc, money(x.app.amount)]));
      d.onlyBank.forEach(x => rows.push(['Faltou declarar', shortDate(x.date), x.desc, money(x.amount), '', '']));
      d.onlyApp.forEach(x => rows.push(['Declarado a mais', shortDate(x.date), '', '', x.desc, money(x.amount)]));
      download(`conferencia-${norm(b.name).replace(/[^a-z0-9]+/g, '-')}-${k}.csv`, '\uFEFF' + rows.map(r0 => r0.map(c => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\n'), 'text/csv');
      return;
    }
    if (act === 'file') { $('#recon-file').click(); return; }
    if (act === 'add') {
      const r = reconOf(b.id, k); if (!r?.items) return;
      const { onlyBank } = reconDiff(b, k, r.items);
      for (const t of onlyBank) db.txs.push({ id: uid(), date: t.date, time: null, amount: t.amount, desc: t.desc, cat: guessCat(t.desc, t.amount, b.type), bank: b.id, source: 'import', file: r.file, createdAt: new Date().toISOString() });
      save(); render(); renderFocus(); toast(`${onlyBank.length} lançamento${onlyBank.length > 1 ? 's' : ''} incluído${onlyBank.length > 1 ? 's' : ''} no app`);
    }
  }
  $('#focus-recon').addEventListener('click', e => {
    const s0 = e.target.closest('[data-rs]'); if (s0) { reconSel = reconSel === s0.dataset.rs ? null : s0.dataset.rs; renderRecon(); return; }
    const d = $('#focus-recon').onclick2?.d;
    const fx = e.target.closest('[data-rfix]'); if (fx && d) { const p = d.diff[+fx.dataset.rfix]; const t = db.txs.find(x => x.id === p.app.id); if (t) { t.amount = p.bank.amount; save(); render(); renderFocus(); toast('Valor corrigido para o do banco'); } else toast('Esse item é automático: ajuste na parcela ou na assinatura'); return; }
    const rx = e.target.closest('[data-rx]'); if (rx && d) { const t = d.onlyApp[+rx.dataset.rx]; if (t.parc) openParc(parcs().find(p => p.id === t.parc)); else if (t.sub) openSub(subs().find(x => x.id === t.sub)); else openTxInfo(t.id); return; }
    const b = e.target.closest('[data-rc]'); if (b) reconAction(b.dataset.rc);
  });
  $('#recon-file').addEventListener('change', async e => {
    const f = e.target.files[0]; e.target.value = ''; const b = bankById(focus?.id); if (!f || !b) return;
    const isCard = b.type === 'credito', k = focus.month;
    toast('Lendo o arquivo…');
    let res;
    try { res = await Parsers.parseFile(f, { accountType: b.type, askPassword: (fname, retry) => askText({ title: retry ? 'Senha incorreta' : 'PDF com senha', icon: 'file', ok: 'Abrir', text: `“${fname}” está protegido. Em muitos bancos a senha são números do CPF.`, input: { type: 'password', placeholder: 'Senha do PDF' } }) }); }
    catch (err) { toast('Não consegui ler esse arquivo. Digite o valor do banco.'); return; }
    const items = (res?.transactions || []).map(t => ({ date: t.date, desc: t.description, amount: Math.round(t.amount * 100) / 100 }));
    if (!items.length && res?.balance == null) { toast('Não achei lançamentos nesse arquivo. Digite o valor do banco.'); return; }
    // fatura: soma das compras (sem pagamentos); conta: o saldo do extrato, se ele tiver
    let v = isCard ? r2(items.filter(t => t.amount < 0 && !/pagamento|pgto/i.test(t.desc)).reduce((a, t) => a - t.amount, 0)) : (res.balance != null ? +res.balance : null);
    if (v == null) {
      const typed = await openDlg({ title: 'Saldo no banco', text: `Li ${items.length} lançamentos, mas o extrato não traz o saldo. Quanto o banco mostra?`, icon: 'bank', ok: 'Conferir', input: { placeholder: '0,00', mode: 'decimal' } });
      if (typeof typed !== 'string') return; v = Parsers.parseAmount(typed); if (!isFinite(v)) return;
    }
    const inMonth = items.filter(t => t.date.slice(0, 7) === k);
    db.recon ||= {}; db.recon[b.id] ||= {};
    db.recon[b.id][k] = { v: r2(v), at: new Date().toISOString(), file: f.name, items: isCard ? items : inMonth };
    save(); renderFocus();
    toast(`Fatura lida: ${items.length} itens, ${fmt(v)}`);
  });
  $('#focus-close').addEventListener('click', closeFocus);
  $('#focus-backdrop').addEventListener('click', closeFocus);
  $('#focus-sheet').addEventListener('click', e => {
    const m = e.target.closest('[data-fm]'); if (m && focus) { focus.month = addMonths(focus.month, +m.dataset.fm); focus.sub = null; renderFocus(); return; }
    const c = e.target.closest('[data-fsub]'); if (c && focus) { focus.sub = focus.sub === c.dataset.fsub ? null : c.dataset.fsub; renderFocus(); }
  });
  function renderIncomeCard() {
    const el = $('#income-home');
    if (!incomes().length) {
      el.innerHTML = `<button class="income-card" data-go="renda"><span class="ic-ic">${svg('wallet')}</span><span class="grow"><b>Cadastre sua renda</b><small>Salário, VR, rendimentos e outras rendas viram saldos separados que entram todo dia</small></span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>`;
      return;
    }
    const list = pockets().filter(p => !p.ended);
    const dups = findDupIncome().length;
    el.innerHTML = `<div class="sec-head"><h3>Saldo do dia</h3><button class="link" data-go="renda">Sua renda</button></div>
      <div class="pocket-strip">${list.map(p => pocketCard(p)).join('') || '<p class="empty-note">Nenhuma renda contando agora.</p>'}</div>
      ${dups ? `<button class="dup-mini" data-go="renda">Atenção: pode estar contando o salário duas vezes. Toque para resolver.</button>` : ''}`;
    bindPockets(el);
  }
  function renderIncome() {
    const plist = pockets();
    $('#inc-hero').innerHTML = plist.length ? plist.map(p => pocketCard(p, true)).join('')
      : `<p class="empty-note">Cadastre uma renda abaixo. Cada uma vira um saldo separado que entra todo dia (ou no dia do pagamento) e passa o que sobrou para o dia seguinte.</p>`;
    bindPockets($('#inc-hero'));
    drawPocketSparks(plist);
    const dups = findDupIncome();
    const dw = $('#dup-warn');
    dw.classList.toggle('hidden', !dups.length);
    if (dups.length) {
      const ex = dups[0];
      dw.innerHTML = `<b>Pode estar contando duas vezes</b><p>A renda cadastrada aqui também aparece nos extratos importados: ${dups.length} entrada${dups.length > 1 ? 's' : ''} parecida${dups.length > 1 ? 's' : ''} (ex.: ${esc(ex.desc)}, ${fmt(ex.amount)} em ${shortDate(ex.date)}). Escolha qual manter:</p>
        <div class="nag-actions"><button class="nag-btn" id="dup-off-imported">Desligar as dos extratos</button><button class="nag-btn soft" id="dup-keep">Manter as duas</button></div>`;
      $('#dup-off-imported').addEventListener('click', async () => {
        if (!(await ask({ title: 'Desligar as entradas dos extratos?', text: `${dups.length} entrada${dups.length > 1 ? 's continuam salvas' : ' continua salva'}, mas sai${dups.length > 1 ? 'em' : ''} das contas. Dá para religar no Extrato.`, ok: 'Desligar', icon: 'power' }))) return;
        dups.forEach(t => { t.off = true; }); save(); toast('Entradas dos extratos desligadas'); renderIncome();
      });
      $('#dup-keep').addEventListener('click', () => { dups.forEach(t => { t.dupOk = true; }); save(); renderIncome(); });
    }
    $('#inc-groups').innerHTML = Object.entries(INC_TYPES).map(([k, ty]) => {
      const items = incomes().filter(s => s.type === k);
      return `<div class="inc-group">
        <div class="sec-head"><h3>${ty.name}</h3><button class="link" data-add="${k}">+ Adicionar</button></div>
        ${items.length ? items.map(s => `<button class="inc-item ${s.mode === 'off' ? 'is-off' : ''}" data-id="${s.id}">
            ${incTile(k)}<span class="grow"><b>${esc(s.name)}</b><small>${fmt(s.monthly)}/mês${investPart(s) ? ` · ${fmt(investPart(s))} para investir` : ''} · ${modeText(s)}${s.bank ? ' · ' + esc(acctLabel(bankById(s.bank))) : ''}${s.end && s.end < todayStr() ? ' · encerrada' : ''}</small></span>
            <span class="mode-pill ${s.mode}">${{ daily: 'diário', payday: `dia ${s.payday}`, off: 'não conta' }[s.mode]}</span></button>`).join('')
          : `<button class="inc-empty" data-add="${k}">${ty.hint}</button>`}
      </div>`;
    }).join('');
    $$('#inc-groups [data-add]').forEach(b => b.addEventListener('click', () => openInc(null, b.dataset.add)));
    $$('#inc-groups .inc-item').forEach(b => b.addEventListener('click', () => openInc(incomes().find(s => s.id === b.dataset.id))));
    renderConsol($('#consol-renda'));
  }

  const inc = { editing: null, type: 'salario', mode: 'daily', split: { on: false, mode: 'pct', value: '' }, boxes: [] };
  function openInc(src, type) {
    if (!src && !type) return;
    inc.editing = src || null;
    inc.type = src?.type || type;
    inc.mode = src?.mode || (inc.type === 'invest' ? 'daily' : 'daily');
    $('#inc-title').textContent = src ? 'Editar renda' : 'Nova fonte de renda';
    $('#inc-name').value = src?.name || INC_TYPES[inc.type].def;
    const money = v => v ? (+v).toFixed(2).replace('.', ',') : '';
    $('#inc-amount').value = money(src?.monthly);
    $('#inc-principal').value = money(src?.principal);
    $('#inc-rate').value = src?.rate ? String(src.rate).replace('.', ',') : '';
    $('#inc-payday').value = src?.payday || 5;
    $('#inc-cycle-day').value = src?.payday || 5;
    $('#inc-openbal').value = src?.openBal ? (+src.openBal).toFixed(2).replace('.', ',') : '';
    inc.cycle = src ? !!src.cycle : false;
    inc.divide = divideOf(src || { type: inc.type });
    const first = todayStr().slice(0, 8) + '01';
    $('#inc-start').value = src?.start || first;
    $('#inc-end').value = src?.end || '';
    syncFieldBtns();
    const pref = inc.type === 'vr' ? db.banks.find(b => b.type === 'vr' || b.type === 'va') : db.banks.find(b => b.type === 'conta');
    $('#inc-bank').innerHTML = `<option value="">Nenhuma (conta só no total)</option>` + db.banks.map(b => `<option value="${b.id}">${esc(acctLabel(b))}</option>`).join('');
    $('#inc-bank').value = src ? (src.bank || '') : (pref?.id || '');
    $('#inc-delete').classList.toggle('hidden', !src);
    inc.split = { on: !!src?.invest?.on, mode: src?.invest?.mode || 'pct', value: src?.invest?.value ?? '' };
    inc.boxes = (src?.boxes || []).map(x => ({ ...x, value: String(x.value ?? '').replace('.', ',') }));
    drawBoxes();
    $('#split-value').value = inc.split.value === '' ? '' : String(inc.split.value).replace('.', ',');
    syncInc();
    if (inc.type === 'vr') $('#inc-more').open = true;
    $('#inc-sheet').classList.remove('hidden'); $('#inc-backdrop').classList.remove('hidden');
  }
  const closeInc = () => { $('#inc-sheet').classList.add('hidden'); $('#inc-backdrop').classList.add('hidden'); };
  function incMonthly() {
    if (inc.type === 'invest') {
      const p = Parsers.parseAmount($('#inc-principal').value), r = Parsers.parseAmount($('#inc-rate').value);
      if (p > 0 && r > 0 && document.activeElement !== $('#inc-amount')) $('#inc-amount').value = r2(p * r / 100).toFixed(2).replace('.', ',');
    }
    const v = Parsers.parseAmount($('#inc-amount').value);
    return isFinite(v) && v > 0 ? v : 0;
  }
  function syncInc() {
    $('#inc-types').innerHTML = Object.entries(INC_TYPES).map(([k, t]) => `<button type="button" class="pick ${inc.type === k ? 'on' : ''}" data-t="${k}">${incTile(k)}${t.name.replace(' / alimentação', '/VA')}</button>`).join('');
    $('#inc-invest').classList.toggle('hidden', inc.type !== 'invest');
    $('#inc-amount-lbl').textContent = inc.type === 'invest' ? 'Renda por mês (calculada ou digite)' : 'Quanto você recebe por mês';
    $$('#inc-modes button').forEach(b => b.classList.toggle('active', b.dataset.mode === inc.mode));
    $('#payday-row').classList.toggle('hidden', inc.mode !== 'payday');
    const vr = inc.type === 'vr', left = inc.divide === 'left';
    $('#cycle-box').classList.toggle('hidden', inc.mode !== 'daily' || inc.type === 'invest');
    $('#cycle-toggle-row').classList.toggle('hidden', left || vr);
    $('#cycle-toggle').classList.toggle('on', !!inc.cycle);
    $('#cycle-row').classList.toggle('hidden', !(inc.cycle || left || vr));
    $('#openbal-lbl').textContent = vr ? 'Quanto já tinha no cartão nesse dia (antes da recarga)' : 'Quanto você já tinha no começo (só ajuste)';
    $('#openbal-note').textContent = vr ? 'O saldo do VR é: o que já tinha + cada recarga − os gastos no VR desde esse dia. Igual ao app do cartão.' : 'O saldo que havia no dia em que esta renda começa a contar. Soma no saldo do dia a dia, mas não conta como renda.';
    $('#inc-start-lbl').textContent = vr ? 'Começar a contar em' : 'Começa em';
    $('#cycle-title').textContent = vr ? 'Na recarga, recomeçar pelo saldo real' : 'No pagamento, recomeçar pelo saldo real';
    $('#cycle-day-lbl').textContent = vr ? 'A recarga cai no dia' : 'O pagamento cai no dia';
    $('#cycle-desc').textContent = inc.cycle
      ? `No dia ${vr ? 'da recarga' : 'do pagamento'} o que sobrou “no papel” do mês anterior não vale mais: o app recomeça e pergunta quanto sobrou de verdade.`
      : `Desligado: o que não foi gasto vai se acumulando de um mês para o outro.`;
    const bk = bankById($('#inc-bank').value);
    const ob = Parsers.parseAmount($('#inc-openbal').value);
    $('#inc-more-sum').textContent = `${bk ? acctLabel(bk) : 'sem conta'} · desde ${$('#inc-start').value ? shortDate($('#inc-start').value) : 'hoje'}${$('#inc-end').value ? ' até ' + shortDate($('#inc-end').value) : ''}${isFinite(ob) && ob ? ` · já tinha ${fmt(ob)}` : ''}`;
    // parte para investir (salário e outras fontes)
    const canSplit = inc.type === 'salario' || inc.type === 'extra';
    $('#inc-split').classList.toggle('hidden', !canSplit);
    $('#split-toggle').classList.toggle('on', canSplit && inc.split.on);
    $('#split-body').classList.toggle('hidden', !(canSplit && inc.split.on));
    $$('#split-mode button').forEach(b => b.classList.toggle('active', b.dataset.m === inc.split.mode));
    $('#split-value').placeholder = inc.split.mode === 'pct' ? 'ex.: 60 (%)' : 'ex.: 3.000,00';
    const gross = incMonthly();
    const sv = Parsers.parseAmount($('#split-value').value);
    const part = canSplit && inc.split.on ? investPart({ monthly: gross, invest: { on: true, mode: inc.split.mode, value: isFinite(sv) ? sv : 0 } }) : 0;
    const boxesV = (inc.type === 'salario' || inc.type === 'extra') ? boxesPart({ monthly: gross, boxes: inc.boxes.map(x => ({ ...x, value: Parsers.parseAmount(x.value) || 0 })) }) : 0;
    const m = r2(Math.max(0, gross - part - boxesV)), today = todayStr(), dim = dimOf(today);
    $('#inc-boxes-box').classList.toggle('hidden', !(inc.type === 'salario' || inc.type === 'extra'));
    $('#box-dist').innerHTML = gross && (part || boxesV) ? `<div class="bd-bar">${part ? `<i style="flex:${part};background:#38d9a9" title="Investir"></i>` : ''}${inc.boxes.map((x, i) => { const v = boxValue({ monthly: gross }, { ...x, value: Parsers.parseAmount(x.value) || 0 }); return v ? `<i style="flex:${v};background:${BOX_COLORS[i % BOX_COLORS.length]}"></i>` : ''; }).join('')}${m ? `<i style="flex:${m};background:var(--in)"></i>` : ''}</div>
      <div class="bd-leg">${part ? `<span><i style="background:#38d9a9"></i>Investir ${fmt(part)}</span>` : ''}${inc.boxes.map((x, i) => { const v = boxValue({ monthly: gross }, { ...x, value: Parsers.parseAmount(x.value) || 0 }); return v ? `<span><i style="background:${BOX_COLORS[i % BOX_COLORS.length]}"></i>${esc(x.name || 'Caixinha')} ${fmt(v)}</span>` : ''; }).join('')}<span><i style="background:var(--in)"></i><b>Livre ${fmt(m)}</b> (${fmt(m / dim)}/dia)</span></div>` : '';
    $('#split-preview').innerHTML = canSplit && inc.split.on && gross ? `<b>${fmt(part)}</b> vai para investimentos (${pct(gross ? part / gross : 0)}) · <b>${fmt(m)}</b> fica livre para o dia a dia` : '';
    const lft = inc.mode === 'daily' && inc.type !== 'invest' && inc.divide === 'left';
    const dl = daysLeft({ payday: parseInt($('#inc-cycle-day').value, 10) || 1 }, today);
    $('#inc-preview').textContent = !m ? '' : inc.mode === 'daily'
      ? (lft
        ? `Entra ${fmt(m)} no dia ${parseInt($('#inc-cycle-day').value, 10) || 1}. Hoje faltam ${dl} dia${dl > 1 ? 's' : ''} no mês: com ${fmt(m)} de saldo, daria ${fmt(m / dl)} por dia.`
        : `Em ${MES_LONGO[new Date().getMonth()]} (${dim} dias): ${fmt(m / dim)} por dia. Num mês de ${dim === 31 ? 30 : 31} dias: ${fmt(m / (dim === 31 ? 30 : 31))} por dia.`)
      : inc.mode === 'payday' ? `Entra ${fmt(m)} todo dia ${$('#inc-payday').value || 1} (ou no último dia, em meses mais curtos).`
      : 'Não entra nas contas. Fica só registrado aqui.';
  }
  $('#inc-types').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const prevDef = INC_TYPES[inc.type].def;
    inc.type = b.dataset.t;
    if (!inc.editing) { inc.cycle = false; inc.divide = 'day'; }
    if (!$('#inc-name').value.trim() || $('#inc-name').value === prevDef) $('#inc-name').value = INC_TYPES[inc.type].def;
    syncInc();
  });
  $('#inc-modes').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; inc.mode = b.dataset.mode; syncInc(); });
  $('#cycle-toggle').addEventListener('click', () => { inc.cycle = !inc.cycle; syncInc(); });

  $('#inc-payday').addEventListener('click', e => { e.stopPropagation(); inc.mode = 'payday'; syncInc(); });
  ['#inc-amount', '#inc-principal', '#inc-rate', '#inc-payday', '#inc-cycle-day', '#inc-openbal', '#split-value'].forEach(k => $(k).addEventListener('input', syncInc));
  ['#inc-bank', '#inc-start', '#inc-end'].forEach(k => $(k).addEventListener('change', syncInc));
  const BOX_COLORS = ['#ffb84d', '#8fb8ff', '#f78fb3', '#c084fc', '#ffd166', '#7ee8fa'];
  function drawBoxes() {
    $('#inc-boxes').innerHTML = inc.boxes.map((x, i) => `<div class="box-row" data-i="${i}"><i style="background:${BOX_COLORS[i % BOX_COLORS.length]}"></i>
      <input class="bx-name" placeholder="Nome (ex.: Viagem)" value="${esc(x.name || '')}" maxlength="30" aria-label="Nome da caixinha">
      <input class="bx-val" inputmode="decimal" placeholder="${x.mode === 'pct' ? '%' : '0,00'}" value="${esc(x.value || '')}" aria-label="Valor da caixinha">
      <button type="button" class="bx-mode" aria-label="Trocar entre R$ e %">${x.mode === 'pct' ? '%' : 'R$'}</button>
      <button type="button" class="it-rm" aria-label="Remover caixinha">×</button></div>`).join('');
  }
  $('#box-add').addEventListener('click', () => { inc.boxes.push({ name: '', value: '', mode: 'amount' }); drawBoxes(); syncInc(); setTimeout(() => $('#inc-boxes .box-row:last-child .bx-name')?.focus(), 30); });
  $('#inc-boxes').addEventListener('input', e => { const r = e.target.closest('.box-row'); if (!r) return; const x = inc.boxes[+r.dataset.i]; if (e.target.classList.contains('bx-name')) x.name = e.target.value; else x.value = e.target.value; syncInc(); });
  $('#inc-boxes').addEventListener('click', e => {
    const r = e.target.closest('.box-row'); if (!r) return; const i = +r.dataset.i;
    if (e.target.closest('.it-rm')) { inc.boxes.splice(i, 1); drawBoxes(); syncInc(); return; }
    if (e.target.closest('.bx-mode')) { const x = inc.boxes[i]; x.mode = x.mode === 'pct' ? 'amount' : 'pct'; drawBoxes(); syncInc(); }
  });
  $('#split-toggle').addEventListener('click', () => { inc.split.on = !inc.split.on; syncInc(); if (inc.split.on) setTimeout(() => $('#split-value').focus(), 50); });
  $('#split-mode').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.dataset.m === inc.split.mode) return;
    // converte o valor digitado para a outra forma
    const gross = incMonthly(), v = Parsers.parseAmount($('#split-value').value);
    if (gross > 0 && isFinite(v) && v > 0) $('#split-value').value = (b.dataset.m === 'amount' ? r2(gross * v / 100) : r2(v / gross * 100)).toFixed(2).replace('.', ',').replace(/,00$/, '');
    inc.split.mode = b.dataset.m; syncInc();
  });
  $('#inc-close').addEventListener('click', closeInc);
  $('#inc-backdrop').addEventListener('click', closeInc);
  $('#inc-delete').addEventListener('click', async () => {
    if (!inc.editing || !(await ask({ title: `Excluir “${inc.editing.name}”?`, text: 'As entradas automáticas dessa renda saem das contas.', ok: 'Excluir', danger: true }))) return;
    db.incomes = incomes().filter(s => s.id !== inc.editing.id); save(); closeInc(); render(); toast('Renda excluída');
  });
  $('#inc-sheet').addEventListener('submit', e => {
    e.preventDefault();
    const monthly = incMonthly();
    if (!monthly && inc.mode !== 'off') { $('#inc-amount').focus(); toast('Digite quanto você recebe por mês'); return; }
    const useLeft = inc.mode === 'daily' && inc.type !== 'invest' && inc.divide === 'left';
    const useCycle = inc.mode === 'daily' && inc.type !== 'invest' && (!!inc.cycle || useLeft);
    const payday = Math.min(31, Math.max(1, parseInt($(useCycle || (inc.type === 'vr' && inc.mode === 'daily') ? '#inc-cycle-day' : '#inc-payday').value, 10) || 1));
    const start = $('#inc-start').value || todayStr().slice(0, 8) + '01';
    const end = $('#inc-end').value || null;
    if (end && end < start) { toast('A data final é antes do começo'); return; }
    const data = {
      type: inc.type, name: $('#inc-name').value.trim() || INC_TYPES[inc.type].def, monthly: r2(monthly), mode: inc.mode, payday,
      bank: $('#inc-bank').value || null, start, end, cycle: useCycle && !useLeft, divide: inc.type === 'invest' ? 'day' : (useLeft ? 'left' : 'day'),
      openBal: (() => { const v = Parsers.parseAmount($('#inc-openbal').value); return isFinite(v) && v ? r2(v) : null; })(),
      principal: inc.type === 'invest' ? (Parsers.parseAmount($('#inc-principal').value) || null) : null,
      rate: inc.type === 'invest' ? (Parsers.parseAmount($('#inc-rate').value) || null) : null,
      invest: (inc.type === 'salario' || inc.type === 'extra') && inc.split.on ? { on: true, mode: inc.split.mode, value: Parsers.parseAmount($('#split-value').value) || 0 } : null,
      boxes: (inc.type === 'salario' || inc.type === 'extra') ? inc.boxes.map(x => ({ id: x.id || uid(), name: (x.name || '').trim().slice(0, 30) || 'Caixinha', mode: x.mode || 'amount', value: Parsers.parseAmount(x.value) || 0, since: x.since || todayStr() })).filter(x => x.value > 0) : [],
    };
    if (data.monthly && investPart(data) + boxesPart(data) > data.monthly + 0.01) { toast('As caixinhas e o investimento passam do valor da renda'); return; }
    if (data.invest && !(investPart({ monthly: data.monthly, invest: data.invest }) > 0)) { $('#split-value').focus(); toast('Digite quanto vai para investimentos'); return; }
    db.incomes ||= [];
    if (inc.editing) Object.assign(db.incomes.find(s => s.id === inc.editing.id), data);
    else db.incomes.push({ id: uid(), ...data });
    save(); closeInc(); render();
    const freeM = freeMonthly(data);
    toast(inc.mode === 'off' ? 'Renda registrada (não conta nas entradas)' : `Pronto: ${fmt(freeM)}/mês entrando ${inc.mode === 'daily' ? 'todo dia' : 'no dia ' + payday}${data.invest ? ` e ${fmt(investPart(data))} para investir` : ''}`);
  });

  /* =================== investimentos =================== */
  const INDEXES = {
    cdi: { name: 'CDI', lbl: '% do CDI', unit: '% do CDI', def: 100 },
    selic: { name: 'Selic', lbl: '% da Selic', unit: '% da Selic', def: 100 },
    ipca: { name: 'IPCA +', lbl: 'IPCA + (% ao ano)', unit: '% + IPCA', def: 6 },
    pre: { name: 'Prefixado', lbl: 'Taxa (% ao ano)', unit: '% a.a.', def: 12 },
  };
  const invCfg = () => { const iv = (db.invest ||= { holdings: [], rates: { cdi: 14.9, selic: 15, ipca: 4.5 }, count: { on: false, pct: 100 }, addToWealth: false }); if (!iv.aportesV51) { iv.holdings.forEach(migrateHolding); iv.aportesV51 = true; } return iv; };
  // cada aplicação = lista do que você investiu (aportes). O total é a soma; o rendimento sai da porcentagem.
  const aportesOf = h => (h.aportes || []).slice().sort((a, b) => a.d.localeCompare(b.d));
  const investedOf = h => r2((h.aportes || []).reduce((a, x) => a + (+x.v || 0), 0));
  function migrateHolding(h) {
    if (!h.aportes) h.aportes = (+h.amount > 0) ? [{ id: uid(), d: (h.since || todayStr()), v: r2(+h.amount) }] : [];
    if (h.kind === 'variavel' && h.rate == null) {
      // antes: média de proventos; agora: % ao ano equivalente sobre o valor investido
      const hist = (h.history || []).filter(x => x.v > 0), avg = hist.length ? hist.reduce((a, x) => a + x.v, 0) / hist.length : (+h.avg || 0);
      const amt = investedOf(h);
      h.rate = amt > 0 && avg > 0 ? Math.round((Math.pow(1 + avg / amt, 12) - 1) * 1000) / 10 : 10;
    }
    h.amount = investedOf(h);
    return h;
  }
  // mês a mês: montante no mês e quanto rendeu. A média se forma sozinha com os meses lançados.
  const monthsOf = h => (h.history || []).filter(x => (+x.v || 0) > 0 || (+x.bal || 0) > 0).slice().sort((a, b) => a.m.localeCompare(b.m));
  function rendStats(h) {
    const ms = monthsOf(h).filter(x => (+x.v || 0) > 0);
    if (!ms.length) return null;
    const avg = ms.reduce((a, x) => a + +x.v, 0) / ms.length;
    const withBal = ms.filter(x => +x.bal > 0);
    const pct = withBal.length ? withBal.reduce((a, x) => a + x.v / x.bal, 0) / withBal.length : (+h.amount > 0 ? avg / +h.amount : 0);
    return { avg: r2(avg), pct, n: ms.length, months: ms.map(x => x.m) };
  }
  const lastBal = h => { const ms = monthsOf(h).filter(x => +x.bal > 0); return ms[ms.length - 1] || null; };
  function holdingAnnual(h) {
    const st = rendStats(h); if (st) return Math.pow(1 + st.pct, 12) - 1;
    const r = invCfg().rates, x = (+h.rate || 0) / 100;
    if (h.kind === 'variavel') return x;
    if (h.index === 'cdi') return (+r.cdi / 100) * x;
    if (h.index === 'selic') return (+r.selic / 100) * x;
    if (h.index === 'ipca') return (1 + +r.ipca / 100) * (1 + x) - 1;
    return x;
  }
  // renda variável: média dos proventos lançados nos últimos 12 meses (do 1º mês lançado até agora)
  // renda variável: média automática de todos os meses lançados (outubro e novembro → média dos dois;
  // dezembro, janeiro… entram na conta conforme você lança). Sem nenhum mês lançado, usa a média informada.
  function provAvg(h) {
    const hist = (h.history || []).filter(x => x.v > 0);
    if (!hist.length) return +h.avg || 0;
    return hist.reduce((a, x) => a + x.v, 0) / hist.length;
  }
  const monthShort = m => `${MES[+m.slice(5, 7) - 1]}/${m.slice(2, 4)}`;
  const pct1 = v => (v * 100).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';
  const holdingMonthly = h => { const st = rendStats(h); return st ? st.avg : (+h.amount || 0) * (Math.pow(1 + holdingAnnual(h), 1 / 12) - 1); };
  function invTotals() {
    const hs = invCfg().holdings;
    const fixa = hs.filter(h => h.kind === 'fixa'), vari = hs.filter(h => h.kind === 'variavel');
    const sum = (l, f) => l.reduce((a, h) => a + f(h), 0);
    const fm = r2(sum(fixa, holdingMonthly)), vm = r2(sum(vari, holdingMonthly));
    return { amount: r2(sum(hs, h => +h.amount || 0)), fixaAmt: r2(sum(fixa, h => +h.amount || 0)), varAmt: r2(sum(vari, h => +h.amount || 0)), fixaM: fm, varM: vm, monthly: r2(fm + vm) };
  }
  const aportes = () => incomes().filter(s => investPart(s) > 0 && (!s.end || s.end >= todayStr()));
  // Aporte do mês = parte do salário + rendimentos reinvestidos. O que é aportado também passa a render,
  // então os rendimentos (e o aporte) crescem mês a mês.
  function aporteProjection(n = 12) {
    const tt = invTotals(), iv = invCfg();
    const sal = r2(aportes().reduce((a, s) => a + investPart(s), 0));
    const keep = iv.count?.on ? 1 - (iv.count.pct ?? 100) / 100 : 1; // o que vai para o dia a dia não é reinvestido
    const r = tt.amount > 0 ? tt.monthly / tt.amount : 0;
    let bal = tt.amount; const now = new Date(); const out = [];
    for (let i = 0; i < n; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const ret = r2(bal * r), re = r2(ret * keep), ap = r2(sal + re);
      bal = r2(bal + ap);
      out.push({ k: `${d.getFullYear()}-${pad(d.getMonth() + 1)}`, sal, ret, re, ap, bal, monthlyAfter: r2(bal * r) });
    }
    return { sal, r, keep, list: out };
  }
  // VR/VA: entrada de benefício, compra paga com vale ou numa conta de vale
  function isVRtx(t) {
    if (t.cat === 'beneficios') return true;
    if (t.method === 'vr' || t.method === 'va') return true;
    const b = bankById(t.bank);
    return b?.type === 'vr' || b?.type === 'va';
  }

  // Consolidação: tudo o que entra por mês, separado, e o que conta no dia a dia
  function renderConsol(el) {
    if (!el) return;
    const iv = invCfg(), tt = invTotals();
    const srcs = incomes().filter(s => (!s.end || s.end >= todayStr()) && s.monthly > 0);
    if (!srcs.length && !iv.holdings.length) { el.innerHTML = ''; return; }
    const row = (ic, color, name, sub, value, tag) => `<div class="cs-row"><span class="tile sm" style="background:${alpha(color, .14)};color:${color}">${svg(ic)}</span><div class="grow"><b>${esc(name)}</b>${sub ? `<small>${sub}</small>` : ''}</div><div class="cs-v"><b>${fmt(value)}</b>${tag ? `<span class="cs-tag ${tag[0]}">${tag[1]}</span>` : ''}</div></div>`;
    let total = 0, counted = 0, vTotal = 0, vCounted = 0;
    const srcRow = s => {
      const live = s.mode !== 'off';
      const part = investPart(s);
      const ty = INC_TYPES[s.type];
      return row(ty.ic, CAT[ty.cat].color, s.name, part ? `${fmt(part)} vai para investir · ${fmt(freeMonthly(s))} livre` : '', s.monthly, live ? ['on', s.mode === 'daily' ? 'no dia a dia' : `dia ${s.payday}`] : ['off', 'não conta']);
    };
    const money = srcs.filter(s => s.type !== 'vr'), vale = srcs.filter(s => s.type === 'vr');
    const lines = money.map(s => { total += s.monthly; if (s.mode !== 'off') counted += freeMonthly(s); return srcRow(s); });
    const vLines = vale.map(s => { vTotal += s.monthly; if (s.mode !== 'off') vCounted += freeMonthly(s); return srcRow(s); });
    const cnt = iv.count?.on ? r2(tt.monthly * (iv.count.pct ?? 100) / 100) : 0;
    counted += cnt; total += tt.monthly;
    const reinv = r2(tt.monthly - cnt);
    const invTag = reinv > 0 ? ['re', cnt > 0 ? 'parte reinvestida' : 'reinvestido'] : ['on', 'no dia a dia'];
    if (iv.holdings.some(h => h.kind === 'fixa')) lines.push(row('trend', '#38d9a9', 'Renda fixa', `média do que rendeu (ou estimativa) de ${fmt(tt.fixaAmt)}`, tt.fixaM, invTag));
    if (iv.holdings.some(h => h.kind === 'variavel')) lines.push(row('wallet', '#d4fc79', 'Renda variável', `média do que rendeu (ou estimativa) de ${fmt(tt.varAmt)}`, tt.varM, invTag));
    const pctv = iv.count?.pct ?? 100;
    el.innerHTML = `<div class="card consol">
      <div class="card-head"><div><h3>Quanto você recebe por mês</h3><p>Dinheiro e vale ficam separados, cada coisa no seu lugar</p></div></div>
      ${lines.length ? `<div class="cs-group">Dinheiro</div>${lines.join('')}<div class="cs-total"><span>Total em dinheiro</span><b>${fmt(total)}</b></div>` : ''}
      ${vLines.length ? `<div class="cs-group">Vale-refeição / alimentação</div>${vLines.join('')}<div class="cs-total vale"><span>Total em vale <small>(não soma com o dinheiro)</small></span><b>${fmt(vTotal)}</b></div>` : ''}
      ${iv.holdings.length ? `<div class="cs-count">
        <div class="toggle-row" style="margin-top:0">
          <div class="grow"><b>Contar os rendimentos no dia a dia</b><small>${iv.count?.on ? `${pctv}% dos rendimentos (${fmt(cnt)}/mês) viram o saldo “Rendimentos”, ${fmt(cnt / dimOf(todayStr()))} por dia` : 'Desligado: os rendimentos só aparecem aqui'}</small></div>
          <button class="switch ${iv.count?.on ? 'on' : ''}" data-cs="toggle" role="switch" aria-checked="${!!iv.count?.on}" aria-label="Contar rendimentos no dia a dia"><i></i></button>
        </div>
        <label class="cs-slider ${iv.count?.on ? '' : 'hidden'}"><span>Quanto contar <b data-cs="pctv">${pctv}%</b></span><input type="range" min="0" max="100" step="5" value="${pctv}" data-cs="pct"></label>
      </div>` : ''}
      <div class="cs-day"><span>Dinheiro no dia a dia</span><b>${fmt(counted)}/mês · ${fmt(counted / dimOf(todayStr()))}/dia</b></div>
      ${vLines.length ? `<div class="cs-day vale"><span>Vale no dia a dia</span><b>${fmt(vCounted)}/mês · ${fmt(vCounted / dimOf(todayStr()))}/dia</b></div>` : ''}
    </div>`;
    el.querySelector('[data-cs="toggle"]')?.addEventListener('click', () => {
      iv.count.on = !iv.count.on;
      if (iv.count.on) iv.count.start = todayStr();
      save(); render(); toast(iv.count.on ? 'Rendimentos contando no dia a dia, num saldo separado' : 'Rendimentos fora do dia a dia');
    });
    const sl = el.querySelector('[data-cs="pct"]');
    sl?.addEventListener('input', () => { el.querySelector('[data-cs="pctv"]').textContent = sl.value + '%'; });
    sl?.addEventListener('change', () => { iv.count.pct = +sl.value; save(); render(); });
  }

  const SHOW_OFF = new Set(['accts']); // começam escondidos
  const showOpt = k => { const v = (db.show || {})[k]; return v == null ? !SHOW_OFF.has(k) : v !== false; };
  function renderInvest() {
    if (!showOpt('pat') && invTab === 'pat') invTab = 'inv';
    $('#inv-tabs').classList.toggle('hidden', !showOpt('pat'));
    $$('#inv-tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === invTab));
    $('#tab-pat').classList.toggle('hidden', invTab !== 'pat');
    $('#tab-inv').classList.toggle('hidden', invTab !== 'inv');
    if (invTab === 'pat') { renderPatrimony(); return; }
    const iv = invCfg(), tt = invTotals();
    const fixaShare = tt.amount ? tt.fixaAmt / tt.amount : 0;
    const proj = aporteProjection(12), apM = proj.list[0]?.ap || 0;
    $('#inv-hero').innerHTML = `
      <span class="hero-label">Total investido</span>
      <div class="inc-big">${fmt(tt.amount)}</div>
      <div class="inv-split"><i style="width:${fixaShare * 100}%"></i></div>
      <div class="inv-split-lbl"><span>Renda fixa ${fmtShort(tt.fixaAmt)}</span><span>Renda variável ${fmtShort(tt.varAmt)}</span></div>
      <div class="hero-row">
        <div><small>Rende por mês</small><b>${fmt(tt.monthly)}</b></div>
        <div><small>Por ano</small><b>${fmtShort(tt.monthly * 12)}</b></div>
        <div><small>Aporte por mês</small><b>${apM ? fmtShort(apM) : '—'}</b></div>
      </div>`;
    renderConsol($('#consol-inv'));
    renderAporte(proj, tt);
    const item = h => {
      const m = holdingMonthly(h), st = rendStats(h), lb = lastBal(h);
      const sub = st ? `média de ${st.n} ${st.n === 1 ? 'mês' : 'meses'} · ${(st.pct * 100).toFixed(2).replace('.', ',')}% ao mês`
        : h.kind === 'fixa' ? `${String(h.rate ?? '').replace('.', ',')}${INDEXES[h.index]?.unit || ''} · ${pct1(holdingAnnual(h))} ao ano (estimado)` : `${pct1(holdingAnnual(h))} ao ano (estimado)`;
      const pm = addMonths(todayStr().slice(0, 7), -1), has = (h.history || []).some(x => x.m === pm && (+x.v > 0 || +x.bal > 0));
      return `<div class="inv-row"><button class="inc-item" data-inv="${h.id}"><span class="tile" style="background:${alpha(h.kind === 'fixa' ? '#38d9a9' : '#d4fc79', .14)};color:${h.kind === 'fixa' ? '#38d9a9' : '#d4fc79'}">${svg(h.kind === 'fixa' ? 'trend' : 'wallet')}</span>
        <span class="grow"><b>${esc(h.name)}</b><small>${fmt(+h.amount || 0)} investidos${lb ? ` · montante ${fmt(lb.bal)} (${monthShort(lb.m)})` : ''}</small><small>${sub}</small></span><span class="inv-m"><b>${fmt(m)}</b><small>${st ? 'média/mês' : 'por mês'}</small></span></button>
        <div class="inv-quick"><button class="quick-prov" data-qap="${h.id}">+ Investi</button><button class="quick-prov" data-qmes="${h.id}">${has ? '✓' : '+'} ${cap(MES_LONGO[+pm.slice(5) - 1])}: rendeu${has ? ' · editar' : ''}</button></div></div>`;
    };
    const hs = iv.holdings;
    $('#inv-fixa').innerHTML = hs.filter(h => h.kind === 'fixa').map(item).join('') || `<button class="inc-empty" data-addinv="fixa">CDB, Tesouro, LCI/LCA, poupança… Declare quanto investiu; o rendimento sai da taxa (CDI, Selic, IPCA+ ou prefixado).</button>`;
    $('#inv-variavel').innerHTML = hs.filter(h => h.kind === 'variavel').map(item).join('') || `<button class="inc-empty" data-addinv="variavel">Ações, FIIs, ETFs… Declare quanto investiu e quanto rende ao ano (%).</button>`;
    $$('#view-invest [data-addinv]').forEach(b => { b.onclick = () => openInv(null, b.dataset.addinv); });
    $$('#view-invest [data-inv]').forEach(b => b.addEventListener('click', () => openInv(hs.find(h => h.id === b.dataset.inv))));
    $$('#view-invest [data-qmes]').forEach(b => b.addEventListener('click', async () => {
      const h = hs.find(x => x.id === b.dataset.qmes); if (!h) return;
      const pm = addMonths(todayStr().slice(0, 7), -1), nome = MES_LONGO[+pm.slice(5) - 1], ex = (h.history || []).find(x => x.m === pm);
      const v = await openDlg({ title: `Quanto ${h.name} rendeu em ${nome}?`, text: 'Dividendos, juros, rendimento do mês. Entra na média automática.', icon: 'trend', ok: 'Próximo', input: { value: ex?.v ? (+ex.v).toFixed(2).replace('.', ',') : '', placeholder: 'R$ 0,00', mode: 'decimal' } });
      if (typeof v !== 'string') return;
      const rv = Parsers.parseAmount(v); if (!isFinite(rv) || rv < 0) { toast('Valor inválido'); return; }
      const bv = await openDlg({ title: `Montante em ${nome}`, text: `Quanto tinha em ${h.name} no fim de ${nome} (o saldo que aparece na corretora/banco). Pode deixar vazio.`, icon: 'wallet', ok: 'Salvar', input: { value: ex?.bal ? (+ex.bal).toFixed(2).replace('.', ',') : '', placeholder: 'R$ 0,00', mode: 'decimal', allowEmpty: true } });
      if (bv === null || bv === true) return;
      const bal = String(bv).trim() ? Parsers.parseAmount(bv) : null;
      setMonth(h, pm, rv, isFinite(bal) ? bal : null);
      save(); render();
      const st = rendStats(h); toast(`${cap(nome)}: rendeu ${fmt(rv)} · média agora ${fmt(st?.avg || 0)} (${st?.n || 0} ${st?.n === 1 ? 'mês' : 'meses'})`);
    }));
    $$('#view-invest [data-qap]').forEach(b => b.addEventListener('click', async () => {
      const h = hs.find(x => x.id === b.dataset.qap); if (!h) return;
      const val = await askText({ title: `Quanto você investiu em ${h.name}?`, text: 'Esse valor soma no total investido (com a data de hoje). Para outra data, abra a aplicação.', icon: 'trend', ok: 'Somar', input: { placeholder: 'R$ 0,00', mode: 'decimal' } });
      if (!val) return;
      const v = Parsers.parseAmount(val);
      if (!isFinite(v) || v <= 0) { toast('Valor inválido'); return; }
      (h.aportes ||= []).push({ id: uid(), d: todayStr(), v: r2(v) });
      h.amount = investedOf(h);
      save(); render();
      toast(`${fmt(v)} investido em ${h.name} · total ${fmt(h.amount)}`);
    }));
    $('#rate-cdi').value = String(iv.rates.cdi).replace('.', ',');
    $('#rate-selic').value = String(iv.rates.selic).replace('.', ',');
    $('#rate-ipca').value = String(iv.rates.ipca).replace('.', ',');
    // gráfico: quanto você investiu em cada mês (renda fixa e variável), últimos 12 meses
    const months = []; const now = new Date();
    for (let i = 11; i >= 0; i--) { const d = new Date(now.getFullYear(), now.getMonth() - i, 1); months.push(`${d.getFullYear()}-${pad(d.getMonth() + 1)}`); }
    const byM = kind => months.map(k => r2(hs.filter(h => h.kind === kind).reduce((a, h) => a + (h.aportes || []).filter(x => x.d.slice(0, 7) === k).reduce((b, x) => b + x.v, 0), 0)));
    const A1 = themeAccent();
    setChart('inv', $('#chart-inv'), {
      type: 'bar',
      data: { labels: months.map(monthLabel), datasets: [
        { label: 'Renda fixa', data: byM('fixa'), backgroundColor: 'rgba(56,217,169,0.75)', borderRadius: 4, borderSkipped: false, maxBarThickness: 22 },
        { label: 'Renda variável', data: byM('variavel'), backgroundColor: A1, borderRadius: 4, borderSkipped: false, maxBarThickness: 22 },
      ] },
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        plugins: { legend: { display: false }, tooltip: { ...tooltip, callbacks: { title: it => { const k = months[it[0].dataIndex]; return `${MES_LONGO[+k.slice(5) - 1]} de ${k.slice(0, 4)}`; }, label: c => `${c.dataset.label}: ${fmt(c.parsed.y)}`, footer: it => `Investido no mês: ${fmt(it.reduce((a, c) => a + c.parsed.y, 0))}` } } },
        scales: { x: { ...axes().x, stacked: true }, y: { ...axes().y, stacked: true } } },
    });
  }
  function renderAporte(proj, tt) {
    const card = $('#aporte-card');
    if (!proj.sal && !tt.amount) { card.classList.add('hidden'); return; }
    card.classList.remove('hidden');
    const L = proj.list, first = L[0], last = L[L.length - 1];
    const kept = Math.round(proj.keep * 100);
    card.innerHTML = `
      <div class="card-head"><div><h3>Seu aporte cresce todo mês</h3><p>Do salário + os rendimentos, que voltam para os investimentos</p></div></div>
      <div class="ap-now"><small>Aporte deste mês</small><b>${fmt(first.ap)}</b>
        <span>${fmt(first.sal)} do salário + ${fmt(first.re)} dos rendimentos${kept < 100 ? ` (${kept}% reinvestido)` : ''}</span></div>
      <div class="legend-inline"><span><i style="background:#9db8ff"></i>Do salário</span><span><i style="background:var(--lime)"></i>Dos rendimentos</span></div>
      <div class="chart-box short"><canvas id="chart-aporte"></canvas></div>
      <div class="ap-steps">${L.slice(0, 4).map((x, i) => `<div><small>${i === 0 ? 'Este mês' : MES_LONGO[+x.k.slice(5) - 1].replace(/^./, c => c.toUpperCase())}</small><b>${fmtShort(x.ap)}</b><span>+${fmtShort(x.re)} rend.</span></div>`).join('')}</div>
      <p class="ap-sum">Em 12 meses você terá cerca de <b>${fmt(last.bal)}</b> investidos, rendendo <b>${fmt(last.monthlyAfter)}</b> por mês, e o aporte terá subido para <b>${fmt(last.ap)}</b>.</p>
      <p class="theme-note">Projeção com a taxa média atual dos seus investimentos (${(proj.r * 100).toLocaleString('pt-BR', { maximumFractionDigits: 2 })}% ao mês), sem imposto. ${proj.sal ? '' : 'Cadastre em Sua renda quanto do salário vai para investir.'}</p>`;
    setChart('aporte', $('#chart-aporte'), {
      type: 'bar',
      data: { labels: L.map(x => monthLabel(x.k)), datasets: [
        { label: 'Do salário', data: L.map(x => x.sal), backgroundColor: '#9db8ff', borderRadius: 4, borderSkipped: false, maxBarThickness: 22 },
        { label: 'Dos rendimentos', data: L.map(x => x.re), backgroundColor: themeAccent(), borderRadius: 4, borderSkipped: false, maxBarThickness: 22 },
      ] },
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        plugins: { legend: { display: false }, tooltip: { ...tooltip, callbacks: { title: it => { const k = L[it[0].dataIndex].k; return `${MES_LONGO[+k.slice(5) - 1]} de ${k.slice(0, 4)}`; }, label: c => `${c.dataset.label}: ${fmt(c.parsed.y)}`, footer: it => `Aporte: ${fmt(L[it[0].dataIndex].ap)} · Investido: ${fmt(L[it[0].dataIndex].bal)}` } } },
        scales: { x: { ...axes().x, stacked: true }, y: { ...axes().y, stacked: true } } },
    });
  }
  ['cdi', 'selic', 'ipca'].forEach(k => $(`#rate-${k}`).addEventListener('change', e => {
    const v = Parsers.parseAmount(e.target.value);
    if (!isFinite(v) || v < 0) { toast('Taxa inválida'); renderInvest(); return; }
    invCfg().rates[k] = v; save(); renderInvest(); toast('Taxa atualizada');
  }));
  // abas dentro de Investimentos
  let invTab = 'pat';
  $('#inv-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; invTab = b.dataset.tab; renderInvest(); window.scrollTo({ top: 0 }); });


  /* ---------- Patrimônio: cresce todo dia com os proventos ----------
     Proventos do mês ÷ dias do mês, somados ao patrimônio a cada dia.
     No mês seguinte os proventos acompanham o patrimônio (500 → 510 → …). Aporte do salário não entra. */
  // patrimônio dia a dia: cada aporte entra na data dele e rende pela porcentagem da aplicação
  function patrimonyCalc(monthsAhead = 12) {
    const hs = invCfg().holdings, today = todayStr();
    const all = hs.flatMap(h => (h.aportes || []).map(x => ({ ...x, h })));
    const start = all.length ? all.reduce((a, x) => x.d < a ? x.d : a, today) : today;
    const end = ds(new Date(+today.slice(0, 4), +today.slice(5, 7) - 1 + monthsAhead + 1, 0));
    const bal = new Map(hs.map(h => [h.id, 0])), dRate = new Map(hs.map(h => [h.id, Math.pow(1 + holdingAnnual(h), 1 / 365) - 1]));
    const byDay = {}; for (const x of all) (byDay[x.d] ||= []).push(x);
    const days = [], months = []; let month = null, invested = 0;
    for (let d = start; d <= end; d = addDays(d, 1)) {
      const k = d.slice(0, 7);
      if (k !== month) { month = k; months.push({ k, aportes: 0, rend: 0, startPat: r2([...bal.values()].reduce((a, v) => a + v, 0)) }); }
      const M = months[months.length - 1];
      let rend = 0;
      for (const h of hs) { const b = bal.get(h.id), g = b * dRate.get(h.id); rend += g; bal.set(h.id, b + g); }
      for (const x of byDay[d] || []) { bal.set(x.h.id, bal.get(x.h.id) + x.v); invested += x.v; M.aportes += x.v; }
      M.rend += rend;
      const pat = [...bal.values()].reduce((a, v) => a + v, 0);
      days.push({ d, pat: r2(pat), daily: r2(rend), invested: r2(invested), future: d > today });
    }
    months.forEach((m, i) => { m.aportes = r2(m.aportes); m.rend = r2(m.rend); m.end = r2(months[i + 1] ? months[i + 1].startPat : days[days.length - 1].pat); });
    const todayRow = days.find(x => x.d === today) || { pat: 0, daily: 0, invested: 0 };
    return { start, days, months, today: todayRow, invested: todayRow.invested, gained: r2(todayRow.pat - todayRow.invested) };
  }
  function renderPatrimony() {
    const iv = invCfg();
    if (!iv.holdings.length) {
      $('#pat-hero').innerHTML = `<span class="hero-label">Patrimônio em investimentos</span><div class="inc-big">${fmt(0)}</div><p class="pat-empty">Cadastre suas aplicações na aba <b>Investimentos</b> e vá declarando quanto investiu: o patrimônio cresce aqui com o rendimento de cada aporte.</p>`;
      $('#pat-table').innerHTML = ''; setChart('pat', $('#chart-pat'), { type: 'line', data: { labels: [], datasets: [] }, options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } } });
      return;
    }
    const pc = patrimonyCalc(12);
    const cur = pc.months.find(m => m.k === todayStr().slice(0, 7)) || pc.months[0];
    const next = pc.months[pc.months.indexOf(cur) + 1];
    $('#pat-hero').innerHTML = `
      <div class="hero-head"><span class="hero-label">Patrimônio em investimentos</span><span class="chip-delta">+${fmt(pc.today.daily)} hoje</span></div>
      <div class="inc-big">${fmt(pc.today.pat)}</div>
      <p class="pat-sub">Você investiu ${fmt(pc.invested)} desde ${shortDate(pc.start)} · já rendeu ${fmt(pc.gained)}</p>
      <div class="hero-row">
        <div><small>Investido no mês</small><b>${fmt(cur?.aportes || 0)}</b></div>
        <div><small>Rendeu no mês</small><b>${fmt(cur?.rend || 0)}</b></div>
        <div><small>Mês que vem rende</small><b>${fmt(next?.rend || 0)}</b></div>
      </div>`;
    const rows = pc.months.filter(m => m.k >= addMonths(todayStr().slice(0, 7), -5)).slice(0, 18);
    $('#pat-table').innerHTML = `<div class="pt-row pt-head"><span>Mês</span><span>Investiu</span><span>Rendeu</span><span>Patrimônio no fim</span></div>` +
      rows.map(m => { const now = m.k === todayStr().slice(0, 7); return `<div class="pt-row ${now ? 'now' : ''} ${m.k > todayStr().slice(0, 7) ? 'fut' : ''}"><span>${now ? 'Este mês' : `${MES[+m.k.slice(5) - 1]}/${m.k.slice(2, 4)}`}</span><span>${m.aportes ? fmt(m.aportes) : '—'}</span><span>${fmt(m.rend)}</span><b>${fmt(m.end)}</b></div>`; }).join('');
    // gráfico: até hoje (cheio) + projeção (tracejado)
    const t0 = addDays(todayStr(), -60), t1 = addDays(todayStr(), 90);
    const D = pc.days.filter(x => x.d >= t0 && x.d <= t1), A1 = themeAccent();
    const past = D.map(x => x.future ? null : x.pat), fut = D.map((x, i) => x.future || (D[i + 1]?.future && !x.future) ? x.pat : null);
    setChart('pat', $('#chart-pat'), {
      type: 'line',
      data: { labels: D.map(x => { const d = pd(x.d); return `${d.getDate()} ${MES[d.getMonth()]}`; }), datasets: [
        { label: 'Até hoje', data: past, borderColor: A1, borderWidth: 2.6, pointRadius: 0, tension: 0.2, fill: true, backgroundColor: fillGrad(A1, 0.28), spanGaps: false },
        { label: 'Projeção', data: fut, borderColor: 'rgba(255,255,255,0.45)', borderWidth: 2, borderDash: [5, 5], pointRadius: 0, tension: 0.2, spanGaps: false },
      ] },
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false },
        plugins: { legend: { display: false }, tooltip: { ...tooltip, filter: i => i.parsed.y != null, callbacks: { title: it => dayLabel(D[it[0].dataIndex].d), label: c => `${D[c.dataIndex].future ? 'Projeção' : 'Patrimônio'}: ${fmt(c.parsed.y)}`, footer: it => `+${fmt(D[it[0].dataIndex].daily)} nesse dia` } } },
        scales: { ...axes(), x: { ...axes().x, ticks: { maxTicksLimit: 6, maxRotation: 0 } }, y: { ...axes().y, beginAtZero: false } } },
      plugins: [crosshair],
    });
  }

  // grava o mês (substitui o que havia no mesmo mês)
  function setMonth(h, m, v, bal) {
    h.history ||= [];
    const ex = h.history.find(x => x.m === m), e = { m, v: r2(+v || 0), ...(bal != null && bal > 0 ? { bal: r2(bal) } : {}) };
    if (ex) { ex.v = e.v; if (e.bal != null) ex.bal = e.bal; else delete ex.bal; } else h.history.push(e);
  }
  const invEd = { editing: null, kind: 'fixa', index: 'cdi', aportes: [], history: [] };
  function openInv(h, kind) {
    invEd.editing = h || null;
    invEd.kind = h?.kind || kind || 'fixa';
    invEd.index = h?.index || 'cdi';
    invEd.aportes = (h?.aportes || []).map(x => ({ ...x }));
    invEd.history = (h?.history || []).map(x => ({ ...x }));
    $('#mh-month').value = addMonths(todayStr().slice(0, 7), -1); $('#mh-v').value = ''; $('#mh-bal').value = '';
    $('#inv-title').textContent = h ? 'Editar aplicação' : 'Nova aplicação';
    $('#inv-name').value = h?.name || '';
    $('#inv-rate').value = h?.rate != null ? String(h.rate).replace('.', ',') : String(invEd.kind === 'variavel' ? 10 : INDEXES[invEd.index].def);
    $('#ap-date').value = todayStr(); $('#ap-value').value = '';
    syncFieldBtns();
    $('#inv-delete').classList.toggle('hidden', !h);
    syncInv();
    $('#inv-sheet').classList.remove('hidden'); $('#inv-backdrop').classList.remove('hidden');
  }
  const closeInv = () => { $('#inv-sheet').classList.add('hidden'); $('#inv-backdrop').classList.add('hidden'); };
  const draftHolding = () => ({ kind: invEd.kind, index: invEd.kind === 'fixa' ? invEd.index : null, rate: Parsers.parseAmount($('#inv-rate').value) || 0, aportes: invEd.aportes, history: invEd.history, amount: r2(invEd.aportes.reduce((a, x) => a + x.v, 0)) });
  function syncInv() {
    $$('#inv-kind button').forEach(b => b.classList.toggle('active', b.dataset.k === invEd.kind));
    $('#inv-fixa-box').classList.toggle('hidden', invEd.kind !== 'fixa');
    $('#inv-index').innerHTML = Object.entries(INDEXES).map(([k, x]) => `<button type="button" class="pick ${invEd.index === k ? 'on' : ''}" data-ix="${k}">${x.name}</button>`).join('');
    $('#inv-rate-lbl').textContent = invEd.kind === 'fixa' ? INDEXES[invEd.index].lbl : 'Quanto rende ao ano (%)';
    const ap = [...invEd.aportes].sort((a, b) => b.d.localeCompare(a.d)), h = draftHolding();
    $('#ap-total').innerHTML = `<span>Total investido</span><b>${fmt(h.amount)}</b>`;
    $('#ap-list').innerHTML = ap.map(x => `<div class="prov-row"><span>${shortDate(x.d)}</span><b>${fmt(x.v)}</b><button type="button" data-rmap="${x.id}" aria-label="Remover">×</button></div>`).join('') || `<p class="empty-note" style="padding:4px 2px">Nenhum valor declarado ainda. Digite quanto investiu e toque em Somar.</p>`;
    $$('#ap-list [data-rmap]').forEach(b => b.addEventListener('click', () => { invEd.aportes = invEd.aportes.filter(x => x.id !== b.dataset.rmap); syncInv(); }));
    // mês a mês + média automática
    const ms = monthsOf(h).slice().reverse(), st = rendStats(h);
    $('#mh-list').innerHTML = ms.map(x => `<div class="prov-row"><span>${cap(MES_LONGO[+x.m.slice(5) - 1])}/${x.m.slice(2, 4)}${x.bal ? `<small>montante ${fmt(x.bal)}</small>` : ''}</span><b>${fmt(+x.v || 0)}${x.bal && x.v ? `<small>${(x.v / x.bal * 100).toFixed(2).replace('.', ',')}%</small>` : ''}</b><button type="button" data-rmmh="${x.m}" aria-label="Remover">×</button></div>`).join('') || `<p class="empty-note" style="padding:4px 2px">Nenhum mês lançado. Lance quanto rendeu (o mês passado já vem escolhido).</p>`;
    $$('#mh-list [data-rmmh]').forEach(b => b.addEventListener('click', () => { invEd.history = invEd.history.filter(x => x.m !== b.dataset.rmmh); syncInv(); }));
    $('#mh-avg').classList.toggle('hidden', !st);
    if (st) $('#mh-avg').innerHTML = `<small>Média automática</small><b>${fmt(st.avg)} <span>por mês</span></b><span class="avg-from">${(st.pct * 100).toFixed(2).replace('.', ',')}% ao mês sobre o montante · de ${st.n} ${st.n === 1 ? 'mês' : 'meses'}: ${st.months.map(monthShort).join(', ')}</span>`;
    $('#inv-rate-box').classList.toggle('muted-box', !!st);
    $('#inv-rate-note').textContent = st ? 'Com meses lançados, vale a média do que rendeu (a taxa abaixo fica só de reserva).' : 'Ainda sem meses lançados: o rendimento é estimado por esta taxa.';
    const m = holdingMonthly(h);
    $('#inv-preview').textContent = h.amount ? (st ? `Média de ${fmt(m)} por mês (${pct1(holdingAnnual(h))} ao ano no ritmo atual).` : `Rende cerca de ${fmt(m)} por mês (${pct1(holdingAnnual(h))} ao ano, bruto, antes do IR).`) : '';
  }
  const addMonthRow = () => {
    const mk = $('#mh-month').value, v = Parsers.parseAmount($('#mh-v').value), bal = Parsers.parseAmount($('#mh-bal').value);
    if (!mk) { toast('Escolha o mês'); return false; }
    if (!(isFinite(v) && v >= 0) && !(isFinite(bal) && bal > 0)) { $('#mh-v').focus(); toast('Digite quanto rendeu'); return false; }
    const tmp = { history: invEd.history }; setMonth(tmp, mk, isFinite(v) ? v : 0, isFinite(bal) ? bal : null); invEd.history = tmp.history;
    $('#mh-v').value = ''; $('#mh-bal').value = ''; syncInv(); return true;
  };
  $('#mh-add').addEventListener('click', addMonthRow);
  $('#inv-kind').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const was = invEd.kind; invEd.kind = b.dataset.k; if (was !== invEd.kind && !invEd.editing) $('#inv-rate').value = String(invEd.kind === 'variavel' ? 10 : INDEXES[invEd.index].def); syncInv(); });
  $('#inv-index').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const prevDef = INDEXES[invEd.index].def;
    invEd.index = b.dataset.ix;
    if (!$('#inv-rate').value || Parsers.parseAmount($('#inv-rate').value) === prevDef) $('#inv-rate').value = String(INDEXES[invEd.index].def);
    syncInv();
  });
  $('#inv-rate').addEventListener('input', syncInv);
  const addAporte = () => {
    const d = $('#ap-date').value || todayStr(), v = Parsers.parseAmount($('#ap-value').value);
    if (!isFinite(v) || v <= 0) { $('#ap-value').focus(); toast('Digite quanto investiu'); return false; }
    invEd.aportes.push({ id: uid(), d, v: r2(v) });
    $('#ap-value').value = ''; syncInv(); return true;
  };
  $('#ap-add').addEventListener('click', addAporte);
  $('#ap-value').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addAporte(); } });
  $('#inv-close').addEventListener('click', closeInv);
  $('#inv-backdrop').addEventListener('click', closeInv);
  $('#inv-delete').addEventListener('click', async () => {
    if (!invEd.editing || !(await ask({ title: `Excluir “${invEd.editing.name}”?`, text: 'Os valores investidos declarados nela também saem.', ok: 'Excluir', danger: true }))) return;
    invCfg().holdings = invCfg().holdings.filter(h => h.id !== invEd.editing.id); save(); closeInv(); render(); toast('Aplicação excluída');
  });
  $('#inv-sheet').addEventListener('submit', e => {
    e.preventDefault();
    if (Parsers.parseAmount($('#ap-value').value) > 0) addAporte(); // digitou e não tocou em Somar: soma também
    if (Parsers.parseAmount($('#mh-v').value) > 0 || Parsers.parseAmount($('#mh-bal').value) > 0) addMonthRow();
    const h = draftHolding();
    const name = $('#inv-name').value.trim() || (h.kind === 'fixa' ? `Renda fixa (${INDEXES[h.index].name})` : 'Renda variável');
    if (!(h.amount > 0)) { $('#ap-value').focus(); toast('Digite quanto investiu'); return; }
    const data = { name, kind: h.kind, index: h.index, rate: h.rate, aportes: h.aportes, history: h.history, amount: h.amount };
    const iv = invCfg();
    if (invEd.editing) Object.assign(iv.holdings.find(x => x.id === invEd.editing.id), data); else iv.holdings.push({ id: uid(), ...data });
    save(); closeInv(); render(); toast(`${name}: ${fmt(h.amount)} investidos · ${fmt(holdingMonthly(data))} por mês`);
  });

  /* =================== painéis =================== */
  function openSpaces() {
    const list = $('#space-list');
    list.innerHTML = spaces.list.map(s => {
      const d = s.id === spaces.active ? db : load(s.id);
      const on = s.id === spaces.active, shut = !on && !isOpen(s);
      return `<div class="space-item ${on ? 'on' : ''}" data-id="${s.id}">
        <button class="space-main" data-act="open"><span class="space-av" style="background:${s.color}">${esc(s.name.trim()[0]?.toUpperCase() || '?')}</span>
          <span class="grow"><b>${esc(s.name)}</b><small>${shut ? `🔒 ${esc(acctUser(s))}` : `${d.txs.length} lançamento${d.txs.length === 1 ? '' : 's'} · ${d.banks.length} conta${d.banks.length === 1 ? '' : 's'}${locked(s) ? ' · 🔒' : ''}${on ? ' · aberto agora' : ''}`}</small></span>
          ${on ? `<span class="space-check">${svg('ok')}</span>` : `<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>`}</button>
        ${shut ? '' : `<div class="space-tools"><button data-act="rename">Renomear</button>${on ? '' : '<button data-act="delete" class="danger">Excluir</button>'}</div>`}
      </div>`;
    }).join('');
    list.querySelectorAll('.space-item').forEach(el => {
      const id = el.dataset.id, s = spaces.list.find(x => x.id === id);
      el.querySelectorAll('[data-act]').forEach(b => b.addEventListener('click', async () => {
        if (b.dataset.act === 'open') {
          if (id === spaces.active) { closeSpaces(); return; }
          if (!isOpen(s) && s.cloud) {
            if (cloudSession() === s.cloud.uid && (!hasSteps(s) || (await verifySteps(s)))) markOpen(id);
            else { closeSpaces(); enterSpace(id); showAuth('login'); toast(`Entre com a conta ${s.cloud.email}`); return; }
          } else if (!isOpen(s)) {
            const pw = await askPw(`Senha de “${s.name}”`, `Esse painel é a conta “${s.login.user}”. Digite a senha para abrir.`, 'Entrar'); if (pw == null) return;
            if (!(await checkPw(s, pw))) { toast('Senha incorreta'); return; }
            if (!(await verifySteps(s))) { toast('Verificação não concluída'); return; }
            markOpen(id);
          }
          switchSpace(id);
        }
        if (b.dataset.act === 'rename') {
          const n = await askText({ title: 'Renomear painel', ok: 'Salvar', input: { value: s.name, placeholder: 'Nome do painel' } }); if (!n) return;
          s.name = n.trim().slice(0, 40); saveSpaces(); renderTop(); openSpaces();
        }
        if (b.dataset.act === 'delete') {
          const d = load(id);
          if (!(await ask({ title: `Excluir o painel “${s.name}”?`, text: `${d.txs.length ? `Ele tem ${d.txs.length} lançamento${d.txs.length > 1 ? 's' : ''}. ` : ''}Não dá para desfazer.`, ok: 'Excluir', danger: true }))) return;
          try { localStorage.removeItem(spaceKey(id)); } catch (e) { /* */ }
          spaces.list = spaces.list.filter(x => x.id !== id); saveSpaces(); openSpaces();
          toast('Painel excluído');
        }
      }));
    });
    $('#space-new-name').value = '';
    $('#spaces-sheet').classList.remove('hidden'); $('#spaces-backdrop').classList.remove('hidden');
  }
  const closeSpaces = () => { $('#spaces-sheet').classList.add('hidden'); $('#spaces-backdrop').classList.add('hidden'); };
  function switchSpace(id) {
    save();
    spaces.active = id; saveSpaces();
    db = load(); dataVer++;
    ui.bank = ''; ui.monthPick = null; ui.list = { q: '', cat: '', type: '', bank: '', merchant: null, limit: 80 };
    slots = null; review = [];
    applyTheme();
    closeSpaces(); go('panorama');
    toast(`Painel “${currentSpace().name}”`);
    if (currentSpace().cloud) { watchMeta(currentSpace()); cloudPull(); } else { unsubMeta?.(); unsubMeta = null; }
  }
  $('#space-btn').addEventListener('click', openSpaces);
  $('#manage-spaces').addEventListener('click', openSpaces);
  $('#spaces-close').addEventListener('click', closeSpaces);
  $('#spaces-backdrop').addEventListener('click', closeSpaces);
  $('#space-new').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#space-new-name').value.trim();
    if (!name) { $('#space-new-name').focus(); toast('Dê um nome ao painel'); return; }
    const id = uid();
    spaces.list.push({ id, name: name.slice(0, 40), color: SPACE_COLORS[spaces.list.length % SPACE_COLORS.length] });
    try { localStorage.setItem(spaceKey(id), JSON.stringify(emptyDb())); } catch (err) { /* */ }
    saveSpaces(); switchSpace(id);
  });


  /* =================== contas: na nuvem (Google, Microsoft, e-mail) ou só neste aparelho =================== */
  // Toda pessoa entra com uma conta. Conta na nuvem: os dados ficam salvos na conta e também no celular
  // (funciona sem internet e sincroniza quando a internet volta). Conta deste aparelho: usuário e senha locais.
  const AUTH_KEY = STORE_KEY + ':auth', WELCOME_KEY = STORE_KEY + ':welcome', CS_KEY = STORE_KEY + ':cloudSession';
  const CLOUD = window.CLOUD_CONFIG && window.CLOUD_CONFIG.apiKey ? window.CLOUD_CONFIG : null;
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  const unhex = h => new Uint8Array((h.match(/../g) || []).map(x => parseInt(x, 16)));
  async function pwHash(pw, salt) {
    if (window.crypto?.subtle) {
      const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
      return 'p:' + hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: unhex(salt), iterations: 120000, hash: 'SHA-256' }, k, 256));
    }
    let h = 2166136261 >>> 0; const t = salt + '|' + pw; // reserva para navegadores sem criptografia
    for (let r = 0; r < 20000; r++) for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i) ^ r, 16777619) >>> 0;
    return 'f:' + h.toString(16);
  }
  const newSalt = () => { const a = new Uint8Array(16); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => { a[i] = Math.random() * 256; }); return hex(a); };
  const normUser = u => String(u || '').trim().toLowerCase().replace(/\s+/g, '');
  const locked = sp => !!(sp?.login || sp?.cloud);
  const hasLogins = () => spaces.list.some(locked);
  const secOf = sp => sp.login || (sp.sec ||= {});
  const acctUser = sp => sp.login?.user || sp.cloud?.email || sp.name;
  const unlockedIds = () => { try { return JSON.parse(sessionStorage.getItem(AUTH_KEY)) || []; } catch (e) { return []; } };
  const setUnlocked = ids => { try { sessionStorage.setItem(AUTH_KEY, JSON.stringify(ids)); } catch (e) { /* */ } };
  const isOpen = sp => !locked(sp) || unlockedIds().includes(sp.id);
  const markOpen = id => { const u = unlockedIds(); if (!u.includes(id)) u.push(id); setUnlocked(u); };
  const cloudSession = () => { try { return localStorage.getItem(CS_KEY) || ''; } catch (e) { return ''; } };
  const setCloudSession = uid => { try { uid ? localStorage.setItem(CS_KEY, uid) : localStorage.removeItem(CS_KEY); } catch (e) { /* */ } };
  async function makeLogin(user, pw) { const salt = newSalt(); return { user: normUser(user), salt, hash: await pwHash(pw, salt) }; }
  const checkPw = async (sp, pw) => !!sp?.login && (await pwHash(pw, sp.login.salt)) === sp.login.hash;
  const userTaken = (u, except) => spaces.list.some(x => x.login && x.login.user === normUser(u) && x.id !== except);
  function pwProblem(user, pw, pw2, except) {
    if (normUser(user).length < 3) return 'O usuário precisa ter pelo menos 3 letras';
    if (userTaken(user, except)) return 'Já existe uma conta com esse usuário neste aparelho';
    if (String(pw).length < 4) return 'A senha precisa ter pelo menos 4 caracteres';
    if (pw !== pw2) return 'As duas senhas não são iguais';
    return '';
  }
  const emptyData = d => !d.txs.length && !d.banks.length && !(d.incomes || []).length && !(d.parcs || []).length && !(d.subs || []).length;
  // abre um painel sem passar pela troca normal (usado pela tela de entrada)
  function enterSpace(id, view = 'panorama') {
    if (id !== spaces.active) { try { localStorage.setItem(spaceKey(spaces.active), JSON.stringify(db)); } catch (e) { /* */ } spaces.active = id; saveSpaces(); db = load(); dataVer++; ui.bank = ''; ui.monthPick = null; slots = null; review = []; }
    applyTheme(); hideAuth(); go(view);
    setTimeout(() => window.appNotifs?.(), 400);
  }
  // primeira conta do celular: fica com o painel que já estava em uso (com os dados dele)
  function adoptableSpace() {
    const cur = currentSpace();
    if (!locked(cur)) return cur;
    return spaces.list.find(x => !locked(x) && !emptyData(load(x.id))) || null;
  }
  function newSpace(name) {
    const sp = { id: uid(), name: String(name || 'Minha conta').slice(0, 40), color: SPACE_COLORS[spaces.list.length % SPACE_COLORS.length] };
    spaces.list.push(sp); try { localStorage.setItem(spaceKey(sp.id), JSON.stringify(emptyDb())); } catch (e) { /* */ }
    return sp;
  }
  const seeWelcome = () => { try { localStorage.setItem(WELCOME_KEY, '1'); } catch (e) { /* */ } };
  const authOn = () => !$('#auth').classList.contains('hidden');
  const hasSteps = sp => { const L = sp.login || sp.sec || {}; return !!(L.bio?.on || L.totp?.secret || L.email?.on); };
  let authLinkTo = null; // painel que vai ganhar uma conta na nuvem (em Mais → Conta)
  function authMode(m) {
    const cloudOn = !!CLOUD, linking = m === 'link';
    $('#auth-cloud').classList.toggle('hidden', !cloudOn || !['start', 'login', 'link'].includes(m));
    $('#auth-unlock').classList.toggle('hidden', m !== 'unlock');
    $('#auth-local').classList.toggle('hidden', !['local', 'new'].includes(m) && cloudOn);
    $('#auth-login').classList.toggle('hidden', !(m === 'local' || (!cloudOn && ['start', 'login'].includes(m))));
    $('#auth-new').classList.toggle('hidden', m !== 'new');
    $('#auth-create').classList.toggle('hidden', !(m === 'local' || (!cloudOn && ['start', 'login'].includes(m))));
    $('#auth-or').classList.toggle('hidden', !cloudOn || linking || m === 'unlock');
    $('#auth-local-open').classList.toggle('hidden', !cloudOn || !['start', 'login'].includes(m));
    $('#auth-cloud-back').classList.toggle('hidden', !cloudOn || !['local', 'new'].includes(m));
    $('#auth-cancel').classList.toggle('hidden', !linking);
    $('#ac-email').classList.add('hidden'); $('#ac-email-open').classList.remove('hidden'); $('#ac-msg').textContent = '';
    $('#auth-sub').textContent = m === 'new' ? 'Conta só deste aparelho: usuário e senha ficam aqui' : m === 'local' ? 'Conta só deste aparelho (sem internet)'
      : linking ? 'Escolha a conta onde os dados deste painel vão ficar salvos' : m === 'unlock' ? 'Confirme que é você' : CLOUD ? 'Entre com a sua conta: seus dados ficam salvos nela' : 'Entre na sua conta';
    $('#auth-back').classList.toggle('hidden', !(m === 'new' && spaces.list.some(x => x.login)));
    if (m === 'new') { $('#an-name').value = ''; $('#an-user').value = ''; $('#an-pw').value = ''; $('#an-pw2').value = ''; }
    if (m === 'unlock') { const sp = currentSpace(); $('#au-name').textContent = sp.name; $('#au-mail').textContent = sp.cloud?.email || ''; }
    authLinkTo = linking ? spaces.active : null;
  }
  function showAuth(mode) {
    closeSpaces?.();
    authMode(mode || 'start');
    $('#al-pw').value = ''; $('#al-msg').textContent = '';
    const cur = currentSpace(); if (cur.login && !$('#al-user').value) $('#al-user').value = cur.login.user;
    if (cur.cloud && !$('#ac-mail').value) $('#ac-mail').value = cur.cloud.email || '';
    $('#auth').classList.remove('hidden'); document.documentElement.classList.add('auth-open');
  }
  function hideAuth() { $('#auth').classList.add('hidden'); document.documentElement.classList.remove('auth-open'); $('#al-pw').value = ''; $('#ac-pw').value = ''; authLinkTo = null; }
  // o que mostrar ao abrir o app
  function bootMode() {
    const sp = currentSpace();
    if (sp.cloud) { if (cloudSession() === sp.cloud.uid) { if (isOpen(sp)) return null; if (hasSteps(sp)) return 'unlock'; markOpen(sp.id); return null; } return 'login'; }
    if (sp.login) return isOpen(sp) ? null : CLOUD ? 'local' : 'login';
    return 'start'; // sem conta: entrar é obrigatório
  }
  const needAuth = () => !!bootMode();
  // depois de entrar num painel vazio: como começar
  async function firstSteps() {
    if (!emptyData(db)) return;
    const fk = spaceKey(spaces.active) + ':first';
    try { if (localStorage.getItem(fk)) return; localStorage.setItem(fk, '1'); } catch (e) {}
    const ch = await new Promise(res => openPicker('Como você quer começar?', (body, done) => {
      body.innerHTML = `<button type="button" class="restore-opt" data-m="fatura"><b>Enviar uma fatura ou extrato</b><small>PDF, OFX, CSV ou Excel do banco</small></button>
        <label class="restore-opt"><input type="file" class="hidden" id="first-backup"><b>Restaurar um backup antigo</b><small>Arquivo salvo pelo app</small></label>
        <button type="button" class="restore-opt" data-m="zero"><b>Começar do zero</b><small>Registre os gastos pelo botão +</small></button>`;
      body.querySelector('#first-backup').addEventListener('change', ev => { const f = ev.target.files[0]; if (f) done(f); });
      body.onclick = ev => { const b = ev.target.closest('[data-m]'); if (b) done(b.dataset.m); };
    }).then(res));
    if (ch === 'fatura') { go('importar'); toast('Escolha o banco e o arquivo da fatura'); }
    if (ch instanceof File) { const d = parseBackup(await ch.text().catch(() => '')); if (!d) { toast('Esse arquivo não é um backup do app'); return; } await restoreBackup(d, { forceMerge: true, into: spaces.active }); cloudDirty(); }
  }
  // ---- conta deste aparelho ----
  $('#auth-login').addEventListener('submit', async e => {
    e.preventDefault();
    const u = normUser($('#al-user').value), pw = $('#al-pw').value, sp = spaces.list.find(x => x.login?.user === u);
    if (!u || !pw) { $('#al-msg').textContent = 'Digite o usuário e a senha'; return; }
    if (!sp || !(await checkPw(sp, pw))) { $('#al-msg').textContent = 'Usuário ou senha incorretos'; $('#al-pw').value = ''; $('#al-pw').focus(); return; }
    if (!(await verifySteps(sp))) { $('#al-msg').textContent = 'Verificação não concluída. Tente de novo.'; $('#al-pw').value = ''; return; }
    setUnlocked([sp.id]); seeWelcome(); enterSpace(sp.id); toast(`Olá! Conta “${sp.name}” aberta`); firstSteps();
  });
  $('#auth-new').addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('#an-name').value.trim() || $('#an-user').value.trim(), user = $('#an-user').value, pw = $('#an-pw').value;
    const bad = pwProblem(user, pw, $('#an-pw2').value); if (bad) { toast(bad); return; }
    const sp = adoptableSpace() || newSpace(name);
    sp.name = name.slice(0, 40); sp.login = await makeLogin(user, pw);
    saveSpaces(); setUnlocked([sp.id]); seeWelcome(); enterSpace(sp.id); save();
    toast(`Conta criada. Entre com “${sp.login.user}” e sua senha`); firstSteps();
  });
  $('#auth-create').addEventListener('click', () => authMode('new'));
  $('#auth-back').addEventListener('click', () => authMode('local'));
  $('#auth-local-open').addEventListener('click', () => authMode(spaces.list.some(x => x.login) ? 'local' : 'new'));
  $('#auth-cloud-back').addEventListener('click', () => authMode('start'));
  $('#auth-cancel').addEventListener('click', () => hideAuth());
  $('#au-go').addEventListener('click', async () => {
    const sp = currentSpace(); if (!(await verifySteps(sp))) { toast('Verificação não concluída'); return; }
    markOpen(sp.id); hideAuth(); render();
  });
  $('#au-other').addEventListener('click', () => authMode('login'));
  $('#auth-forgot').addEventListener('click', async () => {
    const u = normUser($('#al-user').value), sp = spaces.list.find(x => x.login?.user === u);
    const ch = await new Promise(res => openPicker('Esqueci a senha', (body, done) => {
      body.innerHTML = `<p class="restore-q">A senha da conta deste aparelho não dá para recuperar. Você pode:</p>
        <label class="restore-opt"><input type="file" class="hidden" id="forgot-file"><b>Abrir um arquivo de backup</b><small>Os dados do backup entram como um painel novo, sem senha. Depois você cria uma conta para ele em Mais.</small></label>
        ${sp ? `<button type="button" class="restore-opt danger" data-m="del"><b>Apagar a conta “${esc(sp.name)}”</b><small>Apaga deste aparelho os dados dessa conta. Não dá para desfazer.</small></button>` : `<p class="restore-q">Para apagar uma conta, digite o usuário dela antes de tocar em “Esqueci a senha”.</p>`}`;
      body.querySelector('#forgot-file').addEventListener('change', ev => { const f = ev.target.files[0]; if (f) done(f); });
      body.onclick = ev => { const b = ev.target.closest('[data-m]'); if (b) done(b.dataset.m); };
    }).then(res));
    if (ch instanceof File) {
      const d = parseBackup(await ch.text().catch(() => ''));
      if (!d) { toast('Esse arquivo não é um backup do app'); return; }
      const before = new Set(spaces.list.map(x => x.id));
      await restoreBackup(d, { forceMerge: true, asNew: true });
      const nw = spaces.list.find(x => !before.has(x.id));
      if (nw) { seeWelcome(); markOpen(nw.id); enterSpace(nw.id); toast('Crie uma conta para este painel em Mais → Conta'); }
      return;
    }
    if (ch === 'del' && sp) {
      if (!(await ask({ title: `Apagar a conta “${sp.name}”?`, text: 'Todos os lançamentos, contas, rendas e investimentos dela serão apagados deste aparelho. Os arquivos de backup já salvos continuam onde estão.', ok: 'Apagar conta', danger: true }))) return;
      try { localStorage.removeItem(spaceKey(sp.id)); prefKeys(sp.id).forEach(k => localStorage.removeItem(k)); localStorage.removeItem(themeKey(sp.id)); } catch (e) { /* */ }
      spaces.list = spaces.list.filter(x => x.id !== sp.id);
      if (!spaces.list.length) spaces.list.push({ id: 'main', name: 'Meu painel', color: SPACE_COLORS[0] });
      if (spaces.active === sp.id) { spaces.active = spaces.list[0].id; db = load(); dataVer++; }
      saveSpaces(); stashNow?.(); $('#al-user').value = ''; toast('Conta apagada');
      showAuth(bootMode() || 'start');
    }
  });
  $$('#auth .pw-eye').forEach(b => b.addEventListener('click', () => { const i = b.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; b.classList.toggle('on', i.type === 'text'); }));
  // ao voltar para o app depois de 5 minutos fora, pede a senha (ou as etapas de segurança) de novo
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); cloudPushSoon(0); return; }
    const sp = currentSpace();
    if (hiddenAt && Date.now() - hiddenAt > 5 * 60000 && (sp.login || (sp.cloud && hasSteps(sp)))) { setUnlocked([]); showAuth(bootMode() || 'login'); }
    hiddenAt = 0; cloudPull();
  });

  /* ---------- nuvem (Firebase): login e sincronização ---------- */
  let fb = null, cloudUser = null, cloudReady = null, unsubMeta = null;
  const CHUNK = 250000; // pedaços de texto bem abaixo do limite de 1 MB por documento
  const syncKey = id => `${spaceKey(id)}:sync`;
  const syncSt = id => { try { return JSON.parse(localStorage.getItem(syncKey(id))) || {}; } catch (e) { return {}; } };
  const setSync = (id, st) => { try { localStorage.setItem(syncKey(id), JSON.stringify(st)); } catch (e) { /* */ } };
  function loadScriptOnce(src) {
    return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('script')); document.head.append(s); });
  }
  function cloudInit() {
    if (!CLOUD) return Promise.resolve(null);
    return cloudReady ||= (window.FB ? Promise.resolve() : loadScriptOnce('vendor/firebase.min.js')).then(() => {
      const app = FB.initializeApp(CLOUD);
      const auth = FB.initializeAuth(app, { persistence: [FB.indexedDBLocalPersistence, FB.browserLocalPersistence], popupRedirectResolver: FB.browserPopupRedirectResolver });
      const store = FB.initializeFirestore(app, { experimentalAutoDetectLongPolling: true });
      if (CLOUD.emulator) { FB.connectAuthEmulator(auth, CLOUD.emulator.auth || 'http://127.0.0.1:9099', { disableWarnings: true }); FB.connectFirestoreEmulator(store, '127.0.0.1', CLOUD.emulator.firestore || 8085); }
      fb = { app, auth, store };
      FB.getRedirectResult(auth).then(r => { if (r?.user) cloudSignedIn(r.user); }).catch(e => authErr(e));
      FB.onAuthStateChanged(auth, u => {
        cloudUser = u;
        const sp = currentSpace();
        if (u && sp.cloud?.uid === u.uid) { watchMeta(sp); cloudPull(); } else { unsubMeta?.(); unsubMeta = null; }
        renderAcctIfOpen();
      });
      return fb;
    }).catch(e => { cloudReady = null; throw e; });
  }
  const renderAcctIfOpen = () => { if (ui.view === 'ajustes') renderAcct(); };
  const AUTH_MSG = { 'auth/invalid-credential': 'E-mail ou senha incorretos', 'auth/wrong-password': 'E-mail ou senha incorretos', 'auth/user-not-found': 'Não existe conta com esse e-mail. Toque em “Criar conta”.',
    'auth/email-already-in-use': 'Esse e-mail já tem conta. Toque em “Entrar”.', 'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres', 'auth/invalid-email': 'E-mail inválido',
    'auth/network-request-failed': 'Sem internet. Para entrar pela primeira vez, conecte-se.', 'auth/popup-closed-by-user': 'Login cancelado', 'auth/cancelled-popup-request': 'Login cancelado',
    'auth/too-many-requests': 'Muitas tentativas. Espere um pouco e tente de novo.', 'auth/unauthorized-domain': 'Este endereço ainda não foi autorizado no Firebase (veja o guia).',
    'auth/operation-not-allowed': 'Esse tipo de login ainda não foi ligado no Firebase (veja o guia).', 'auth/account-exists-with-different-credential': 'Esse e-mail já entra por outro jeito (Google ou e-mail e senha).' };
  function authErr(e) { const m = AUTH_MSG[e?.code] || (e?.message ? `Não consegui entrar (${e.code || e.message})` : 'Não consegui entrar'); $('#ac-msg').textContent = m; toast(m); }
  const busy = on => $('#auth').classList.toggle('busy', on);
  async function signInWith(kind) {
    $('#ac-msg').textContent = '';
    if (!navigator.onLine) { authErr({ code: 'auth/network-request-failed' }); return; }
    busy(true);
    try {
      await cloudInit();
      if (kind === 'google' && window.Android?.googleSignIn) { // no APK o Google não permite login dentro do app: usa a conta do próprio Android
        const tok = await new Promise(res => { const id = uid(); googleWaits[id] = res; window.Android.googleSignIn(CLOUD.googleWebClientId || '', id); });
        if (!tok?.token) { if (tok?.err) toast(tok.err); return; }
        const r = await FB.signInWithCredential(fb.auth, FB.GoogleAuthProvider.credential(tok.token)); await cloudSignedIn(r.user); return;
      }
      const prov = kind === 'google' ? new FB.GoogleAuthProvider() : new FB.OAuthProvider('microsoft.com');
      prov.setCustomParameters({ prompt: 'select_account' });
      if (IS_STANDALONE && IS_IOS) { await FB.signInWithRedirect(fb.auth, prov); return; }
      try { const r = await FB.signInWithPopup(fb.auth, prov); await cloudSignedIn(r.user); }
      catch (e) { if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') await FB.signInWithRedirect(fb.auth, prov); else throw e; }
    } catch (e) { authErr(e); } finally { busy(false); }
  }
  const googleWaits = {};
  window.onGoogle = (id, token, err) => { const f = googleWaits[id]; delete googleWaits[id]; if (f) f({ token, err }); };
  async function emailAuth(mode) {
    const mail = $('#ac-mail').value.trim(), pw = $('#ac-pw').value;
    if (!validEmail(mail)) { authErr({ code: 'auth/invalid-email' }); return; }
    if (mode === 'reset') {
      busy(true);
      try { await cloudInit(); await FB.sendPasswordResetEmail(fb.auth, mail); toast('Enviamos um e-mail para você criar uma senha nova'); $('#ac-msg').textContent = `Veja a caixa de entrada (e o spam) de ${mail}.`; }
      catch (e) { authErr(e); } finally { busy(false); }
      return;
    }
    if (pw.length < 6) { authErr({ code: 'auth/weak-password' }); return; }
    if (!navigator.onLine) { authErr({ code: 'auth/network-request-failed' }); return; }
    busy(true);
    try {
      await cloudInit();
      if (mode === 'new') {
        const r = await FB.createUserWithEmailAndPassword(fb.auth, mail, pw);
        const nm = $('#ac-name').value.trim(); if (nm) await FB.updateProfile(r.user, { displayName: nm }).catch(() => {});
        FB.sendEmailVerification(r.user).catch(() => {});
        await cloudSignedIn(r.user, nm);
      } else { const r = await FB.signInWithEmailAndPassword(fb.auth, mail, pw); await cloudSignedIn(r.user); }
    } catch (e) { authErr(e); } finally { busy(false); }
  }
  // entrou na nuvem: abre (ou cria) o painel dessa conta e traz os dados
  async function cloudSignedIn(u, nm) {
    const provider = u.providerData?.[0]?.providerId || 'password';
    let sp = spaces.list.find(x => x.cloud?.uid === u.uid);
    const linkTo = authLinkTo && spaces.list.find(x => x.id === authLinkTo);
    if (!sp && linkTo && !linkTo.cloud) { sp = linkTo; if (sp.login) { const { user, salt, hash, ...steps } = sp.login; sp.sec = steps; delete sp.login; } }
    if (!sp) { sp = adoptableSpace() || newSpace(nm || u.displayName || u.email?.split('@')[0]); if (!sp.cloud && (sp.name === 'Meu painel' || !sp.name)) sp.name = (nm || u.displayName || u.email?.split('@')[0] || 'Minha conta').slice(0, 40); }
    sp.cloud = { uid: u.uid, email: u.email || '', provider };
    saveSpaces(); setCloudSession(u.uid); cloudUser = u;
    if (hasSteps(sp) && !(await verifySteps(sp))) { toast('Verificação não concluída'); await FB.signOut(fb.auth).catch(() => {}); setCloudSession(''); return; }
    seeWelcome(); markOpen(sp.id); enterSpace(sp.id);
    toast(`Olá${u.displayName ? ', ' + u.displayName.split(' ')[0] : ''}! Buscando seus dados…`);
    await cloudPull(true);
    watchMeta(sp);
    firstSteps();
  }
  $('#ac-google').addEventListener('click', () => signInWith('google'));
  $('#ac-ms').addEventListener('click', () => signInWith('microsoft'));
  $('#ac-email-open').addEventListener('click', () => { $('#ac-email').classList.remove('hidden'); $('#ac-email-open').classList.add('hidden'); setTimeout(() => $('#ac-mail').focus(), 60); });
  $('#ac-email').addEventListener('submit', e => { e.preventDefault(); emailAuth('in'); });
  $('#ac-new').addEventListener('click', () => { const on = $('#ac-name-l').classList.contains('hidden'); if (on) { $('#ac-name-l').classList.remove('hidden'); $('#ac-new').textContent = 'Criar conta com este e-mail'; $('#ac-name').focus(); return; } emailAuth('new'); });
  $('#ac-reset').addEventListener('click', () => emailAuth('reset'));
  // ---- sincronização: o celular guarda tudo; a nuvem recebe uma cópia sempre que algo muda ----
  function cloudPayload(id) {
    const d = id === spaces.active ? db : load(id);
    return JSON.stringify({ data: d, theme: readTheme(id), prefs: Object.fromEntries(prefKeys(id).map(k => { try { return [k.slice(spaceKey(id).length), localStorage.getItem(k)]; } catch (e) { return [k, null]; } }).filter(([, v]) => v != null)) });
  }
  let pushT = 0, syncing = false;
  function cloudDirty() {
    const sp = currentSpace(); if (!sp?.cloud) return;
    const st = syncSt(sp.id); if (!st.dirty) { st.dirty = true; setSync(sp.id, st); }
    cloudPushSoon(4000);
  }
  function cloudPushSoon(ms) { clearTimeout(pushT); pushT = setTimeout(() => cloudPush(), ms); }
  const withTimeout = (p, ms = 20000) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);
  const cloudOk = sp => !!(sp?.cloud && fb && cloudUser && cloudUser.uid === sp.cloud.uid && navigator.onLine);
  async function readCloud(uidv) {
    const meta = await withTimeout(FB.getDoc(FB.doc(fb.store, 'users', uidv)));
    if (!meta.exists()) return { meta: null };
    const m = meta.data(), parts = [];
    for (let i = 0; i < (m.chunks || 0); i++) { const c = await withTimeout(FB.getDoc(FB.doc(fb.store, 'users', uidv, 'chunks', String(i)))); parts.push(c.exists() ? c.data().d : ''); }
    return { meta: m, payload: parts.join('') };
  }
  async function writeCloud(sp, text) {
    const n = Math.max(1, Math.ceil(text.length / CHUNK)), at = Date.now(), uidv = sp.cloud.uid;
    const old = (await withTimeout(FB.getDoc(FB.doc(fb.store, 'users', uidv)))).data()?.chunks || 0;
    const b = FB.writeBatch(fb.store);
    for (let i = 0; i < n; i++) b.set(FB.doc(fb.store, 'users', uidv, 'chunks', String(i)), { d: text.slice(i * CHUNK, (i + 1) * CHUNK) });
    for (let i = n; i < old; i++) b.delete(FB.doc(fb.store, 'users', uidv, 'chunks', String(i)));
    b.set(FB.doc(fb.store, 'users', uidv), { v: 1, chunks: n, updatedAt: at, size: text.length, name: sp.name, device: DEVICE_ID, app: 'financas-martins' });
    await withTimeout(b.commit(), 30000);
    return at;
  }
  function applyCloud(sp, payload) {
    let p; try { p = JSON.parse(payload); } catch (e) { return false; }
    if (!p?.data) return false;
    try { localStorage.setItem(spaceKey(sp.id), JSON.stringify(migrate(p.data))); } catch (e) { /* */ }
    if (p.theme) writeTheme(sp.id, p.theme);
    for (const [k, v] of Object.entries(p.prefs || {})) { try { localStorage.setItem(spaceKey(sp.id) + k, v); } catch (e) { /* */ } }
    if (sp.id === spaces.active) { db = load(); dataVer++; slots = null; applyTheme(); }
    return true;
  }
  async function cloudPull(first) {
    const sp = currentSpace(); if (!cloudOk(sp) || syncing) return;
    syncing = true;
    try {
      const st = syncSt(sp.id), { meta, payload } = await readCloud(sp.cloud.uid);
      if (!meta) { st.dirty = true; setSync(sp.id, st); syncing = false; return cloudPush(); } // conta nova: sobe o que o celular tem
      if (first && meta.name && meta.name !== sp.name) { sp.name = meta.name; saveSpaces(); renderTop?.(); }
      if (meta.updatedAt === st.at) { syncing = false; if (st.dirty) return cloudPush(); return; }
      if (st.dirty || (first && st.at == null && !emptyData(sp.id === spaces.active ? db : load(sp.id)))) {
        // mudou nos dois lugares: junta (nada é perdido) e sobe o resultado
        let p; try { p = JSON.parse(payload); } catch (e) { p = null; }
        if (p?.data) { const local = sp.id === spaces.active ? db : load(sp.id); const merged = migrate(p.data); mergeData(merged, local); p.data = merged; applyCloud(sp, JSON.stringify(p)); }
        st.at = meta.updatedAt; st.dirty = true; setSync(sp.id, st); syncing = false; render(); return cloudPush();
      }
      if (applyCloud(sp, payload)) { st.at = meta.updatedAt; st.dirty = false; st.last = Date.now(); setSync(sp.id, st); render(); if (!first) toast('Atualizado com o que foi feito em outro aparelho'); }
    } catch (e) { /* sem internet: tenta de novo depois */ } finally { syncing = false; renderAcctIfOpen(); }
  }
  async function cloudPush() {
    const sp = currentSpace(); if (!cloudOk(sp) || syncing) return;
    const st = syncSt(sp.id); if (!st.dirty) return;
    syncing = true;
    try {
      const meta = (await withTimeout(FB.getDoc(FB.doc(fb.store, 'users', sp.cloud.uid)))).data();
      if (meta && st.at != null && meta.updatedAt !== st.at) { syncing = false; return cloudPull(); } // outro aparelho salvou antes: junta primeiro
      const at = await writeCloud(sp, cloudPayload(sp.id));
      Object.assign(st, { at, dirty: false, last: Date.now() }); setSync(sp.id, st);
      await pushPhotos(sp);
    } catch (e) { /* sem internet: fica marcado e sobe quando voltar */ } finally { syncing = false; renderAcctIfOpen(); }
  }
  function watchMeta(sp) {
    unsubMeta?.(); unsubMeta = null;
    if (!cloudOk(sp)) return;
    unsubMeta = FB.onSnapshot(FB.doc(fb.store, 'users', sp.cloud.uid), s => { const m = s.data(); if (m && m.updatedAt !== syncSt(sp.id).at && m.device !== DEVICE_ID) cloudPull(); }, () => {});
  }
  window.addEventListener('online', () => { cloudPull(); });
  const DEVICE_ID = (() => { try { let d = localStorage.getItem(STORE_KEY + ':device'); if (!d) { d = uid(); localStorage.setItem(STORE_KEY + ':device', d); } return d; } catch (e) { return 'x'; } })();
  async function cloudSignOut() {
    save(); await cloudPush().catch(() => {});
    unsubMeta?.(); unsubMeta = null;
    try { if (fb) await FB.signOut(fb.auth); } catch (e) { /* */ }
    setCloudSession(''); cloudUser = null; setUnlocked([]); showAuth('start');
  }
  function syncText(sp) {
    const st = syncSt(sp.id);
    if (!navigator.onLine) return st.dirty ? 'Sem internet: o que você fizer fica no celular e sobe quando a internet voltar' : 'Sem internet agora · tudo salvo no celular';
    if (!cloudUser || cloudUser.uid !== sp.cloud.uid) return 'Conectando à sua conta…';
    if (st.dirty) return 'Salvando na nuvem…';
    return st.last ? `Tudo salvo na nuvem · ${fmtWhen(new Date(st.last).toISOString())}` : 'Tudo salvo na nuvem';
  }

  // cartão “Conta” em Mais
  function renderAcct() {
    const sp = currentSpace(), el = $('#acct-body'); if (!el) return;
    const av = `<span class="space-av" style="background:${sp.color}">${esc(sp.name.trim()[0]?.toUpperCase() || '?')}</span>`;
    const provName = { 'google.com': 'Google', 'microsoft.com': 'Microsoft', password: 'e-mail e senha' };
    if (sp.cloud) {
      el.innerHTML = `<div class="acct-who">${av}<span class="grow"><b>${esc(sp.name)}</b><small>${esc(sp.cloud.email)} · ${provName[sp.cloud.provider] || 'conta'}</small></span></div>
        <div class="sync-box"><span class="sync-dot ${syncSt(sp.id).dirty || !navigator.onLine ? 'wait' : ''}"></span><span class="grow">${esc(syncText(sp))}</span><button class="link" data-acct="sync">Sincronizar</button></div>
        ${stepsHtml(sp)}
        ${sp.cloud.provider === 'password' ? '<div class="acct-acts one"><button class="ghost small" data-acct="reset">Trocar senha (por e-mail)</button></div>' : ''}
        <button class="cta" data-acct="out">Sair da conta</button>
        <p class="restore-note">Seus dados ficam no celular e na sua conta. Entre com a mesma conta em outro celular ou pelo site e tudo aparece lá.</p>`;
    } else if (sp.login) {
      el.innerHTML = `<div class="acct-who">${av}<span class="grow"><b>${esc(sp.name)}</b><small>Usuário: ${esc(sp.login.user)} · conta só deste aparelho</small></span></div>
        ${CLOUD ? '<button class="cta" data-acct="link">Salvar na nuvem (Google ou e-mail)</button>' : ''}
        ${stepsHtml(sp)}
        <div class="acct-acts"><button class="ghost small" data-acct="pw">Trocar senha</button><button class="ghost small" data-acct="out">Sair da conta</button></div>
        <p class="restore-note">A senha fica só neste aparelho. ${CLOUD ? 'Ligando a uma conta na nuvem, os dados ficam salvos nela e aparecem em qualquer celular.' : 'Guarde o arquivo de backup em lugar seguro.'}</p>`;
    } else {
      el.innerHTML = `<p class="acct-note">Este painel ainda não tem conta.</p>
        ${CLOUD ? '<button class="cta" data-acct="link">Entrar com Google ou e-mail</button>' : ''}<button class="${CLOUD ? 'ghost' : 'cta'}" data-acct="new">Criar conta só deste aparelho</button>`;
    }
    el.querySelectorAll('[data-acct]').forEach(b => b.addEventListener('click', () => acctAction(b.dataset.acct)));
    el.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => toggleStep(b.dataset.step)));
  }
  const askPw = (title, text, ok = 'Continuar') => openDlg({ title, text, icon: 'lock', ok, input: { type: 'password', placeholder: 'Senha' } }).then(v => typeof v === 'string' ? v : null);
  async function acctAction(a) {
    const sp = currentSpace();
    if (a === 'out') { if (sp.cloud) return cloudSignOut(); save(); setUnlocked([]); showAuth(CLOUD ? 'start' : 'login'); return; }
    if (a === 'mail') { if (await configMail()) renderAcct(); return; }
    if (a === 'sync') { if (!navigator.onLine) { toast('Sem internet agora'); return; } toast('Sincronizando…'); await cloudInit().catch(() => {}); const st = syncSt(sp.id); st.dirty = true; setSync(sp.id, st); await cloudPull(); renderAcct(); return; }
    if (a === 'reset') { await cloudInit(); try { await FB.sendPasswordResetEmail(fb.auth, sp.cloud.email); toast(`Enviamos um e-mail para ${sp.cloud.email} trocar a senha`); } catch (e) { authErr(e); } return; }
    if (a === 'link') { showAuth('link'); return; }
    if (a === 'new' || a === 'pw') {
      if (a === 'pw') { const cur = await askPw('Senha atual', `Digite a senha atual de “${sp.login.user}”.`); if (cur == null) return; if (!(await checkPw(sp, cur))) { toast('Senha incorreta'); return; } }
      const user = a === 'pw' ? sp.login.user : await askText({ title: 'Escolha um usuário', text: 'É com ele que você entra. Sem espaços, pelo menos 3 letras.', icon: 'user', ok: 'Próximo', input: { value: normUser(sp.name), placeholder: 'ex.: felipe' } });
      if (!user) return;
      if (a === 'new') { const bad = pwProblem(user, '1234', '1234', sp.id); if (bad) { toast(bad); return; } }
      const pw = await askPw(a === 'pw' ? 'Nova senha' : 'Crie uma senha', 'Pelo menos 4 caracteres.', 'Próximo'); if (pw == null) return;
      const pw2 = await askPw('Repita a senha', 'Digite a mesma senha de novo.', 'Salvar'); if (pw2 == null) return;
      const bad = pwProblem(user, pw, pw2, sp.id); if (bad) { toast(bad); return; }
      const keep = sp.login ? (({ user: _u, salt: _s, hash: _h, ...st }) => st)(sp.login) : {};
      sp.login = { ...keep, ...(await makeLogin(user, pw)) }; saveSpaces(); markOpen(sp.id); seeWelcome(); save();
      toast(a === 'pw' ? 'Senha trocada' : `Conta criada: entre com “${sp.login.user}” e sua senha`); renderAcct();
    }
  }


  /* =================== etapas de segurança de cada conta =================== */
  // Depois da senha, cada conta pode pedir: biometria (digital ou rosto), código do app autenticador e código por e-mail.
  const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const unb64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  // biometria: no Android, a do próprio sistema; no iPhone/navegador, Face ID/Touch ID pelo WebAuthn
  const bioWaits = {};
  window.onBio = (id, ok, msg) => { const f = bioWaits[id]; delete bioWaits[id]; if (f) f({ ok, msg }); };
  async function bioKind() {
    if (window.Android?.bioStatus) { const st = window.Android.bioStatus(); return st === 'ok' ? 'android' : st === 'unenrolled' ? 'unenrolled' : null; }
    try { if (window.PublicKeyCredential && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()) return 'webauthn'; } catch (e) { /* */ }
    return null;
  }
  const bioName = () => IS_IOS ? 'Face ID ou Touch ID' : 'digital ou rosto';
  function androidBio(title, sub) {
    return new Promise(res => { const id = uid(); bioWaits[id] = res; try { window.Android.bioAuth(id, title, sub); } catch (e) { delete bioWaits[id]; res({ ok: false, msg: e.message }); } });
  }
  async function bioEnroll(sp) {
    const k = await bioKind();
    if (k === 'unenrolled') { toast('Cadastre uma digital ou o rosto nas configurações do celular primeiro'); return null; }
    if (!k) { toast('Este aparelho não tem biometria disponível'); return null; }
    if (k === 'android') { const r = await androidBio('Ativar biometria', `Conta ${acctUser(sp)}`); return r.ok ? { on: true } : (r.msg && toast(r.msg), null); }
    try {
      const c = await navigator.credentials.create({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), rp: { name: 'Finanças Martins' },
        user: { id: crypto.getRandomValues(new Uint8Array(16)), name: acctUser(sp), displayName: sp.name },
        pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
        authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' }, timeout: 60000 } });
      return { on: true, cred: b64(c.rawId) };
    } catch (e) { toast('Biometria não ativada'); return null; }
  }
  async function bioCheck(sp) {
    const k = await bioKind();
    if (!k || k === 'unenrolled') return 'skip'; // aparelho sem biometria: valem as outras etapas
    if (k === 'android') { const r = await androidBio('Confirme que é você', `Entrar na conta ${acctUser(sp)}`); return r.ok; }
    if (!secOf(sp).bio?.cred) return 'skip';
    try { await navigator.credentials.get({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), allowCredentials: [{ type: 'public-key', id: unb64(secOf(sp).bio.cred) }], userVerification: 'required', timeout: 60000 } }); return true; }
    catch (e) { return false; }
  }
  // verificação em 2 passos: código de 6 números que muda a cada 30 s (Google Authenticator, Microsoft Authenticator…)
  const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const b32enc = a => { let bits = '', out = ''; for (const x of a) bits += x.toString(2).padStart(8, '0'); for (let i = 0; i < bits.length; i += 5) out += B32[parseInt(bits.slice(i, i + 5).padEnd(5, '0'), 2)]; return out; };
  const b32dec = t => { let bits = ''; for (const c of t.replace(/[\s=]/g, '').toUpperCase()) { const v = B32.indexOf(c); if (v >= 0) bits += v.toString(2).padStart(5, '0'); } const out = []; for (let i = 0; i + 8 <= bits.length; i += 8) out.push(parseInt(bits.slice(i, i + 8), 2)); return new Uint8Array(out); };
  async function totpAt(secret, step) {
    const key = await crypto.subtle.importKey('raw', b32dec(secret), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
    const msg = new ArrayBuffer(8), dv = new DataView(msg); dv.setUint32(0, Math.floor(step / 4294967296)); dv.setUint32(4, step >>> 0);
    const h = new Uint8Array(await crypto.subtle.sign('HMAC', key, msg)), o = h[19] & 15;
    return String((((h[o] & 127) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3]) % 1e6).padStart(6, '0');
  }
  async function totpOk(secret, code) {
    code = String(code || '').replace(/\D/g, ''); if (code.length !== 6) return false;
    const now = Math.floor(Date.now() / 30000);
    for (const d of [0, -1, 1]) if ((await totpAt(secret, now + d)) === code) return true;
    return false;
  }
  const otpUri = (sp, secret) => `otpauth://totp/${encodeURIComponent('Finanças Martins:' + acctUser(sp))}?secret=${secret}&issuer=${encodeURIComponent('Finanças Martins')}&digits=6&period=30`;
  function qrSvg(text) {
    if (!window.qrcode) return '';
    const q = qrcode(0, 'M'); q.addData(text); q.make();
    return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  }
  function totpSetup(sp) {
    const secret = b32enc(crypto.getRandomValues(new Uint8Array(20))), uri = otpUri(sp, secret);
    return openPicker('Verificação em 2 passos', (body, done) => {
      body.innerHTML = `<p class="restore-q">1. Instale um app autenticador (Google Authenticator, Microsoft Authenticator…).<br>2. No app, toque em <b>+</b> e leia o código abaixo, ou toque em “Abrir no autenticador”.<br>3. Digite o código de 6 números que aparecer.</p>
        <div class="otp-qr">${qrSvg(uri)}</div>
        <a class="ghost small otp-open" href="${uri}">Abrir no autenticador</a>
        <div class="otp-key"><small>Ou digite esta chave no app</small><b>${secret.match(/.{1,4}/g).join(' ')}</b></div>
        <form class="otp-row" autocomplete="off"><input inputmode="numeric" maxlength="7" placeholder="000000" aria-label="Código de 6 números"><button class="cta" type="submit">Confirmar</button></form>`;
      const f = body.querySelector('form'), inp = f.querySelector('input');
      f.addEventListener('submit', async e => { e.preventDefault(); if (await totpOk(secret, inp.value)) done({ secret }); else { inp.value = ''; inp.focus(); toast('Código incorreto. Use o código que está aparecendo agora no app.'); } });
    });
  }
  // código por e-mail (pelo serviço EmailJS, configurado uma vez neste aparelho)
  const MAIL_KEY = STORE_KEY + ':emailjs';
  const mailCfg = () => { try { const c = JSON.parse(localStorage.getItem(MAIL_KEY)); return c?.service && c?.template && c?.key ? c : null; } catch (e) { return null; } };
  const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e || '').trim());
  const maskEmail = e => { const [u, d] = String(e).split('@'); return `${u.slice(0, 2)}${'•'.repeat(Math.max(1, u.length - 2))}@${d}`; };
  async function sendMailCode(sp, addr, code) {
    const c = mailCfg(); if (!c) { toast('Configure o envio de e-mail em Mais → Conta e senha'); return false; }
    try {
      const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service_id: c.service, template_id: c.template, user_id: c.key, template_params: { to_email: addr, email: addr, code, passcode: code, user: acctUser(sp), app_name: 'Finanças Martins' } }) });
      if (r.ok) return true;
      toast(`O serviço de e-mail recusou o envio (${r.status}). Confira as chaves.`); return false;
    } catch (e) { toast('Sem internet: não consegui enviar o e-mail'); return false; }
  }
  const newCode = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 1e6).padStart(6, '0');
  async function mailRound(sp, addr, title) {
    let code = newCode(), at = Date.now();
    toast('Enviando o código…');
    if (!(await sendMailCode(sp, addr, code))) return false;
    for (let i = 0; i < 4; i++) {
      const v = await openDlg({ title, text: `Enviamos um código de 6 números para ${maskEmail(addr)}. Vale por 10 minutos. Não chegou? Veja o spam, ou deixe vazio e toque em Reenviar.`, icon: 'mail', ok: 'Confirmar', cancel: 'Cancelar', input: { mode: 'numeric', placeholder: '000000', allowEmpty: true } });
      if (typeof v !== 'string') return false;
      if (!v.trim()) { code = newCode(); at = Date.now(); if (!(await sendMailCode(sp, addr, code))) return false; toast('Código reenviado'); i--; continue; }
      if (Date.now() - at > 10 * 60000) { toast('Código vencido: enviamos outro'); code = newCode(); at = Date.now(); if (!(await sendMailCode(sp, addr, code))) return false; continue; }
      if (v.replace(/\D/g, '') === code) return true;
      toast('Código incorreto');
    }
    return false;
  }
  // roda as etapas ligadas da conta, depois da senha certa
  async function verifySteps(sp) {
    const L = sp.login || sp.sec || {};
    if (L.bio?.on) {
      let ok = false;
      for (let i = 0; i < 3 && !ok; i++) {
        const r = await bioCheck(sp); if (r === 'skip') { ok = true; break; }
        ok = r; if (!ok && !(await ask({ title: 'Biometria não confirmada', text: `Tente de novo com ${bioName()}.`, ok: 'Tentar de novo', icon: 'lock' }))) return false;
      }
      if (!ok) return false;
    }
    if (L.totp?.secret) {
      let ok = false;
      for (let i = 0; i < 4 && !ok; i++) {
        const v = await openDlg({ title: 'Verificação em 2 passos', text: 'Abra o app autenticador e digite o código de 6 números de “Finanças Martins”.', icon: 'lock', ok: 'Confirmar', input: { mode: 'numeric', placeholder: '000000' } });
        if (typeof v !== 'string') return false;
        ok = await totpOk(L.totp.secret, v); if (!ok) toast('Código incorreto');
      }
      if (!ok) return false;
    }
    if (L.email?.on && L.email.addr) { if (!(await mailRound(sp, L.email.addr, 'Código enviado por e-mail'))) return false; }
    return true;
  }
  const stepsOf = sp => { const L = sp.login || sp.sec || {}; return [L.bio?.on && 'biometria', L.totp?.secret && 'app autenticador', L.email?.on && 'e-mail'].filter(Boolean); };
  async function configMail() {
    const c = mailCfg() || {};
    if (!(await ask({ title: 'Envio de e-mail (EmailJS)', icon: 'mail', ok: 'Continuar',
      text: 'Para o app mandar o código, use uma conta grátis do EmailJS (emailjs.com):\n\n1. Em Email Services, conecte seu Gmail → copie o Service ID.\n2. Em Email Templates, crie um modelo: em “To Email” escreva {{to_email}} e no texto use {{code}} → copie o Template ID.\n3. Em Account, copie a Public Key.\n\nAs chaves ficam salvas só neste aparelho.' }))) return false;
    const service = await askText({ title: 'Service ID', icon: 'mail', ok: 'Próximo', input: { value: c.service || '', placeholder: 'service_xxxxxxx' } }); if (!service) return false;
    const template = await askText({ title: 'Template ID', icon: 'mail', ok: 'Próximo', input: { value: c.template || '', placeholder: 'template_xxxxxxx' } }); if (!template) return false;
    const key = await askText({ title: 'Public Key', icon: 'mail', ok: 'Salvar', input: { value: c.key || '', placeholder: 'chave pública da conta' } }); if (!key) return false;
    try { localStorage.setItem(MAIL_KEY, JSON.stringify({ service: service.trim(), template: template.trim(), key: key.trim() })); } catch (e) { /* */ }
    toast('Envio de e-mail configurado'); return true;
  }
  async function toggleStep(step) {
    const sp = currentSpace(); if (!locked(sp)) return; const L = secOf(sp);
    const on = step === 'bio' ? L.bio?.on : step === 'totp' ? !!L.totp?.secret : L.email?.on;
    if (sp.login) {
      const pw = await askPw(on ? 'Desligar esta etapa?' : 'Confirme sua senha', on ? 'Digite a senha da conta para desligar.' : 'Digite a senha da conta para ligar esta etapa.', on ? 'Desligar' : 'Continuar');
      if (pw == null) return; if (!(await checkPw(sp, pw))) { toast('Senha incorreta'); return; }
    } else if (hasSteps(sp)) { if (!(await verifySteps(sp))) { toast('Verificação não concluída'); return; } }
    else if (on === undefined && !(await ask({ title: 'Ligar esta etapa?', text: 'Ela será pedida sempre que você abrir o app com esta conta.', ok: 'Ligar', icon: 'lock' }))) return;
    if (on) { if (step === 'bio') delete L.bio; else if (step === 'totp') delete L.totp; else delete L.email; saveSpaces(); save(); renderAcct(); toast('Etapa desligada'); return; }
    if (step === 'bio') { const r = await bioEnroll(sp); if (!r) return; L.bio = r; toast(`Biometria ligada: ${bioName()} ao entrar`); }
    if (step === 'totp') { const r = await totpSetup(sp); if (!r) return; L.totp = r; toast('Verificação em 2 passos ligada'); }
    if (step === 'email') {
      if (!mailCfg() && !(await configMail())) return;
      const addr = await askText({ title: 'Seu e-mail', text: 'O código de cada entrada vai para este e-mail.', icon: 'mail', ok: 'Enviar código', input: { value: L.email?.addr || '', placeholder: 'voce@gmail.com', mode: 'email' } });
      if (!addr) return; if (!validEmail(addr)) { toast('E-mail inválido'); return; }
      if (!(await mailRound(sp, addr.trim(), 'Confirme seu e-mail'))) return;
      L.email = { on: true, addr: addr.trim().toLowerCase() }; toast('Código por e-mail ligado');
    }
    saveSpaces(); save(); renderAcct();
  }
  function stepsHtml(sp) {
    const L = secOf(sp), sw = on => `<span class="switch ${on ? 'on' : ''}" aria-hidden="true"><i></i></span>`;
    const row = (k, ic, t, d, on) => `<button class="sec-row" data-step="${k}" role="switch" aria-checked="${!!on}"><span class="sec-ic">${svg(ic)}</span><span class="grow"><b>${t}</b><small>${d}</small></span>${sw(on)}</button>`;
    const mc = mailCfg();
    return `<div class="sec-steps"><span class="fs-lbl">Etapas de segurança ao entrar</span>
      ${row('bio', 'face', 'Biometria e rosto', IS_IOS ? 'Face ID ou Touch ID' : 'Digital ou reconhecimento facial do celular', L.bio?.on)}
      ${row('totp', 'shield', 'Verificação em 2 passos', 'Código do app autenticador (Google Authenticator)', !!L.totp?.secret)}
      ${row('email', 'mail', 'Código por e-mail', L.email?.on ? `Envia para ${esc(maskEmail(L.email.addr))} · precisa de internet` : 'Envia um código para o seu e-mail · precisa de internet', L.email?.on)}
      <button class="link sec-mail" data-acct="mail">${mc ? 'Envio de e-mail configurado · alterar chaves' : 'Configurar envio de e-mail (EmailJS)'}</button></div>`;
  }



  /* =================== registro automático pelas notificações do banco (Android) =================== */
  // O Android guarda as notificações de compra/Pix; aqui cada uma vira um lançamento (com a marca “notificação”).
  const PKG_INST = { 'com.nu.production': 'nubank', 'br.com.intermedium': 'inter', 'com.santander.app': 'santander', 'com.itau': 'itau', 'br.com.itau': 'itau',
    'com.bradesco': 'bradesco', 'br.com.bradesco': 'bradesco', 'br.com.bb.android': 'bb', 'br.gov.caixa': 'caixa', 'br.com.caixa': 'caixa', 'com.c6bank.app': 'c6', 'com.picpay': 'picpay',
    'com.mercadopago.wallet': 'mercadopago', 'com.btg': 'btg', 'br.com.alelo': 'alelo', 'br.com.ticket': 'ticket', 'com.vr': 'vr', 'br.com.vr': 'vr', 'com.sodexo': 'pluxee', 'com.pluxee': 'pluxee',
    'com.flash': 'flash', 'br.com.flash': 'flash', 'com.caju': 'caju', 'br.com.caju': 'caju', 'br.com.swile': 'swile' };
  const NAME_INST = [['nubank', 'nubank'], ['inter', 'inter'], ['santander', 'santander'], ['itaú', 'itau'], ['itau', 'itau'], ['bradesco', 'bradesco'], ['banco do brasil', 'bb'], ['caixa', 'caixa'],
    ['c6', 'c6'], ['picpay', 'picpay'], ['mercado pago', 'mercadopago'], ['btg', 'btg'], ['alelo', 'alelo'], ['ticket', 'ticket'], ['vr ', 'vr'], ['pluxee', 'pluxee'], ['sodexo', 'pluxee'], ['flash', 'flash'], ['caju', 'caju'], ['swile', 'swile']];
  const NOT_SPEND = /ganhe|oferta|promo|cashback dispon|limite dispon|limite de|fatura (fechou|fechada|está|vence|dispon)|vence (hoje|amanh)|boleto dispon|empr[eé]stimo|pr[eé]-aprovad|simula|investimento rendeu|rendeu|cupom|desconto de/i;
  // carteiras do celular: a notificação de pagamento por aproximação é "LOJA" + "R$ 12,50 com Nubank Visa ••1234"
  const WALLET_PKGS = ['com.google.android.apps.walletnfcrel', 'com.google.android.apps.wallet', 'com.samsung.android.spay', 'com.samsung.android.samsungpay'];
  function parseNotif(n) {
    const title = String(n.title || ''), text = String(n.text || ''), all = `${title}. ${text}`.replace(/\s+/g, ' ');
    const low = all.toLowerCase();
    const m = all.match(/R\$\s?(-?[\d.]+,\d{2}|-?\d+(?:\.\d{2})?)/); if (!m) return null;
    const amount = Math.abs(Parsers.parseAmount(m[1])); if (!amount || !isFinite(amount)) return null;
    if (NOT_SPEND.test(low)) return null;
    if (WALLET_PKGS.some(p => String(n.pkg || '').startsWith(p)) && !/estorno|devolu|reembols|recus|negad|n[aã]o aprovad/.test(low)) {
      const shop = (!/^R\$/.test(title.trim()) && title.trim()) || (all.match(/\s(?:em|no|na)\s([^.,;]+?)(?:\s+com\s|[.,;]|$)/i)?.[1] || '').trim() || 'Compra por aproximação';
      const inst = NAME_INST.find(([k]) => low.includes(k))?.[1] || null;
      const d = new Date(+n.at || Date.now());
      return { amount: -amount, desc: shop.slice(0, 60), inst, credit: !/d[eé]bito/.test(low), date: ds(d), time: `${pad(d.getHours())}:${pad(d.getMinutes())}`, key: `${n.pkg}|${n.at}|${amount}`, wallet: true };
    }
    const isIn = /(recebe(u|ido)|recebimento|caiu na|dep[oó]sito|estorno|devolu|reembols|cr[eé]dito em conta|transfer[eê]ncia recebida|pix recebido)/.test(low) && !/compra|voc[eê] (pagou|enviou)/.test(low);
    const isOut = /compra|aprovad|pagamento|pago|pagou|pix enviado|enviou|transfer[eê]ncia (enviada|realizada)|d[eé]bito|saque|gasto|cart[aã]o/.test(low);
    if (!isIn && !isOut) return null;
    // onde foi: “em LOJA”, “no LOJA”, “para PESSOA”
    let desc = '';
    const cut = x => x.replace(/\s+(no|com|para o|pelo|via|às|as|em \d|final|cart[aã]o|aprovad|foi|R\$).*$/i, '').replace(/[.,;:!]+$/, '').trim();
    for (const re of [...(isIn ? [/(?:recebeu|recebid[ao]|recebimento|caiu).*?\sde\s(?!R\$)([^.,;]+)/i] : []), /(?:aprovad[ao]|realizad[ao]|compra)[^.]*?\sem\s(?!\d{1,2}\/)([^.,;]+)/i, /\s(?:no estabelecimento|na loja|no local)\s([^.,;]+)/i, /\s(?:para|pra)\s(?!o cart|a conta|sua)([^.,;]+)/i, /\sde\s([^.,;]+?)\s(?:foi|caiu)/i, /\sem\s(?!\d{1,2}\/)([A-Z0-9][^.,;]{2,})/]) {
      const x = all.match(re); if (x) { const c = cut(x[1]); if (c && c.length >= 2 && !/^R\$/.test(c)) { desc = c; break; } }
    }
    if (!desc) desc = title && !/^R\$/.test(title) ? title : (isIn ? 'Entrada' : 'Gasto');
    desc = desc.slice(0, 60);
    if (/^pix\b/i.test(low) || /\bpix\b/.test(low)) desc = /^pix/i.test(desc) ? desc : `Pix ${isIn ? 'de' : 'para'} ${desc}`;
    const inst = Object.entries(PKG_INST).find(([p]) => String(n.pkg || '').startsWith(p))?.[1] || NAME_INST.find(([k]) => low.includes(k) || String(n.app || '').toLowerCase().includes(k))?.[1] || null;
    const credit = /cr[eé]dito|cart[aã]o|fatura/.test(low) && !/d[eé]bito|pix/.test(low);
    const d = new Date(+n.at || Date.now());
    return { amount: isIn ? amount : -amount, desc, inst, credit, date: ds(d), time: `${pad(d.getHours())}:${pad(d.getMinutes())}`, key: `${n.pkg}|${n.at}|${amount}` };
  }
  const notifOn = () => !!window.Android?.takeNotifs && db.autoNotif?.on !== false;
  // lança o que chegou por notificação (roda ao abrir e ao voltar para o app)
  window.appNotifs = function appNotifs() {
    if (!window.Android?.takeNotifs || needAuth()) return;
    let list = []; try { list = JSON.parse(window.Android.takeNotifs() || '[]'); } catch (e) { return; }
    if (!list.length) return;
    if (db.autoNotif?.on === false) return;
    const seen = new Set(db.notifSeen || []), added = [];
    for (const n of list) {
      const p = parseNotif(n); if (!p || seen.has(p.key)) continue;
      seen.add(p.key);
      if (db.txs.some(t => t.date === p.date && Math.abs(t.amount - p.amount) < 0.005 && norm(t.desc).slice(0, 8) === norm(p.desc).slice(0, 8))) continue;
      // a mesma compra costuma ser avisada pelo banco e pela carteira (Google Wallet): mesmo valor em até 10 minutos = uma só
      const mins = s => { const [h, m] = String(s || '').split(':').map(Number); return h * 60 + m; };
      const kind = p.wallet ? 'wallet' : 'bank';
      if (db.txs.some(t => t.source === 'notif' && (t.nk || 'bank') !== kind && t.date === p.date && Math.abs(t.amount - p.amount) < 0.005 && t.time && Math.abs(mins(t.time) - mins(p.time)) <= 10)) continue;
      const accs = p.inst ? db.banks.filter(b => b.inst === p.inst) : [];
      const acc = accs.find(b => (b.type === 'credito') === p.credit) || accs[0] || null;
      const t = { id: uid(), date: p.date, time: p.time, amount: p.amount, desc: p.desc, cat: guessCat(p.desc, p.amount, acc?.type), bank: acc?.id || null, source: 'notif', nk: kind, createdAt: new Date().toISOString() };
      const meth = acc ? methodFromBank?.(acc) : null; if (meth) t.method = meth;
      db.txs.push(t); added.push(t);
    }
    db.notifSeen = [...seen].slice(-400);
    if (!added.length) { save(); return; }
    save(); render();
    const tot = added.reduce((a, t) => a + Math.abs(t.amount), 0);
    toast(added.length === 1 ? `Registrado pela notificação: ${added[0].desc} · ${fmt(Math.abs(added[0].amount))}` : `${added.length} lançamentos registrados pelas notificações · ${fmt(tot)}`);
  };
  function notifCardHtml() {
    if (!window.Android?.notifStatus) return '';
    if (window.Android.notifStatus() === 'none') return `<div class="card" id="notif-card"><div class="card-head"><div><h3>Registro automático</h3><p>Fica na versão “Automático” do app</p></div></div>
      <p class="hint" style="display:block;margin:0">Nela, a notificação de compra ou Pix do banco (ou do Google Wallet, ao pagar por aproximação) vira um lançamento sozinha. O Android pede para pausar o Play Protect por um minuto na instalação, porque o app lê notificações. Ela instala por cima desta, sem perder nada.</p></div>`;
    const on = window.Android.notifStatus() === 'on', paused = db.autoNotif?.on === false;
    return `<div class="card" id="notif-card"><div class="card-head"><div><h3>Registro automático</h3><p>Quando você paga, a notificação do banco ou do Google Wallet vira um lançamento sozinha</p></div></div>
      <div class="toggle-row"><div class="grow"><b>${on ? (paused ? 'Pausado' : 'Ligado') : 'Desligado'}</b><small>${on ? (paused ? 'O app não está lendo as notificações agora.' : 'Compras, Pix e pagamentos que aparecem nas notificações entram no app com a marca “notificação”. Confira e edite quando quiser.') : 'Para ligar, permita que o Finanças Martins leia as notificações. Só as de compra e pagamento com valor em R$ são usadas; nada sai do celular.'}</small></div>
        <button class="switch ${on && !paused ? 'on' : ''}" id="notif-toggle" role="switch" aria-checked="${on && !paused}" aria-label="Registro automático"><i></i></button></div></div>`;
  }
  function bindNotifCard() {
    $('#notif-toggle')?.addEventListener('click', async () => {
      const on = window.Android.notifStatus() === 'on';
      if (!on) {
        if (!(await ask({ title: 'Ligar o registro automático', icon: 'bell', ok: 'Abrir configurações', text: 'Na tela que vai abrir, toque em “Finanças Martins” e permita o acesso às notificações. Depois volte para o app.\n\nO app só usa notificações de compra, Pix e pagamento com valor em R$. Conversas e e-mails são ignorados.' }))) return;
        db.autoNotif = { on: true }; save(); window.Android.openNotifSettings(); return;
      }
      db.autoNotif = { on: db.autoNotif?.on === false }; save(); renderSettings();
      toast(db.autoNotif.on ? 'Registro automático ligado' : 'Registro automático pausado');
    });
  }

  /* =================== fotos dos lançamentos =================== */
  // Cada foto é reduzida (até 1280 px, JPEG) e guardada no próprio celular; a conta na nuvem leva uma cópia.
  const idbPh = (() => {
    let dbp = null;
    const open = () => (dbp ||= new Promise((res, rej) => {
      const r = indexedDB.open('financas-photos', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('p');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    }));
    const run = (mode, fn) => open().then(d => new Promise((res, rej) => {
      const t = d.transaction('p', mode); const rq = fn(t.objectStore('p'));
      t.oncomplete = () => res(rq.result); t.onerror = () => rej(t.error);
    }));
    return { get: k => run('readonly', st => st.get(k)), set: (k, v) => run('readwrite', st => st.put(v, k)), del: k => run('readwrite', st => st.delete(k)), keys: () => run('readonly', st => st.getAllKeys()) };
  })();
  const phCache = {};
  function shrinkPhoto(file, max = 1280, q = 0.72) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        res(c.toDataURL('image/jpeg', q));
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('img')); };
      img.src = url;
    });
  }
  async function photoData(id) {
    if (phCache[id]) return phCache[id];
    let d = await idbPh.get(id).catch(() => null);
    if (!d) d = await cloudPhoto(id).catch(() => null); // veio de outro aparelho: busca na conta
    if (d) phCache[id] = d;
    return d;
  }
  async function addPhotoFiles(files) {
    const ids = [];
    for (const f of [...files].slice(0, 4)) {
      if (!/^image\//.test(f.type) && !/\.(jpe?g|png|heic|webp)$/i.test(f.name)) continue;
      try { const d = await shrinkPhoto(f); const id = 'ph' + uid(); await idbPh.set(id, d); phCache[id] = d; ids.push(id); } catch (e) { toast('Não consegui abrir essa foto'); }
    }
    return ids;
  }
  // escolher: câmera ou galeria
  function pickPhotos() {
    return openPicker('Adicionar foto', (body, done) => {
      body.innerHTML = `<label class="restore-opt"><input type="file" accept="image/*" capture="environment" class="hidden" data-ph="cam"><b>Tirar foto agora</b><small>Do que comprou, do recibo ou do lugar</small></label>
        <label class="restore-opt"><input type="file" accept="image/*" multiple class="hidden" data-ph="gal"><b>Escolher da galeria</b><small>Até 4 fotos</small></label>`;
      body.querySelectorAll('input[data-ph]').forEach(i => i.addEventListener('change', async ev => { const fs = ev.target.files; if (!fs?.length) return; done(await addPhotoFiles(fs)); }));
    });
  }
  const thumbsHtml = (ids, rm) => ids.map(id => `<span class="ph-th" data-view="${id}"><img alt="Foto" data-src="${id}">${rm ? `<button type="button" class="ph-rm" data-rm="${id}" aria-label="Tirar foto">×</button>` : ''}</span>`).join('');
  async function fillThumbs(root) {
    for (const im of root.querySelectorAll('img[data-src]')) { const d = await photoData(im.dataset.src); if (d) im.src = d; else im.closest('.ph-th')?.classList.add('missing'); }
    root.querySelectorAll('[data-view]').forEach(el => el.addEventListener('click', ev => { if (ev.target.closest('[data-rm]')) return; ev.stopPropagation(); viewPhoto(el.dataset.view); }));
  }
  async function viewPhoto(id) {
    const d = await photoData(id); if (!d) { toast('Foto ainda não baixada'); return; }
    const v = $('#ph-view'); v.querySelector('img').src = d; v.classList.remove('hidden');
  }
  // deixa as fotos à mão (para o backup sair na hora, sem esperar)
  idbPh.keys().then(ks => ks.forEach(k => idbPh.get(k).then(d => { if (d) phCache[k] = d; }))).catch(() => {});
  $('#ph-view').addEventListener('click', () => $('#ph-view').classList.add('hidden'));
  // na janela de registrar: fotos antes de salvar
  let sheetPhotos = [];
  function renderSheetPhotos() {
    const el = $('#tx-photos'); el.innerHTML = thumbsHtml(sheetPhotos, true); el.classList.toggle('hidden', !sheetPhotos.length);
    $('#photo-add').classList.toggle('on', sheetPhotos.length > 0);
    el.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', ev => { ev.stopPropagation(); sheetPhotos = sheetPhotos.filter(x => x !== b.dataset.rm); renderSheetPhotos(); }));
    fillThumbs(el);
  }
  $('#photo-add').addEventListener('click', async () => { const ids = await pickPhotos(); if (ids?.length) { sheetPhotos = [...sheetPhotos, ...ids].slice(0, 6); renderSheetPhotos(); } });
  // nuvem: cada foto num documento próprio
  async function cloudPhoto(id) {
    const sp = currentSpace(); if (!cloudOk(sp)) return null;
    const s = await withTimeout(FB.getDoc(FB.doc(fb.store, 'users', sp.cloud.uid, 'photos', id)), 15000);
    const d = s.exists() ? s.data().d : null; if (d) idbPh.set(id, d).catch(() => {});
    return d;
  }
  async function pushPhotos(sp) {
    const st = syncSt(sp.id), up = new Set(st.ph || []);
    const d = sp.id === spaces.active ? db : load(sp.id);
    const ids = d.txs.flatMap(t => t.photos || []).filter(id => !up.has(id));
    for (const id of ids) {
      const data = await idbPh.get(id).catch(() => null); if (!data) continue;
      await withTimeout(FB.setDoc(FB.doc(fb.store, 'users', sp.cloud.uid, 'photos', id), { d: data, at: Date.now() }), 30000);
      up.add(id); st.ph = [...up]; setSync(sp.id, st);
    }
  }

  /* =================== backup =================== */
  var stashT = 0;
  function scheduleStash() { if (!window.Android?.stashBackup) return; clearTimeout(stashT); stashT = setTimeout(() => stashNow(), 4000); }
  const BK_KEY = STORE_KEY + ':backup';
  let bk = {};
  try { bk = JSON.parse(localStorage.getItem(BK_KEY)) || {}; } catch (e) { /* */ }
  const saveBk = () => { try { localStorage.setItem(BK_KEY, JSON.stringify(bk)); } catch (e) { /* */ } };
  const daysSince = iso => iso ? Math.floor((Date.now() - new Date(iso)) / 86400000) : Infinity;
  const fmtWhen = iso => { const d = new Date(iso); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} às ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const canAutoFolder = () => !!(window.Android?.pickBackupFolder && window.Android?.writeBackup);
  const totalTxs = () => spaces.list.reduce((n, s) => n + (s.id === spaces.active ? db : load(s.id)).txs.length, 0);
  function backupPayload() {
    save();
    return buildPayload();
  }
  // o que cada painel tem (para mostrar antes de salvar/restaurar)
  function dataSummary(d) {
    const n = (a, one, many) => a ? `${a} ${a === 1 ? one : many}` : '';
    const inv = d?.invest?.holdings?.length || 0;
    return [n(d?.txs?.length || 0, 'lançamento', 'lançamentos'), n(d?.parcs?.length || 0, 'compra parcelada', 'compras parceladas'), n(d?.subs?.length || 0, 'assinatura', 'assinaturas'),
      n(d?.incomes?.length || 0, 'renda', 'rendas'), n(inv, 'investimento', 'investimentos'), n(d?.banks?.length || 0, 'conta', 'contas')].filter(Boolean);
  }
  const prefKeys = id => [`${spaceKey(id)}:pay`, `${spaceKey(id)}:lastBank`];
  function buildPayload() {
    return {
      app: 'financas-martins', version: 3, exportedAt: new Date().toISOString(), active: spaces.active,
      spaces: spaces.list.map(s => ({ id: s.id, name: s.name, color: s.color, ...(s.login ? { login: s.login } : {}), ...(s.cloud ? { cloud: s.cloud, sec: s.sec } : {}), data: s.id === spaces.active ? db : load(s.id), theme: readTheme(s.id), wall: wallCache[s.id] || null,
        prefs: Object.fromEntries(prefKeys(s.id).map(k => { try { return [k.slice(spaceKey(s.id).length), localStorage.getItem(k)]; } catch (e) { return [k, null]; } }).filter(([, v]) => v != null)) })),
      period: ui.period,
    };
  }
  // fotos entram no arquivo de backup (em texto), para nada se perder
  function withPhotos(p) {
    const ids = new Set(p.spaces.flatMap(s => (s.data?.txs || []).flatMap(t => t.photos || [])));
    const out = {}; for (const id of ids) if (phCache[id]) out[id] = phCache[id];
    if (Object.keys(out).length) p.photos = out;
    return p;
  }
  const backupName = () => `financas-backup-${todayStr()}-${nowTime().replace(':', 'h')}.json`;
  function nextAutoText() {
    const h = AUTO_H - hoursSince(bk.lastAuto);
    if (!isFinite(h) || h <= 0.5) return 'em instantes';
    return h < 1.5 ? 'em cerca de 1 hora' : `em cerca de ${Math.round(h)} horas`;
  }
  let markOnSave = false;
  function backupNow() {
    markOnSave = !!window.Android;
    const p = download(backupName(), JSON.stringify(withPhotos(backupPayload())), 'application/json');
    if (!window.Android) {
      p.then(ok => { if (ok === false) { toast('Backup cancelado'); return; } bk.last = new Date().toISOString(); saveBk(); toast('Backup salvo'); render(); });
    }
  }
  // Android: o próprio sistema grava um backup novo na pasta escolhida a cada 12 horas, mesmo com o app fechado.
  // Para isso a página deixa com o Android uma cópia atualizada dos dados sempre que algo muda.
  const AUTO_H = 12;
  const hoursSince = iso => iso ? (Date.now() - new Date(iso)) / 3600000 : Infinity;
  const sysAuto = () => !!(window.Android?.setAutoBackup && window.Android?.stashBackup);
  const autoOn = () => !!(bk.auto && bk.folder && canAutoFolder());
  function stashNow() {
    stashT = 0;
    if (!autoOn() || !sysAuto() || !totalTxs()) return;
    try { window.Android.stashBackup(JSON.stringify(withPhotos(buildPayload()))); } catch (e) { /* */ }
  }
  function syncNativeAuto() {
    try {
      const ms = window.Android?.lastAutoBackup ? +window.Android.lastAutoBackup() : 0;
      if (ms && (!bk.lastAuto || ms > new Date(bk.lastAuto).getTime() + 1000)) { bk.lastAuto = new Date(ms).toISOString(); if (!bk.last || ms > new Date(bk.last).getTime()) bk.last = bk.lastAuto; saveBk(); }
    } catch (e) { /* */ }
  }
  function runAutoBackup(force) {
    syncNativeAuto();
    if (!autoOn() || !totalTxs()) return;
    if (sysAuto()) { try { window.Android.setAutoBackup(true); } catch (e) { /* */ } stashNow(); }
    if (!force && hoursSince(bk.lastAuto) < AUTO_H) return;
    let ok = false;
    try { ok = window.Android.writeBackup(backupName(), JSON.stringify(withPhotos(backupPayload()))); } catch (e) { ok = false; }
    if (ok) { bk.lastAuto = bk.last = new Date().toISOString(); saveBk(); if (force) toast(`Backup salvo em “${bk.folder}”. Os próximos são automáticos, a cada ${AUTO_H} horas`); }
    else { bk.folder = null; saveBk(); if (sysAuto()) try { window.Android.setAutoBackup(false); } catch (e) { /* */ } toast('Não consegui gravar o backup na pasta. Escolha a pasta de novo em Mais.'); }
    render();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) stashNow(); else { syncNativeAuto(); renderBackup(); } });
  function enableAuto() {
    if (canAutoFolder()) { window.Android.pickBackupFolder(); return; } // resposta chega em appFolderPicked
    bk.auto = true; saveBk(); toast('Pronto: vou te lembrar de salvar o backup a cada 7 dias'); render();
  }
  window.appFolderPicked = name => {
    if (!name) { toast('Nenhuma pasta escolhida'); render(); return; }
    bk.auto = true; bk.folder = name; saveBk();
    runAutoBackup(true); render();
  };
  function renderNag() {
    const has = db.txs.length > 0;
    const autoOk = bk.auto && bk.folder && canAutoFolder();
    const due = daysSince(bk.last) >= 7 && daysSince(bk.snooze) >= 3;
    const show = has && !autoOk && due;
    $('#backup-nag').classList.toggle('hidden', !show);
    if (!show) return;
    $('#nag-title').textContent = bk.last ? `Seu último backup foi há ${daysSince(bk.last)} dias` : 'Você ainda não fez nenhum backup';
    $('#nag-text').textContent = 'Salve uma cópia de tudo para não perder nada se trocar ou perder o celular.';
    $('#nag-auto').classList.toggle('hidden', !!bk.auto && !canAutoFolder());
  }
  function renderBackup() {
    const autoOk = bk.auto && (bk.folder || !canAutoFolder());
    $('#bk-status').innerHTML = bk.last
      ? `<span class="bk-dot ${daysSince(bk.last) < 7 ? 'ok' : 'late'}"></span>Último backup: <b>${fmtWhen(bk.last)}</b>${autoOk && bk.folder ? `<br><small>Próximo automático: ${nextAutoText()}</small>` : ''}`
      : `<span class="bk-dot late"></span>Nenhum backup salvo ainda`;
    const allData = spaces.list.map(s => s.id === spaces.active ? db : load(s.id));
    const sum = dataSummary({ txs: allData.flatMap(d => d.txs || []), parcs: allData.flatMap(d => d.parcs || []), subs: allData.flatMap(d => d.subs || []), incomes: allData.flatMap(d => d.incomes || []), invest: { holdings: allData.flatMap(d => d.invest?.holdings || []) }, banks: allData.flatMap(d => d.banks || []) });
    $('#bk-status').innerHTML += `<div class="bk-what">O backup leva tudo${spaces.list.length > 1 ? ` dos ${spaces.list.length} painéis` : ''}: ${sum.join(', ') || 'nada ainda'}, além de categorias aprendidas, formas de pagamento, ajustes de saldo, aparência e preferências.</div>`;
    const t = $('#auto-toggle');
    t.classList.toggle('on', !!autoOk); t.setAttribute('aria-checked', String(!!autoOk));
    $('#auto-title').textContent = canAutoFolder() ? `Backup automático a cada ${AUTO_H} horas` : 'Lembrete de backup toda semana';
    $('#auto-desc').textContent = canAutoFolder()
      ? (autoOk ? `O celular grava sozinho um backup novo na pasta “${bk.folder}” a cada ${AUTO_H} horas, mesmo com o app fechado. Ficam guardados os 30 mais recentes.` : `Escolha uma pasta uma vez e o celular grava um backup novo nela a cada ${AUTO_H} horas, mesmo com o app fechado.`)
      : (autoOk ? 'Ligado: vou te lembrar a cada 7 dias de salvar o backup.' : 'Te lembro a cada 7 dias de salvar o backup.');
    $('#auto-folder').classList.toggle('hidden', !(canAutoFolder() && autoOk));
  }
  $('#backup-now').addEventListener('click', backupNow);
  $('#nag-save').addEventListener('click', backupNow);
  $('#nag-auto').addEventListener('click', enableAuto);
  $('#nag-x').addEventListener('click', () => { bk.snooze = new Date().toISOString(); saveBk(); renderNag(); });
  $('#auto-toggle').addEventListener('click', () => {
    if (bk.auto && (bk.folder || !canAutoFolder())) { bk.auto = false; saveBk(); if (sysAuto()) try { window.Android.setAutoBackup(false); } catch (e) { /* */ } toast('Backup automático desligado'); render(); }
    else enableAuto();
  });
  $('#auto-folder').addEventListener('click', () => window.Android?.pickBackupFolder());
  // Lê qualquer arquivo: o que importa é o conteúdo (WhatsApp, Drive e e-mail às vezes mudam o nome ou a extensão)
  function parseBackup(text) {
    try {
      const d = JSON.parse(String(text).replace(/^\uFEFF/, '').trim());
      if (Array.isArray(d?.spaces) && d.spaces.length) return d;
      if (Array.isArray(d?.txs) && Array.isArray(d?.banks)) return d;
    } catch (e) { /* não é backup */ }
    return null;
  }
  async function looksLikeBackupFile(f) {
    if (f.size > 40 * 1024 * 1024) return null;
    const head = await f.slice(0, 64).text().catch(() => '');
    if (!/^\uFEFF?\s*\{/.test(head)) return null;
    return parseBackup(await f.text());
  }
  window.appOpenFile = async (name, text) => {
    const d = parseBackup(text);
    if (d) return restoreBackup(d);
    toast(`“${name}” não é um backup do app. Para extratos, use Importar.`);
    go('importar');
  };
  $$('.restore-input').forEach(inp => inp.addEventListener('change', async e => {
    const f = e.target.files[0]; if (!f) return;
    e.target.value = '';
    const d = parseBackup(await f.text().catch(() => ''));
    if (!d) { toast('Esse arquivo não é um backup do app'); return; }
    restoreBackup(d);
  }));
  // junta o que veio no backup com o que já existe (nada é apagado, nada é duplicado)
  function mergeData(cur, inc, only = null) {
    const n = {};
    const add = (key, a, b) => { const ids = new Set(a.map(x => x.id)); let c = 0; for (const x of b || []) if (x && x.id && !ids.has(x.id)) { a.push(x); ids.add(x.id); c++; } n[key] = c; };
    cur.banks ||= []; cur.txs ||= []; cur.incomes ||= []; cur.parcs ||= []; cur.subs ||= []; cur.invest ||= { holdings: [] }; cur.invest.holdings ||= [];
    const want = k => !only || only.includes(k);
    // contas usadas pelo que vai entrar
    add('banks', cur.banks, inc.banks || []);
    if (want('txs')) add('txs', cur.txs, inc.txs);
    if (want('incomes')) add('incomes', cur.incomes, inc.incomes);
    if (want('parcs')) add('parcs', cur.parcs, inc.parcs);
    if (want('subs')) add('subs', cur.subs, inc.subs);
    if (want('invest')) add('invest', cur.invest.holdings, inc.invest?.holdings);
    if (!only) {
      cur.rules = { ...(inc.rules || {}), ...(cur.rules || {}) };
      for (const k of ['fixCfg', 'show', 'parcIgnore', 'subIgnore']) if (cur[k] == null && inc[k] != null) cur[k] = inc[k];
      for (const k of ['pocketAdj', 'pocketAdjL']) { cur[k] ||= {}; for (const [sid, m] of Object.entries(inc[k] || {})) cur[k][sid] = { ...m, ...(cur[k][sid] || {}) }; }
    }
    return n;
  }
  const mergeText = n => [['txs', 'lançamento', 'lançamentos'], ['subs', 'assinatura', 'assinaturas'], ['parcs', 'compra parcelada', 'compras parceladas'], ['incomes', 'renda', 'rendas'], ['invest', 'investimento', 'investimentos'], ['banks', 'conta', 'contas']]
    .filter(([k]) => n[k]).map(([k, a, b]) => `${n[k]} ${n[k] === 1 ? a : b}`).join(', ');
  function chooseRestoreMode(text) {
    return openPicker('Como restaurar?', (body, done) => {
      body.innerHTML = `<p class="restore-q">${text}</p>
        <button type="button" class="restore-opt" data-m="merge"><b>Juntar com o que já tenho</b><small>Só acrescenta o que falta (assinaturas, parcelas, lançamentos…). Nada daqui é apagado.</small></button>
        <button type="button" class="restore-opt danger" data-m="replace"><b>Substituir tudo</b><small>Apaga o que está neste aparelho e deixa exatamente como no backup.</small></button>`;
      body.onclick = e => { const b = e.target.closest('[data-m]'); if (b) done(b.dataset.m); };
    });
  }
  async function restoreBackup(d, opt = {}) {
    for (const [id, data] of Object.entries(d.photos || {})) { phCache[id] = data; idbPh.set(id, data).catch(() => {}); }
    if (opt.asNew && Array.isArray(d.spaces)) d = { ...d, spaces: d.spaces.map(s => ({ ...s, id: uid(), name: `${s.name} (backup)`.slice(0, 40), login: undefined })) };
    if (Array.isArray(d.spaces) && d.spaces.length) {
      const whenM = d.exportedAt ? ` de ${fmtWhen(d.exportedAt)}` : '';
      const whatM = d.spaces.map(s => `${d.spaces.length > 1 ? `• ${s.name}: ` : ''}${dataSummary(s.data).join(', ') || 'vazio'}`).join('<br>');
      const mode = opt.forceMerge || spaces.list.some(x => x.cloud) ? 'merge' : hasData() || parcs().length || subs().length ? await chooseRestoreMode(`Backup${whenM}:<br>${whatM}`) : 'replace';
      if (!mode) return;
      if (mode === 'merge') {
        save();
        const tot = {};
        for (const s of d.spaces) {
          let id = opt.into || (spaces.list.some(x => x.id === s.id) ? s.id : null);
          if (!id && d.spaces.length === 1 && !opt.asNew && !opt.forceMerge) id = spaces.active;
          if (!id) { spaces.list.push({ id: s.id, name: s.name, color: s.color || SPACE_COLORS[0], ...(s.login ? { login: s.login } : {}), ...(s.cloud ? { cloud: s.cloud, sec: s.sec } : {}) }); id = s.id; }
          const cur = id === spaces.active ? db : load(id);
          const n = mergeData(cur, s.data || {});
          for (const [k, v] of Object.entries(n)) tot[k] = (tot[k] || 0) + v;
          try { localStorage.setItem(spaceKey(id), JSON.stringify(cur)); } catch (err) { /* */ }
        }
        saveSpaces();
        db = load(); dataVer++; slots = null; try { cloudDirty(); } catch (e) { /* */ }
        toast(mergeText(tot) ? `Trouxe do backup: ${mergeText(tot)}` : 'Nada novo: tudo do backup já estava aqui'); go('panorama');
        return;
      }
      const when = d.exportedAt ? ` de ${fmtWhen(d.exportedAt)}` : '';
      const what = d.spaces.map(s => `${d.spaces.length > 1 ? `• ${s.name}: ` : ''}${dataSummary(s.data).join(', ') || 'vazio'}`).join('\n');
      if (!(await ask({ title: 'Restaurar este backup?', text: `Backup${when}${d.spaces.length > 1 ? ` com ${d.spaces.length} painéis` : ''}:\n${what}\n\nTudo o que está neste aparelho agora será substituído.`, ok: 'Restaurar', danger: true, icon: 'file' }))) return;
      for (const s of spaces.list) { try { localStorage.removeItem(spaceKey(s.id)); } catch (err) { /* */ } }
      spaces = { active: d.spaces.some(s => s.id === d.active) ? d.active : d.spaces[0].id, list: d.spaces.map(s => ({ id: s.id, name: s.name, color: s.color || SPACE_COLORS[0], ...(s.login ? { login: s.login } : {}), ...(s.cloud ? { cloud: s.cloud, sec: s.sec } : {}) })) };
      setUnlocked(unlockedIds().filter(x => d.spaces.some(s => s.id === x)));
      for (const s of d.spaces) {
        try { localStorage.setItem(spaceKey(s.id), JSON.stringify(migrate(s.data || emptyDb()))); } catch (err) { /* */ }
        if (s.theme) writeTheme(s.id, s.theme); else { try { localStorage.removeItem(themeKey(s.id)); } catch (err) { /* */ } }
        if (s.wall) { wallCache[s.id] = s.wall; idbWall.set(s.id, s.wall).catch(() => {}); }
        for (const [k, v] of Object.entries(s.prefs || {})) { try { localStorage.setItem(spaceKey(s.id) + k, v); } catch (err) { /* */ } }
      }
      saveSpaces();
      if (d.period && PERIODS[d.period]) { ui.period = d.period; try { localStorage.setItem(STORE_KEY + ':period', d.period); } catch (err) { /* */ } }
    } else if (Array.isArray(d.txs) && Array.isArray(d.banks)) {
      if (!(await ask({ title: 'Restaurar este backup?', text: `Backup antigo com ${d.txs.length} lançamentos. Os dados do painel “${currentSpace().name}” serão substituídos.`, ok: 'Restaurar', danger: true, icon: 'file' }))) return;
      try { localStorage.setItem(spaceKey(spaces.active), JSON.stringify(migrate(d))); } catch (err) { /* */ }
    } else { toast('Arquivo de backup inválido'); return; }
    db = load(); dataVer++; ui.bank = ''; ui.monthPick = null; slots = null;
    bk.last = bk.last || new Date().toISOString(); saveBk();
    applyTheme();
    toast('Backup restaurado'); go('panorama');
    { const m = bootMode(); if (m) showAuth(m); }
  }

  /* =================== dados de exemplo =================== */
  function loadDemo() {
    let seed = 11;
    const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const pick = a => a[Math.floor(rnd() * a.length)];
    const san = ensureAccount({ name: 'Santander', inst: 'santander', type: 'conta' });
    const nuc = ensureAccount({ name: 'Nubank', inst: 'nubank', type: 'credito' });
    const inter = ensureAccount({ name: 'Inter', inst: 'inter', type: 'conta' });
    const vr = ensureAccount({ name: 'VR', inst: 'vr', type: 'vr' });
    const cart = ensureAccount({ name: 'Carteira', inst: 'carteira', type: 'dinheiro' });
    san.initial = 4200; inter.initial = 1800; vr.initial = 120; cart.initial = 150;
    const add = (date, amount, desc, acc, time) => db.txs.push({ id: uid(), date, time: time || null, amount: Math.round(amount * 100) / 100, desc, cat: guessCat(desc, amount, acc.type), bank: acc.id, source: time ? 'manual' : 'import', createdAt: new Date().toISOString() });
    const end = new Date(); const start = new Date(end.getFullYear(), end.getMonth() - 6, 1);
    let cardMonth = 0;
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const s = ds(d), day = d.getDate(), wd = d.getDay();
      if (day === 5) add(s, 7400, 'SALARIO EMPRESA XYZ LTDA', san);
      if (day === 1) add(s, 880, 'RECARGA BENEFICIO VR', vr);
      if (day === 20 && rnd() < 0.6) add(s, 450 + rnd() * 900, 'PIX RECEBIDO - FREELA DESIGN', inter);
      if (day === 6) add(s, -1850, 'PAGAMENTO ALUGUEL - IMOBILIARIA CENTRO', san);
      if (day === 6) add(s, -1500, 'APLICACAO CDB LIQUIDEZ', inter);
      if (day === 10) add(s, -(160 + rnd() * 60), 'ENEL DISTRIBUICAO ENERGIA', san);
      if (day === 12) add(s, -99.9, 'VIVO FIBRA INTERNET', san);
      if (day === 1 && d.getMonth() % 2 === 0) add(s, -24.5, 'TARIFA PACOTE SERVICOS', san);
      if (day === 3 && cardMonth > 0) { add(s, -cardMonth, 'PAGAMENTO DE FATURA NUBANK', san); add(s, cardMonth, 'Pagamento recebido', nuc); cardMonth = 0; }
      const card = (amt, desc) => { add(s, amt, desc, nuc); cardMonth -= amt; };
      if (day === 8) card(-55.9, 'NETFLIX.COM');
      if (day === 9) card(-21.9, 'SPOTIFY');
      if (day === 15) card(-119.9, 'SMART FIT MENSALIDADE');
      if (day === 18) card(-12.9, 'APPLE.COM/BILL ICLOUD');
      if (wd === 6 || (wd === 3 && rnd() < 0.3)) card(-(110 + rnd() * 170), pick(['SUPERMERCADO EXTRA', 'CARREFOUR HIPER', 'ASSAI ATACADISTA', 'PAO DE ACUCAR']));
      if (wd > 0 && wd < 6 && rnd() < 0.75) add(s, -(26 + rnd() * 18), pick(['RESTAURANTE SABOR CASEIRO', 'SELF SERVICE BOM PRATO', 'LANCHONETE CENTRAL', 'PADARIA REAL']), vr);
      if (rnd() < (wd === 5 || wd === 6 ? 0.5 : 0.2)) card(-(35 + rnd() * 70), pick(['IFOOD *RESTAURANTE SABOR', 'IFOOD *PIZZARIA BELLA', 'IFOOD *SUSHI HOUSE', 'IFOOD *BURGER KING']));
      if (rnd() < 0.35) card(-(14 + rnd() * 32), pick(['UBER *TRIP', 'UBER *TRIP', '99APP *CORRIDA']));
      if (rnd() < 0.05) card(-(160 + rnd() * 70), 'POSTO IPIRANGA COMBUSTIVEL');
      if (rnd() < 0.2 && wd > 0 && wd < 6) add(s, -(6 + rnd() * 12), pick(['Café', 'Pão de queijo', 'Estacionamento']), cart, `${pad(8 + Math.floor(rnd() * 10))}:${pad(Math.floor(rnd() * 60))}`);
      if (rnd() < 0.06) card(-(60 + rnd() * 280), pick(['AMAZON MARKETPLACE', 'MERCADO LIVRE', 'SHOPEE', 'RENNER LOJA']));
      if (rnd() < 0.05) card(-(30 + rnd() * 120), pick(['DROGASIL', 'DROGA RAIA']));
      if (rnd() < 0.04) card(-(40 + rnd() * 120), pick(['CINEMARK', 'SYMPLA INGRESSO', 'BAR DO ZE']));
      if (rnd() < 0.05) add(s, -(50 + rnd() * 250), 'PIX ENVIADO - MARIA SOUZA', san);
    }
    save();
  }
  $('#load-demo').addEventListener('click', () => { loadDemo(); toast('Dados de exemplo carregados'); renderDashboard(); });

  /* =================== botão voltar (Android) =================== */
  window.appBack = () => {
    if (dlgDone) { dlgDone(null); return true; }
    if (pickDone) { pickDone(null); return true; }
    if (authOn()) { if (!$('#auth-new').classList.contains('hidden') || (CLOUD && !$('#auth-login').classList.contains('hidden'))) { authMode(CLOUD ? 'start' : 'local'); return true; } if (!$('#auth-cancel').classList.contains('hidden')) { hideAuth(); return true; } return false; }
    if (!$('#bulk-sheet').classList.contains('hidden')) { closeBulk(); return true; }
    if (!$('#spaces-sheet').classList.contains('hidden')) { closeSpaces(); return true; }
    if (sel.on) { endSelect(); return true; }
    if (!$('#tx-sheet').classList.contains('hidden')) { closeSheet(); return true; }
    if (!$('#drill-sheet').classList.contains('hidden')) { closeDrill(); return true; }
    if (!$('#period-sheet').classList.contains('hidden')) { closePeriod(); return true; }
    if (ui.view === 'importar' && !$('#import-step2').classList.contains('hidden')) { $('#review-back').click(); return true; }
    if (ui.view === 'panorama' && (ui.monthPick || ui.bank)) { ui.monthPick = null; ui.bank = ''; renderDashboard(); return true; }
    if (pickDone) { pickDone(null); return true; }
    if (!$('#multi-sheet').classList.contains('hidden')) { closeMulti(); return true; }
    if (!$('#parc-sheet').classList.contains('hidden')) { closeParc(); return true; }
    if (!$('#sub-sheet').classList.contains('hidden')) { closeSub(); return true; }
    if (!$('#info-sheet').classList.contains('hidden')) { closeInfo(); return true; }
    if (!$('#focus-sheet').classList.contains('hidden')) { closeFocus(); return true; }
    if (!$('#inc-sheet').classList.contains('hidden')) { closeInc(); return true; }
    if (!$('#inv-sheet').classList.contains('hidden')) { closeInv(); return true; }
    if (!$('#pocket-sheet').classList.contains('hidden')) { closePocket(); return true; }
    if (ui.view !== 'panorama') { go('panorama'); return true; }
    return false;
  };
  window.appSaved = ok => {
    if (ok && markOnSave) { bk.last = new Date().toISOString(); saveBk(); render(); }
    markOnSave = false;
    toast(ok ? 'Arquivo salvo' : 'Arquivo não foi salvo');
  };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') window.appBack(); });

  /* =================== aparência (tema e imagem de fundo) =================== */
  const themeKey = id => `${spaceKey(id)}:theme`;
  const readTheme = (id = spaces.active) => { try { return JSON.parse(localStorage.getItem(themeKey(id))) || { mode: 'default' }; } catch (e) { return { mode: 'default' }; } };
  const writeTheme = (id, t) => { try { localStorage.setItem(themeKey(id), JSON.stringify(t)); } catch (e) { toast('Não consegui salvar a aparência'); } };
  // imagens ficam no IndexedDB (cabem fotos grandes); a cópia em memória serve para o backup
  const idbWall = (() => {
    let dbp = null;
    const open = () => (dbp ||= new Promise((res, rej) => {
      const r = indexedDB.open('financas-media', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('wall');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    }));
    const run = (mode, fn) => open().then(d => new Promise((res, rej) => {
      const t = d.transaction('wall', mode); const rq = fn(t.objectStore('wall'));
      t.oncomplete = () => res(rq.result); t.onerror = () => rej(t.error);
    }));
    return { get: k => run('readonly', s => s.get(k)), set: (k, v) => run('readwrite', s => s.put(v, k)), del: k => run('readwrite', s => s.delete(k)) };
  })();
  const wallCache = {};
  const PRESETS = {
    oceano: { name: 'Oceano', a1: '#7dd3fc', a2: '#38bdf8', h: ['#0e7490', '#155e75', '#1e3a8a'], base: '#06111c' },
    sol: { name: 'Pôr do sol', a1: '#fdba74', a2: '#fb7185', h: ['#c2410c', '#9f1239', '#3b0764'], base: '#140a0c' },
    lavanda: { name: 'Lavanda', a1: '#d8b4fe', a2: '#f0abfc', h: ['#7c3aed', '#5b21b6', '#1e1b4b'], base: '#0e0b1a' },
  };
  const hex2rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const rgbStr = h => hex2rgb(h).join(', ');
  function hsl2hex(h, s, l) {
    h = ((h % 360) + 360) % 360; const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
    const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return '#' + [r, g, b].map(v => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('');
  }
  function rgb2hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    if (mx === mn) return [0, 0, l];
    const d = mx - mn, s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn);
    const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
  }
  // tira a paleta da imagem: as cores mais vivas viram destaque e degradês; a média vira o tom do fundo
  function paletteFrom(img) {
    const c = document.createElement('canvas'); c.width = c.height = 48;
    const x = c.getContext('2d'); x.drawImage(img, 0, 0, 48, 48);
    const px = x.getImageData(0, 0, 48, 48).data;
    const bins = new Array(24).fill(0).map(() => ({ w: 0, s: 0, n: 0 }));
    let ar = 0, ag = 0, ab = 0, n = 0;
    for (let i = 0; i < px.length; i += 4) {
      const [h, s, l] = rgb2hsl(px[i], px[i + 1], px[i + 2]);
      ar += px[i]; ag += px[i + 1]; ab += px[i + 2]; n++;
      if (s < 0.18 || l < 0.12 || l > 0.92) continue;
      const w = s * (1 - Math.abs(l - 0.5) * 1.4);
      const bin = bins[Math.floor(h / 15) % 24]; bin.w += w; bin.s += s; bin.n++; bin.h = (bin.h || 0) + h;
    }
    const ranked = bins.map((b, i) => ({ ...b, hue: b.n ? b.h / b.n : i * 15 + 7.5, sat: b.n ? b.s / b.n : 0 })).filter(b => b.w > 0).sort((a, b) => b.w - a.w);
    const [bh, bs, bl] = rgb2hsl(ar / n, ag / n, ab / n);
    const p1 = ranked[0] || { hue: bh, sat: Math.max(bs, .4) };
    const p2 = ranked.find(b => Math.min(Math.abs(b.hue - p1.hue), 360 - Math.abs(b.hue - p1.hue)) > 35) || { hue: p1.hue + 40, sat: p1.sat };
    const sat = v => Math.min(0.92, Math.max(0.55, v + 0.15));
    return {
      a1: hsl2hex(p1.hue, sat(p1.sat), 0.74),
      a2: hsl2hex(p2.hue, sat(p2.sat), 0.64),
      h: [hsl2hex(p1.hue, 0.55, 0.34), hsl2hex((p1.hue + p2.hue) / 2, 0.5, 0.26), hsl2hex(p2.hue, 0.5, 0.18)],
      base: hsl2hex(bh, Math.min(bs, 0.35), Math.min(0.08, bl * 0.25 + 0.03)),
    };
  }
  const css2 = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const themeAccent = () => css2('--lime') || '#d4fc79';
  const themeAccent2 = () => css2('--accent2') || '#5ee49a';
  const THEME_VARS = ['--lime', '--accent', '--accent2', '--accent-rgb', '--grad-cta', '--grad-hero', '--grad-card', '--grad-card2', '--base-rgb', '--dim', '--blur', '--bg', '--cta-ink'];
  function applyTheme() {
    const t = readTheme(), root = document.documentElement;
    THEME_VARS.forEach(v => root.style.removeProperty(v));
    root.classList.remove('has-wall');
    $('#wall').style.backgroundImage = '';
    const pal = t.mode === 'preset' ? PRESETS[t.preset] : t.mode === 'image' ? t.palette : null;
    if (pal) {
      const set = (k, v) => root.style.setProperty(k, v);
      set('--lime', pal.a1); set('--accent', pal.a1); set('--accent2', pal.a2); set('--accent-rgb', rgbStr(pal.a1));
      set('--grad-cta', `linear-gradient(135deg, ${pal.a1} 0%, ${pal.a2} 100%)`);
      set('--cta-ink', hsl2hex(rgb2hsl(...hex2rgb(pal.a1))[0], 0.6, 0.1));
      set('--grad-hero', `radial-gradient(120% 90% at 100% 0%, ${alpha(pal.a1, .38)} 0%, transparent 45%), radial-gradient(90% 80% at 0% 100%, ${alpha(pal.h[2], .7)} 0%, transparent 60%), linear-gradient(150deg, ${pal.h[0]} 0%, ${pal.h[1]} 50%, ${pal.h[2]} 100%)`);
      set('--grad-card', `linear-gradient(135deg, ${pal.h[2]}, ${pal.h[1]} 55%, ${pal.h[0]})`);
      set('--grad-card2', `linear-gradient(135deg, ${pal.h[1]}, ${pal.h[0]} 60%, ${alpha(pal.a2, .85)})`);
      set('--base-rgb', rgbStr(pal.base)); set('--bg', pal.base);
    }
    if (t.mode === 'image' && wallCache[spaces.active]) {
      root.classList.add('has-wall');
      $('#wall').style.backgroundImage = `url("${wallCache[spaces.active]}")`;
      root.style.setProperty('--dim', String((t.dim ?? 55) / 100));
      root.style.setProperty('--blur', `${t.blur ?? 0}px`);
    }
    const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = pal ? pal.base : '#0a0b0f';
    if (window.Chart) Object.values(charts).forEach(c => { try { c.update('none'); } catch (e) { /* */ } });
  }
  async function loadWalls() {
    await Promise.all(spaces.list.map(async s => {
      if (readTheme(s.id).mode !== 'image' || wallCache[s.id]) return;
      try { const v = await idbWall.get(s.id); if (v) wallCache[s.id] = v; } catch (e) { /* */ }
    }));
    applyTheme();
    if (ui.view === 'panorama') renderDashboard();
  }
  // reduz a foto (até 1440 px) para caber bem no celular e no backup
  function readImage(file) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file); const img = new Image();
      img.onload = () => {
        const max = 1440, k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        res({ data: c.toDataURL('image/jpeg', 0.82), palette: paletteFrom(c) });
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('img')); };
      img.src = url;
    });
  }
  function renderLook() {
    const t = readTheme(), has = !!wallCache[spaces.active];
    $('#look-sub').textContent = `Painel “${currentSpace().name}”: escolha um tema ou uma imagem sua, e as cores do app se ajustam a ela`;
    const tile = (id, name, prev, on) => `<button class="theme-tile ${on ? 'on' : ''}" data-theme="${id}"><span class="theme-prev" style="${prev}">${id === 'image' && !has ? svg('file') : '<span class="tp-hero" style="background:var(--tp-hero)"></span><span class="tp-row"><i></i><i></i></span>'}</span>${name}</button>`;
    const heroOf = p => `linear-gradient(150deg, ${p.h[0]}, ${p.h[1]} 55%, ${p.h[2]})`;
    $('#themes').innerHTML =
      tile('default', 'Padrão', `background:#0a0b0f;--tp-hero:linear-gradient(150deg,#0d8f68,#0b6e73 50%,#17306f)`, t.mode === 'default')
      + Object.entries(PRESETS).map(([k, p]) => tile(k, p.name, `background:${p.base};--tp-hero:${heroOf(p)}`, t.mode === 'preset' && t.preset === k)).join('')
      + (has
        ? tile('image', 'Sua imagem', `background-image:linear-gradient(rgba(0,0,0,.25),rgba(0,0,0,.45)),url('${wallCache[spaces.active]}');--tp-hero:${t.palette ? `linear-gradient(150deg, ${alpha(t.palette.h[0], .9)}, ${alpha(t.palette.h[2], .9)})` : 'rgba(255,255,255,.2)'}`, t.mode === 'image')
        : `<button class="theme-tile" data-theme="image"><span class="theme-prev add">${svg('file')}</span>Sua imagem</button>`);
    $$('#themes .theme-tile').forEach(b => b.addEventListener('click', () => pickTheme(b.dataset.theme)));
    const img = t.mode === 'image' && has;
    $('#wall-ctrl').classList.toggle('hidden', !img);
    if (img) {
      $('#wall-dim').value = t.dim ?? 55; $('#dim-val').textContent = `${t.dim ?? 55}%`;
      $('#wall-blur').value = t.blur ?? 0; $('#blur-val').textContent = `${t.blur ?? 0}px`;
      const p = t.palette;
      $('#palette-row').innerHTML = p ? `Cores tiradas da imagem: ${[p.a1, p.a2, ...p.h].map(c => `<i style="background:${c}"></i>`).join('')}` : '';
    }
  }
  function pickTheme(id) {
    const t = readTheme();
    if (id === 'default') writeTheme(spaces.active, { ...t, mode: 'default' });
    else if (PRESETS[id]) writeTheme(spaces.active, { ...t, mode: 'preset', preset: id });
    else if (id === 'image') {
      if (wallCache[spaces.active] && t.palette) writeTheme(spaces.active, { ...t, mode: 'image' });
      else { $('#wall-input').click(); return; }
    }
    applyTheme(); renderLook();
  }
  $('#wall-input').addEventListener('change', async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    if (f.type && !f.type.startsWith('image/')) { toast('Escolha uma imagem (foto)'); return; }
    toast('Ajustando as cores à imagem…');
    try {
      const { data, palette } = await readImage(f);
      wallCache[spaces.active] = data;
      await idbWall.set(spaces.active, data);
      const t = readTheme();
      writeTheme(spaces.active, { ...t, mode: 'image', palette, dim: t.dim ?? 55, blur: t.blur ?? 0 });
      applyTheme(); renderLook(); toast('Pronto! Ajuste o escurecer e o desfoque se quiser');
    } catch (err) { toast('Não consegui abrir essa imagem'); }
  });
  $('#wall-change').addEventListener('click', () => $('#wall-input').click());
  $('#wall-remove').addEventListener('click', async () => {
    if (!(await ask({ title: 'Remover a imagem de fundo?', text: 'O painel volta para o visual padrão. Você pode escolher outra imagem quando quiser.', ok: 'Remover', danger: true }))) return;
    delete wallCache[spaces.active]; idbWall.del(spaces.active).catch(() => {});
    const t = readTheme(); writeTheme(spaces.active, { mode: 'default', dim: t.dim, blur: t.blur });
    applyTheme(); renderLook();
  });
  const liveCtl = (inp, key, lbl, unit) => inp.addEventListener('input', () => {
    const t = readTheme(); t[key] = +inp.value; writeTheme(spaces.active, t);
    $(lbl).textContent = inp.value + unit;
    if (key === 'dim') document.documentElement.style.setProperty('--dim', String(+inp.value / 100));
    else document.documentElement.style.setProperty('--blur', `${inp.value}px`);
  });
  liveCtl($('#wall-dim'), 'dim', '#dim-val', '%');
  liveCtl($('#wall-blur'), 'blur', '#blur-val', 'px');

  /* =================== compras parceladas =================== */
  const mLong = k => `${cap(MES_LONGO[+k.slice(5, 7) - 1])} de ${k.slice(0, 4)}`;
  const mShort = k => `${MES[+k.slice(5, 7) - 1]}/${k.slice(2, 4)}`;
  const PARC_RE = /(?:\bparc(?:ela)?\.?\s*)?\b(\d{1,2})\s*(?:\/|\bde\b)\s*(\d{1,2})\b/i;
  // procura nos extratos compras com "03/10", "Parc 3/10", "parcela 3 de 10"…
  function parcParse(t) {
    const m = String(t.desc).match(PARC_RE); if (!m) return null;
    const k = +m[1], n = +m[2];
    if (!(n >= 2 && n <= 48 && k >= 1 && k <= n)) return null;
    const name = String(t.desc).replace(m[0], '').replace(/\s{2,}/g, ' ').replace(/[-–·|]+\s*$/, '').trim() || t.desc;
    return { k, n, name, key: `${norm(name)}|${t.bank}|${n}|${Math.abs(t.amount).toFixed(2)}` };
  }
  const parcKeyOf = t => parcParse(t)?.key || null;
  function foundParcels() {
    const groups = {};
    for (const t of db.txs) {
      if (t.off || t.amount >= 0) continue;
      const pp = parcParse(t); if (!pp) continue;
      const { k, n, name, key } = pp;
      const g = groups[key];
      if (!g || k > g.k) groups[key] = { key, name, k, n, v: Math.abs(t.amount), date: t.date, bank: t.bank, cat: t.cat };
    }
    const tracked = new Set(parcs().map(p => p.src).filter(Boolean));
    const ignored = new Set(db.parcIgnore || []);
    return Object.values(groups).filter(g => !tracked.has(g.key) && !ignored.has(g.key))
      .map(g => ({ ...g, first: addMonths(g.date.slice(0, 7), -(g.k - 1)) }))
      .sort((a, b) => (b.n - b.k) - (a.n - a.k));
  }
  var parcTab = 'parc'; // var: pode ser lida pelo título antes desta linha rodar
  $('#parc-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; parcTab = b.dataset.tab; render(); renderTop(); window.scrollTo({ top: 0 }); });
  // saldo disponível agora: os saldos do dia (renda) ou, sem renda cadastrada, o saldo das contas (sem cartão de crédito)
  function availableNow() {
    const ps = pockets().filter(p => !p.ended);
    if (ps.length) return { v: r2(ps.reduce((a, p) => a + (p.left ? p.today.total : p.today.bal), 0)), from: 'saldos do dia' };
    const a = active();
    return { v: r2(db.banks.filter(b => b.type !== 'credito').reduce((s, b) => s + (+b.initial || 0) + a.filter(t => t.bank === b.id).reduce((x, t) => x + t.amount, 0), 0)), from: 'contas' };
  }
  // opção única: parcelas + assinaturas do mês ÷ dias do mês, descontadas todo dia de um saldo (ex.: Salário)
  function fixDailyHtml() {
    if (!parcs().length && !subs().length) return '';
    const today = todayStr(), k = today.slice(0, 7), dim = dimOf(today), cfg = fixCfg(), srcs = pocketSources();
    const pM = parcMonthTotal(k), sM = subMonthTotal(k), tot = r2(pM + sM), per = r2(tot / dim);
    const target = srcs.find(x => x.id === cfg.pocket) || srcs.find(x => x.type === 'salario') || srcs[0];
    const base = target ? perDayNow(target) : 0;
    return `<div class="parc-daily">
      <div class="toggle-row" style="margin-top:0"><div class="grow"><b>Descontar parcelas + assinaturas por dia</b><small>${cfg.daily
        ? `Tudo que é cobrado no mês junto, dividido pelos dias: o resto é o que você tem para gastar.`
        : 'Junta as parcelas e as assinaturas do mês, divide por 30 ou 31 e desconta todo dia do seu saldo, em vez de pesar no dia de cada cobrança.'}</small></div>
        <button type="button" class="switch ${cfg.daily ? 'on' : ''}" data-fix="toggle" role="switch" aria-label="Descontar parcelas e assinaturas por dia"><i></i></button></div>
      <div class="fix-math">
        <div><span>Parcelas em ${MES_LONGO[+k.slice(5) - 1]}</span><b>${fmt(pM)}</b></div>
        <div><span>+ Assinaturas</span><b>${fmt(sM)}</b></div>
        <div class="tot"><span>= Custo fixo do mês ÷ ${dim} dias</span><b>${fmt(per)}/dia</b></div>
        ${cfg.daily && target ? `<div class="res"><span>${esc(target.name)}: ${fmt(base)}/dia − ${fmt(per)} de fixos</span><b>${fmt(r2(base - per))}/dia livres</b></div>` : ''}
      </div>
      ${cfg.daily && srcs.length > 1 ? `<span class="fs-lbl">Desconta do saldo</span><div class="pick-row one">${srcs.map(x => `<button type="button" class="pick ${target?.id === x.id ? 'on' : ''}" data-fix-src="${x.id}">${incTile(x.type)}${esc(x.name)}</button>`).join('')}</div>` : ''}
    </div>`;
  }
  function bindFixDaily(root) {
    $(root).onclick = e => {
      if (e.target.closest('[data-fix="toggle"]')) {
        db.fixCfg = { ...fixCfg(), daily: !fixCfg().daily }; save(); render();
        toast(db.fixCfg.daily ? 'Parcelas + assinaturas descontadas por dia' : 'Parcelas e assinaturas voltam a contar no dia de cada cobrança'); return;
      }
      const b = e.target.closest('[data-fix-src]'); if (b) { db.fixCfg = { ...fixCfg(), pocket: b.dataset.fixSrc }; save(); render(); }
    };
  }
  function renderParcels() {
    $$('#parc-tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === parcTab));
    $('#parc-pane').classList.toggle('hidden', parcTab !== 'parc');
    $('#subs-pane').classList.toggle('hidden', parcTab !== 'subs');
    if (parcTab === 'subs') { renderSubs(); return; }
    const today = todayStr(), month = today.slice(0, 7);
    const all = parcs().map(p => ({ p, s: parcStatus(p) }));
    const live = all.filter(x => !x.s.done).sort((a, b) => a.s.last.localeCompare(b.s.last));
    const done = all.filter(x => x.s.done);
    // quanto as parcelas pesam em cada um dos próximos 12 meses
    const months = Array.from({ length: 12 }, (_, i) => addMonths(month, i));
    const per = months.map(k => r2(all.reduce((a, { p }) => { let v = 0; for (let i = 0; i < p.n; i++) if (parcDate(p, i).slice(0, 7) === k) v += parcValue(p, i); return a + v; }, 0)));
    const leftAll = r2(live.reduce((a, x) => a + x.s.left, 0));
    const lastEnd = live.length ? live[live.length - 1].s.last : null;
    const av = availableNow();
    const mLeft = lastEnd ? (+lastEnd.slice(0, 4) - +month.slice(0, 4)) * 12 + (+lastEnd.slice(5, 7) - +month.slice(5, 7)) + 1 : 0;
    const freeFrom = lastEnd ? addMonths(lastEnd.slice(0, 7), 1) : null;
    const dim = dimOf(today), perDay = r2(per[0] / dim);
    $('#parc-hero').innerHTML = all.length ? `<div class="parc-hero">
        <small>Falta pagar</small><b class="ph-big">${fmt(leftAll)}</b>
        <div class="ph-row two"><div><small>Saldo disponível</small><b class="${av.v < 0 ? 'neg' : ''}">${av.v < 0 ? '−' : ''}${fmt(Math.abs(av.v))}</b><em>${av.from}</em></div><div><small>Zera as parcelas em</small><b>${lastEnd ? `${mLeft} ${mLeft === 1 ? 'mês' : 'meses'}` : '—'}</b><em>${lastEnd ? `última em ${mShort(lastEnd.slice(0, 7))}` : 'nada a pagar'}</em></div></div>
        <div class="ph-row"><div><small>Este mês</small><b>${fmt(per[0])}</b></div><div><small>Por dia</small><b>${fmt(perDay)}</b></div><div><small>Mês que vem</small><b>${fmt(per[1])}</b></div></div>
        ${freeFrom ? `<p class="ph-note">A partir de ${mLong(freeFrom).toLowerCase()} as parcelas chegam a zero: sobram ${fmt(per[0])} por mês (superávit).${av.v >= leftAll ? ' Seu saldo de hoje já cobre tudo o que falta.' : ` Hoje seu saldo cobre ${Math.max(0, Math.round(av.v / leftAll * 100))}% do que falta.`}</p>` : ''}
        <div class="ph-chart"><canvas id="chart-parc"></canvas></div>
      </div>` : `<div class="empty-card"><b>Nenhuma compra parcelada ainda</b><small>Cadastre o que você parcelou (no cartão, no carnê…) e acompanhe quanto falta, quanto pesa em cada mês e quando acaba.</small></div>`;
    if (all.length) setChart('parc', $('#chart-parc'), {
      type: 'bar',
      data: { labels: months.map(mShort), datasets: [{ data: per, backgroundColor: months.map((_, i) => i === 0 ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.45)'), borderRadius: 6, borderSkipped: false, maxBarThickness: 18 }] },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { ...tooltip, callbacks: { title: it => mLong(months[it[0].dataIndex]), label: c => `${fmt(c.parsed.y)} em parcelas` } } }, scales: { x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,.75)', font: { size: 10.5, weight: '700' }, maxRotation: 0, autoSkip: true, maxTicksLimit: 6 }, border: { display: false } }, y: { display: false, beginAtZero: true } } },
    });
    $('#parc-daily').innerHTML = fixDailyHtml(); bindFixDaily('#parc-daily');
    const card = ({ p, s }) => {
      const b = bankById(p.bank), pc = Math.round(s.paid / p.n * 100);
      return `<button class="parc-item ${s.done ? 'done' : ''}" data-parc="${p.id}">
        <div class="pi-top">${tile(p.cat || 'compras')}<div class="grow"><b>${esc(p.name)}</b><small>${b ? esc(acctLabel(b)) : 'sem cartão'}${p.post ? '' : ' · só acompanhando'}</small></div>
          <div class="pi-val"><b>${fmt(s.each)}</b><small>por mês</small></div></div>
        <div class="pi-bar"><i style="width:${pc}%"></i></div>
        <div class="pi-foot"><span><b>${s.paid}</b> de ${p.n} pagas</span><span>${s.done ? `quitada em ${mShort(s.last.slice(0, 7))}` : `falta ${fmt(s.left)} · termina ${mShort(s.last.slice(0, 7))}`}</span></div>
      </button>`;
    };
    $('#parc-count').textContent = live.length ? `${live.length} compra${live.length > 1 ? 's' : ''}` : '';
    $('#parc-list').innerHTML = live.map(card).join('') || (all.length ? '<p class="muted-note">Tudo quitado por aqui.</p>' : '');
    $('#parc-done').classList.toggle('hidden', !done.length);
    $('#parc-done-n').textContent = done.length ? String(done.length) : '';
    $('#parc-done-list').innerHTML = done.map(card).join('');
    // encontradas nos extratos
    const found = foundParcels().filter(g => addMonths(g.first, g.n - 1) >= month);
    $('#parc-found').innerHTML = found.length ? `<div class="parc-found"><div class="pf-head">${svg('file')}<div class="grow"><b>Encontrei ${found.length} compra${found.length > 1 ? 's' : ''} parcelada${found.length > 1 ? 's' : ''} nos seus extratos</b><small>Acompanhe para ver quanto falta. Elas já estão no extrato, então não são lançadas de novo.</small></div></div>${found.length > 1 ? `<button type="button" class="cta small pf-all" data-pf="all">Acompanhar todas (${found.length})</button>` : ''}
      ${found.slice(0, 8).map(g => `<div class="pf-row" data-key="${esc(g.key)}"><div class="grow"><b>${esc(g.name)}</b><small>${g.k}/${g.n} · ${fmt(g.v)} por mês · ${esc(acctLabel(bankById(g.bank)) || '')}</small></div><button type="button" class="ghost small" data-pf="ign" aria-label="Ignorar">Ignorar</button><button type="button" class="cta small" data-pf="add">Acompanhar</button></div>`).join('')}</div>` : '';
    $('#parc-found').onclick = e => {
      const b = e.target.closest('[data-pf]'); if (!b) return;
      if (b.dataset.pf === 'all') { for (const g of found) db.parcs = parcs().concat({ id: uid(), name: g.name, total: r2(g.v * g.n), n: g.n, first: g.first, day: +g.date.slice(8), bank: g.bank, cat: g.cat === 'outros' ? 'compras' : g.cat, post: false, src: g.key, createdAt: new Date().toISOString() }); save(); render(); toast(`${found.length} acompanhada${found.length > 1 ? 's' : ''}`); return; }
      const g = found.find(x => x.key === b.closest('[data-key]').dataset.key); if (!g) return;
      if (b.dataset.pf === 'ign') { db.parcIgnore = (db.parcIgnore || []).concat(g.key); save(); renderParcels(); return; }
      db.parcs = parcs().concat({ id: uid(), name: g.name, total: r2(g.v * g.n), n: g.n, first: g.first, day: +g.date.slice(8), bank: g.bank, cat: g.cat === 'outros' ? 'compras' : g.cat, post: false, src: g.key, createdAt: new Date().toISOString() });
      save(); render(); toast(`Acompanhando “${g.name}”: ${g.n - g.k} parcela${g.n - g.k === 1 ? '' : 's'} pela frente`);
    };
    $$('#view-parcelas [data-parc]').forEach(el => el.addEventListener('click', () => openParc(parcs().find(p => p.id === el.dataset.parc))));
  }
  // ----- janela de cadastro / edição -----
  const pform = { editing: null, vmode: 'each', post: true };
  function openParc(p) {
    pform.editing = p || null;
    pform.vmode = 'each';
    pform.post = p ? !!p.post : true;
    $('#parc-title').textContent = p ? 'Editar compra parcelada' : 'Nova compra parcelada';
    $('#parc-name').value = p?.name || '';
    $('#parc-n').value = p?.n || 10;
    $('#parc-value').value = p ? parcValue(p, 0).toFixed(2).replace('.', ',') : '';
    $('#parc-first').value = p?.first || todayStr().slice(0, 7);
    pform.day = p?.day || +todayStr().slice(8);
    const cards = db.banks.filter(b => b.type === 'credito');
    $('#parc-bank').innerHTML = `<option value="">Nenhum (carnê, boleto…)</option>` + db.banks.map(b => `<option value="${b.id}">${esc(acctLabel(b))}</option>`).join('');
    $('#parc-bank').value = p ? (p.bank || '') : (cards[0]?.id || '');
    $('#parc-cat').innerHTML = CATS.filter(c => !c.income && !c.neutral).map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
    $('#parc-cat').value = p?.cat || 'compras';
    $('#parc-delete').classList.toggle('hidden', !p);
    syncFieldBtns(); syncParc();
    $('#parc-sheet').classList.remove('hidden'); $('#parc-backdrop').classList.remove('hidden');
  }
  const closeParc = () => { $('#parc-sheet').classList.add('hidden'); $('#parc-backdrop').classList.add('hidden'); };
  function parcForm() {
    const n = Math.min(48, Math.max(1, parseInt($('#parc-n').value, 10) || 1));
    const v = Math.abs(Parsers.parseAmount($('#parc-value').value));
    const total = isFinite(v) && v > 0 ? r2(pform.vmode === 'each' ? v * n : v) : 0;
    return { n, total, first: $('#parc-first').value || todayStr().slice(0, 7) };
  }
  function syncParc() {
    $$('#parc-vmode button').forEach(b => b.classList.toggle('active', b.dataset.m === pform.vmode));
    $('#parc-post').classList.toggle('on', pform.post);
    const card = bankById($('#parc-bank').value)?.type === 'credito';
    $('#parc-post-desc').textContent = pform.post
      ? `Cada parcela entra como gasto no mês dela${card ? ', no cartão' : ''}. Desligue se você importa ${card ? 'a fatura desse cartão' : 'o extrato dessa conta'} (para não contar duas vezes).`
      : 'Desligado: só acompanha quanto falta, sem lançar gastos (use quando as parcelas já vêm pelo extrato).';
    const f = parcForm();
    if (!f.total) { $('#parc-preview').textContent = 'Digite o valor para ver o resumo.'; return; }
    const tmp = { ...f, day: pform.day }, s = parcStatus(tmp);
    $('#parc-preview').textContent = `${f.n}× de ${fmt(parcValue(tmp, 0))} · total ${fmt(f.total)} · de ${mShort(f.first)} até ${mShort(addMonths(f.first, f.n - 1))}. ${s.paid ? `Já ${s.paid === 1 ? 'passou 1 parcela' : `passaram ${s.paid} parcelas`}, falta ${fmt(s.left)}.` : `Falta ${fmt(s.left)}.`}`;
  }
  $('#parc-new').addEventListener('click', () => openParc(null));
  $('#parc-close').addEventListener('click', closeParc);
  $('#parc-backdrop').addEventListener('click', closeParc);
  $('#parc-vmode').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.dataset.m === pform.vmode) return;
    const n = parseInt($('#parc-n').value, 10) || 1, v = Parsers.parseAmount($('#parc-value').value);
    if (isFinite(v) && v > 0) $('#parc-value').value = r2(b.dataset.m === 'total' ? v * n : v / n).toFixed(2).replace('.', ',');
    pform.vmode = b.dataset.m; syncParc();
  });
  $('#parc-sheet .stepper').addEventListener('click', e => { const b = e.target.closest('[data-st]'); if (!b) return; $('#parc-n').value = Math.min(48, Math.max(1, (parseInt($('#parc-n').value, 10) || 1) + +b.dataset.st)); syncParc(); });
  ['#parc-value', '#parc-n'].forEach(k => $(k).addEventListener('input', syncParc));
  ['#parc-first', '#parc-bank'].forEach(k => $(k).addEventListener('change', syncParc));
  $('#parc-post').addEventListener('click', () => { pform.post = !pform.post; syncParc(); });
  $('#parc-delete').addEventListener('click', async () => {
    const p = pform.editing; if (!p) return;
    if (!(await ask({ title: `Excluir “${p.name}”?`, text: p.post ? 'As parcelas lançadas por ela saem do extrato e das contas.' : 'Ela deixa de ser acompanhada aqui.', ok: 'Excluir', danger: true }))) return;
    db.parcs = parcs().filter(x => x.id !== p.id); save(); closeParc(); render(); toast('Compra parcelada excluída');
  });
  $('#parc-sheet').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#parc-name').value.trim();
    if (!name) { $('#parc-name').focus(); toast('Diga o que foi comprado'); return; }
    const f = parcForm();
    if (!f.total) { $('#parc-value').focus(); toast('Digite o valor'); return; }
    if (f.n < 2) { toast('Uma compra parcelada tem pelo menos 2 parcelas'); return; }
    const data = { name: name.slice(0, 80), total: f.total, n: f.n, first: f.first, day: pform.day, bank: $('#parc-bank').value || null, cat: $('#parc-cat').value || 'compras', post: pform.post };
    db.parcs ||= [];
    if (pform.editing) Object.assign(db.parcs.find(x => x.id === pform.editing.id), data);
    else db.parcs.push({ id: uid(), ...data, createdAt: new Date().toISOString() });
    save(); closeParc(); render();
    toast(`${data.n}× de ${fmt(parcValue(data, 0))} ${pform.editing ? 'atualizada' : 'cadastrada'}`);
  });

  /* =================== assinaturas =================== */
  const SUB_RE = /netflix|spotify|deezer|disney|hbo|\bmax\b|prime video|amazon prime|primevideo|globoplay|paramount|star\+|youtube|apple\.com|icloud|google one|google storage|chatgpt|openai|microsoft|office 365|xbox|playstation|psn|nintendo|crunchyroll|twitch|tinder|duolingo|canva|adobe|dropbox|smart ?fit|gympass|wellhub|totalpass|ifood club|uber one|mercado pago.*assin|meli\+|kindle|audible|claro|vivo|tim\b|oi fibra/i;
  function foundSubs() {
    const groups = {};
    for (const t of db.txs) {
      if (t.off || t.amount >= 0 || t.virtual) continue;
      if (!(t.cat === 'assinaturas' || SUB_RE.test(t.desc))) continue;
      if (parcParse(t)) continue;
      const name = merchant(t.desc), key = `${norm(name)}|${t.bank}`;
      const g = groups[key] ||= { key, name, bank: t.bank, months: new Set(), last: null };
      g.months.add(t.date.slice(0, 7));
      if (!g.last || t.date > g.last.date) g.last = t;
    }
    const tracked = new Set(subs().map(x => x.src).filter(Boolean)), ign = new Set(db.subIgnore || []);
    const recent = addMonths(todayStr().slice(0, 7), -2);
    return Object.values(groups).filter(g => !tracked.has(g.key) && !ign.has(g.key) && g.last.date.slice(0, 7) >= recent)
      .map(g => ({ ...g, v: Math.abs(g.last.amount), day: +g.last.date.slice(8), n: g.months.size, cat: g.last.cat === 'outros' ? 'assinaturas' : g.last.cat }))
      .sort((a, b) => b.n - a.n || b.v - a.v);
  }
  function renderSubs() {
    const today = todayStr();
    const on = subs().filter(x => !x.end || x.end > today), off = subs().filter(x => x.end && x.end <= today);
    const month = r2(on.reduce((a, x) => a + +x.value, 0));
    const nexts = on.map(x => ({ x, d: subNext(x) })).filter(o => o.d).sort((a, b) => a.d.localeCompare(b.d));
    const thisMonthLeft = r2(nexts.filter(o => o.d.slice(0, 7) === today.slice(0, 7)).reduce((a, o) => a + +o.x.value, 0));
    $('#subs-daily').innerHTML = fixDailyHtml(); bindFixDaily('#subs-daily');
    $('#subs-hero').innerHTML = subs().length ? `<div class="parc-hero subs">
        <small>Assinaturas por mês</small><b class="ph-big">${fmt(month)}</b>
        <div class="ph-row"><div><small>Por ano</small><b>${fmt(month * 12)}</b></div><div><small>Por dia</small><b>${fmt(month / dimOf(today))}</b></div><div><small>Ainda neste mês</small><b>${fmt(thisMonthLeft)}</b></div></div>
        ${nexts.length ? `<div class="sub-next"><small>Próximas cobranças</small>${nexts.slice(0, 4).map(o => `<div><span>${esc(o.x.name)}</span><span>${o.d === addDays(todayStr(), 1) ? 'amanhã' : `${o.d.slice(8)}/${o.d.slice(5, 7)}`} · <b>${fmt(o.x.value)}</b></span></div>`).join('')}</div>` : ''}
      </div>` : `<div class="empty-card"><b>Nenhuma assinatura ainda</b><small>Cadastre streaming, apps, academia, internet… e veja quanto custam por mês e por ano, e quando cada uma cobra.</small></div>`;
    const card = x => {
      const b = bankById(x.bank), nx = subNext(x), isOff = x.end && x.end <= today;
      return `<button class="parc-item sub-item ${isOff ? 'done' : ''}" data-sub="${x.id}">
        <div class="pi-top">${tile(x.cat || 'assinaturas')}<div class="grow"><b>${esc(x.name)}</b><small>${isOff ? `cancelada em ${shortDate(x.end)}` : nx ? `próxima ${dayLabel(nx).toLowerCase()}` : ''}${b ? ' · ' + esc(acctLabel(b)) : ''}${x.post ? '' : ' · só acompanhando'}</small></div>
          <div class="pi-val"><b>${fmt(x.value)}</b><small>por mês</small></div></div>
      </button>`;
    };
    $('#subs-count').textContent = on.length ? `${on.length} ativa${on.length > 1 ? 's' : ''}` : '';
    $('#subs-list').innerHTML = on.sort((a, b) => b.value - a.value).map(card).join('');
    $('#subs-off').classList.toggle('hidden', !off.length);
    $('#subs-off-n').textContent = off.length ? String(off.length) : '';
    $('#subs-off-list').innerHTML = off.map(card).join('');
    const found = foundSubs();
    $('#subs-found').innerHTML = found.length ? `<div class="parc-found"><div class="pf-head">${svg('file')}<div class="grow"><b>Encontrei ${found.length} possíve${found.length > 1 ? 'is' : 'l'} assinatura${found.length > 1 ? 's' : ''} nos seus extratos</b><small>Acompanhe para ver o total por mês. Como já estão no extrato, não são lançadas de novo.</small></div></div>${found.length > 1 ? `<button type="button" class="cta small pf-all" data-sf="all">Acompanhar todas (${found.length})</button>` : ''}
      ${found.slice(0, 8).map(g => `<div class="pf-row" data-key="${esc(g.key)}"><div class="grow"><b>${esc(g.name)}</b><small>${fmt(g.v)} · dia ${g.day}${g.n > 1 ? ` · ${g.n} meses` : ''} · ${esc(acctLabel(bankById(g.bank)) || '')}</small></div><button type="button" class="ghost small" data-sf="ign">Ignorar</button><button type="button" class="cta small" data-sf="add">Acompanhar</button></div>`).join('')}</div>` : '';
    $('#subs-found').onclick = e => {
      const b = e.target.closest('[data-sf]'); if (!b) return;
      if (b.dataset.sf === 'all') { for (const g of found) db.subs = subs().concat({ id: uid(), name: g.name, value: r2(g.v), day: g.day, start: g.last.date, bank: g.bank, cat: g.cat, post: false, src: g.key, createdAt: new Date().toISOString() }); save(); render(); toast(`${found.length} acompanhada${found.length > 1 ? 's' : ''}`); return; }
      const g = found.find(x => x.key === b.closest('[data-key]').dataset.key); if (!g) return;
      if (b.dataset.sf === 'ign') { db.subIgnore = (db.subIgnore || []).concat(g.key); save(); renderSubs(); return; }
      db.subs = subs().concat({ id: uid(), name: g.name, value: r2(g.v), day: g.day, start: g.last.date, bank: g.bank, cat: g.cat, post: false, src: g.key, createdAt: new Date().toISOString() });
      save(); render(); toast(`Acompanhando “${g.name}”`);
    };
    $$('#subs-pane [data-sub]').forEach(el => el.addEventListener('click', () => openSub(subs().find(x => x.id === el.dataset.sub))));
  }
  $('#sub-from-backup').addEventListener('change', async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    const d = parseBackup(await f.text().catch(() => ''));
    if (!d) { toast('Esse arquivo não é um backup do app'); return; }
    const sources = Array.isArray(d.spaces) ? d.spaces.map(s => s.data || {}) : [d];
    const found = sources.flatMap(x => x.subs || []);
    if (!found.length) { toast(`Esse backup${d.exportedAt ? ` (de ${fmtWhen(d.exportedAt)})` : ''} não tem assinaturas. Tente um arquivo mais novo.`); return; }
    let n = 0; for (const src of sources) n += mergeData(db, src, ['subs']).subs || 0;
    save(); render();
    toast(n ? `${n} assinatura${n > 1 ? 's' : ''} trazida${n > 1 ? 's' : ''} do backup` : 'Essas assinaturas já estavam aqui');
  });
  const sform = { editing: null, post: true, active: true };
  function openSub(x) {
    sform.editing = x || null; sform.post = x ? !!x.post : true; sform.active = x ? !(x.end && x.end <= todayStr()) : true;
    $('#sub-title').textContent = x ? 'Editar assinatura' : 'Nova assinatura';
    $('#sub-name').value = x?.name || '';
    $('#sub-value').value = x ? (+x.value).toFixed(2).replace('.', ',') : '';
    $('#sub-day').value = x?.day || +todayStr().slice(8);
    $('#sub-start').value = x?.start || todayStr();
    const cards = db.banks.filter(b => b.type === 'credito');
    $('#sub-bank').innerHTML = `<option value="">Nenhum</option>` + db.banks.map(b => `<option value="${b.id}">${esc(acctLabel(b))}</option>`).join('');
    $('#sub-bank').value = x ? (x.bank || '') : (cards[0]?.id || '');
    $('#sub-cat').innerHTML = CATS.filter(c => !c.income && !c.neutral).map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
    $('#sub-cat').value = x?.cat || 'assinaturas';
    $('#sub-delete').classList.toggle('hidden', !x);
    $('#sub-active-row').classList.toggle('hidden', !x);
    syncFieldBtns(); syncSub();
    $('#sub-sheet').classList.remove('hidden'); $('#sub-backdrop').classList.remove('hidden');
  }
  const closeSub = () => { $('#sub-sheet').classList.add('hidden'); $('#sub-backdrop').classList.add('hidden'); };
  function syncSub() {
    $('#sub-post').classList.toggle('on', sform.post);
    $('#sub-active').classList.toggle('on', sform.active);
    // já aparece no extrato importado? então lançar de novo contaria duas vezes
    const nm = norm($('#sub-name').value.trim()), recent = addDays(todayStr(), -62);
    const dup = nm.length >= 3 && db.txs.find(t => !t.off && t.amount < 0 && t.date >= recent && norm(t.desc).includes(nm));
    $('#sub-post-desc').innerHTML = sform.post
      ? (dup ? `<span class="warn-txt">Encontrei “${esc(dup.desc)}” no seu extrato (${shortDate(dup.date)}). Se ela já vem pelo extrato, desligue para não contar duas vezes.</span>` : 'Entra no extrato como gasto no dia da cobrança. Desligue se ela já vem pelo extrato importado (para não contar duas vezes).')
      : 'Desligado: só acompanha o valor, sem lançar gastos.';
    const v = Math.abs(Parsers.parseAmount($('#sub-value').value)), day = Math.min(31, Math.max(1, parseInt($('#sub-day').value, 10) || 1));
    $('#sub-preview').textContent = isFinite(v) && v > 0 ? `${fmt(v)} todo dia ${day} · ${fmt(v * 12)} por ano.` : 'Digite o valor para ver o resumo.';
  }
  $('#sub-new').addEventListener('click', () => openSub(null));
  $('#sub-close').addEventListener('click', closeSub);
  $('#sub-backdrop').addEventListener('click', closeSub);
  ['#sub-value', '#sub-day'].forEach(k => $(k).addEventListener('input', syncSub));
  $('#sub-post').addEventListener('click', () => { sform.post = !sform.post; syncSub(); });
  $('#sub-active').addEventListener('click', () => { sform.active = !sform.active; syncSub(); });
  $('#sub-name').addEventListener('input', () => { if (!sform.editing && SUB_RE.test($('#sub-name').value)) $('#sub-cat').value = 'assinaturas'; syncSub(); });
  $('#sub-delete').addEventListener('click', async () => {
    const x = sform.editing; if (!x) return;
    if (!(await ask({ title: `Excluir “${x.name}”?`, text: x.post ? 'As cobranças lançadas por ela saem do extrato e das contas. Para guardar o histórico, desligue "Assinatura ativa".' : 'Ela deixa de ser acompanhada aqui.', ok: 'Excluir', danger: true }))) return;
    db.subs = subs().filter(y => y.id !== x.id); save(); closeSub(); render(); toast('Assinatura excluída');
  });
  $('#sub-sheet').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#sub-name').value.trim(); if (!name) { $('#sub-name').focus(); toast('Dê um nome à assinatura'); return; }
    const v = Math.abs(Parsers.parseAmount($('#sub-value').value)); if (!(v > 0) || !isFinite(v)) { $('#sub-value').focus(); toast('Digite o valor por mês'); return; }
    const x = sform.editing, today = todayStr();
    const data = { name: name.slice(0, 60), value: r2(v), day: Math.min(31, Math.max(1, parseInt($('#sub-day').value, 10) || 1)), start: $('#sub-start').value || today, bank: $('#sub-bank').value || null, cat: $('#sub-cat').value || 'assinaturas', post: sform.post };
    data.end = sform.active ? null : (x?.end && x.end <= today ? x.end : today);
    db.subs ||= [];
    if (x) Object.assign(db.subs.find(y => y.id === x.id), data); else db.subs.push({ id: uid(), ...data, createdAt: new Date().toISOString() });
    save(); closeSub(); render();
    toast(x ? (data.end && !(x.end && x.end <= today) ? `“${data.name}” cancelada: para de cobrar a partir de hoje` : 'Assinatura atualizada') : `${data.name}: ${fmt(data.value)} por mês`);
  });

  /* =================== vários lançamentos de uma vez =================== */
  const multi = { type: 'out', rows: [] };
  const newRow = () => ({ desc: '', v: '', cat: '', touched: false });
  function openMulti() {
    multi.type = $('#tx-sheet .seg button.active')?.dataset.type || 'out';
    multi.rows = [newRow(), newRow(), newRow()];
    $('#multi-date').value = todayStr(); syncFieldBtns();
    const last = (() => { try { return localStorage.getItem(spaceKey(spaces.active) + ':lastBank'); } catch (e) { return null; } })();
    $('#multi-bank').innerHTML = db.banks.map(b => `<option value="${b.id}">${esc(acctLabel(b))}</option>`).join('') || '<option value="">Sem conta</option>';
    if (bankById(last)) $('#multi-bank').value = last;
    if (!$('#tx-sheet').classList.contains('hidden')) closeSheet();
    drawMulti();
    $('#multi-sheet').classList.remove('hidden'); $('#multi-backdrop').classList.remove('hidden');
    setTimeout(() => $('#multi-rows .mr-desc')?.focus(), 60);
  }
  const closeMulti = () => { $('#multi-sheet').classList.add('hidden'); $('#multi-backdrop').classList.add('hidden'); };
  const multiCats = () => CATS.filter(c => multi.type === 'in' ? (c.income || c.neutral || c.id === 'pessoas') : !c.income);
  function guessRowCat(r) {
    const b = bankById($('#multi-bank').value), amt = multi.type === 'in' ? 1 : -1;
    const g = r.desc.trim() ? guessCat(r.desc, amt, b?.type) : (multi.type === 'in' ? 'receitas' : 'outros');
    return multiCats().some(c => c.id === g) ? g : multiCats()[0].id;
  }
  function drawMulti() {
    $$('#multi-type button').forEach(b => b.classList.toggle('active', b.dataset.type === multi.type));
    $('#multi-sheet').classList.toggle('is-in', multi.type === 'in');
    const opts = multiCats();
    $('#multi-rows').innerHTML = multi.rows.map((r, i) => {
      if (!r.touched) r.cat = guessRowCat(r);
      return `<div class="mr" data-i="${i}">
        <input class="mr-desc" placeholder="${i === 0 ? 'ex.: almoço' : i === 1 ? 'ex.: Uber' : 'Nome'}" value="${esc(r.desc)}" maxlength="140" aria-label="Nome ${i + 1}">
        <input class="mr-val" inputmode="decimal" placeholder="0,00" value="${esc(r.v)}" aria-label="Valor ${i + 1}">
        <button type="button" class="it-rm" aria-label="Remover linha ${i + 1}">×</button>
        <select class="mr-cat" aria-label="Categoria ${i + 1}">${opts.map(c => `<option value="${c.id}" ${c.id === r.cat ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select>
      </div>`;
    }).join('');
    syncMultiTotal();
  }
  function multiValid() { return multi.rows.map(r => ({ ...r, n: Math.abs(Parsers.parseAmount(r.v)) })).filter(r => r.n > 0 && isFinite(r.n)); }
  function syncMultiTotal() {
    const ok = multiValid(), tot = ok.reduce((a, r) => a + r.n, 0);
    $('#multi-total').innerHTML = ok.length ? `<span>${ok.length} lançamento${ok.length > 1 ? 's' : ''}</span><b class="${multi.type === 'in' ? 'in' : ''}">${multi.type === 'in' ? '+' : '−'} ${fmt(tot)}</b>` : '<span>Preencha nome e valor em cada linha</span>';
    $('#multi-save').textContent = ok.length ? `Salvar ${ok.length} lançamento${ok.length > 1 ? 's' : ''}` : 'Salvar';
  }
  $('#multi-open').addEventListener('click', openMulti);
  $('#multi-close').addEventListener('click', closeMulti);
  $('#multi-backdrop').addEventListener('click', closeMulti);
  $('#multi-type').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; multi.type = b.dataset.type; multi.rows.forEach(r => { r.touched = false; }); drawMulti(); });
  $('#multi-bank').addEventListener('change', () => drawMulti());
  $('#multi-add').addEventListener('click', () => { multi.rows.push(newRow()); drawMulti(); setTimeout(() => { const el = $('#multi-rows .mr:last-child .mr-desc'); el?.focus(); el?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 40); });
  $('#multi-rows').addEventListener('input', e => {
    const row = e.target.closest('.mr'); if (!row) return; const r = multi.rows[+row.dataset.i];
    if (e.target.classList.contains('mr-desc')) {
      r.desc = e.target.value;
      if (!r.touched) { r.cat = guessRowCat(r); row.querySelector('.mr-cat').value = r.cat; }
    } else if (e.target.classList.contains('mr-val')) r.v = e.target.value;
    syncMultiTotal();
  });
  $('#multi-rows').addEventListener('change', e => { if (!e.target.classList.contains('mr-cat')) return; const r = multi.rows[+e.target.closest('.mr').dataset.i]; r.cat = e.target.value; r.touched = true; });
  $('#multi-rows').addEventListener('click', e => {
    if (!e.target.closest('.it-rm')) return;
    multi.rows.splice(+e.target.closest('.mr').dataset.i, 1); if (!multi.rows.length) multi.rows.push(newRow()); drawMulti();
  });
  // Enter no nome pula para o valor; no valor, vai para a próxima linha (cria uma se for a última)
  $('#multi-rows').addEventListener('keydown', e => {
    if (e.key !== 'Enter') return; e.preventDefault();
    const row = e.target.closest('.mr'); if (!row) return;
    if (e.target.classList.contains('mr-desc')) { row.querySelector('.mr-val').focus(); return; }
    const i = +row.dataset.i;
    if (i === multi.rows.length - 1) { multi.rows.push(newRow()); drawMulti(); }
    $(`#multi-rows .mr[data-i="${i + 1}"] .mr-desc`)?.focus();
  });
  $('#multi-rows').addEventListener('focusin', e => { if (e.target.matches('input')) setTimeout(() => e.target.scrollIntoView({ block: 'center', behavior: 'smooth' }), 250); });
  $('#multi-sheet').addEventListener('submit', e => {
    e.preventDefault();
    const ok = multiValid();
    if (!ok.length) { toast('Preencha o valor de pelo menos uma linha'); $('#multi-rows .mr-val')?.focus(); return; }
    const date = $('#multi-date').value || todayStr(), time = date === todayStr() ? nowTime() : null;
    const bank = $('#multi-bank').value || null, b = bankById(bank), method = methodFromBank(b);
    for (const r of ok) {
      const cat = r.cat || guessRowCat(r);
      db.txs.push({ id: uid(), date, time, amount: multi.type === 'in' ? r2(r.n) : -r2(r.n), desc: r.desc.trim().slice(0, 140) || CAT[cat]?.name || 'Lançamento', cat, bank, ...(method ? { method } : {}), source: 'manual', createdAt: new Date().toISOString() });
      if (r.touched && r.desc.trim()) db.rules[norm(merchant(r.desc))] = cat;
    }
    try { if (bank) localStorage.setItem(spaceKey(spaces.active) + ':lastBank', bank); } catch (err) { /* */ }
    save(); closeMulti(); render();
    const tot = ok.reduce((a, r) => a + r.n, 0);
    toast(`${ok.length} lançamento${ok.length > 1 ? 's' : ''} salvo${ok.length > 1 ? 's' : ''} · ${fmt(tot)}`);
  });

  /* =================== seletores no visual do app (data, hora, mês, opções) =================== */
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  let pickDone = null;
  function openPicker(title, build) {
    if (pickDone) pickDone(null);
    $('#pick-title').textContent = title;
    const body = $('#pick-body'); body.onclick = null; body.innerHTML = '';
    $('#pick-sheet').classList.remove('hidden'); $('#pick-backdrop').classList.remove('hidden');
    return new Promise(res => {
      pickDone = v => { pickDone = null; $('#pick-sheet').classList.add('hidden'); $('#pick-backdrop').classList.add('hidden'); res(v); };
      build(body, v => pickDone && pickDone(v));
    });
  }
  $('#pick-close').addEventListener('click', () => pickDone && pickDone(null));
  $('#pick-backdrop').addEventListener('click', () => pickDone && pickDone(null));

  // Data: atalhos + calendário do mês. Devolve 'AAAA-MM-DD', '' (sem data) ou null (cancelou)
  function pickDate(value, { title = 'Escolha a data', allowEmpty = false } = {}) {
    const base = value || todayStr();
    let view = new Date(+base.slice(0, 4), +base.slice(5, 7) - 1, 1);
    return openPicker(title, (body, done) => {
      const draw = () => {
        const y = view.getFullYear(), m = view.getMonth(), first = new Date(y, m, 1).getDay(), dim = new Date(y, m + 1, 0).getDate(), today = todayStr();
        const quick = [['Hoje', today], ['Ontem', addDays(today, -1)], ['Anteontem', addDays(today, -2)]];
        body.innerHTML = `<div class="pk-quick">${quick.map(([l, d]) => `<button type="button" class="chip ${value === d ? 'on' : ''}" data-d="${d}">${l}</button>`).join('')}${allowEmpty ? `<button type="button" class="chip ${!value ? 'on' : ''}" data-d="">Sem data</button>` : ''}</div>
          <div class="cal-head"><button type="button" class="cal-nav" data-nav="-1" aria-label="Mês anterior">‹</button><b>${cap(MES_LONGO[m])} de ${y}</b><button type="button" class="cal-nav" data-nav="1" aria-label="Próximo mês">›</button></div>
          <div class="cal-grid">${['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(w => `<span class="cal-w">${w}</span>`).join('')}${'<span></span>'.repeat(first)}${Array.from({ length: dim }, (_, i) => { const d = `${y}-${pad(m + 1)}-${pad(i + 1)}`; return `<button type="button" class="cal-d ${d === value ? 'sel' : ''} ${d === today ? 'today' : ''}" data-d="${d}">${i + 1}</button>`; }).join('')}</div>`;
      };
      draw();
      body.onclick = e => {
        const n = e.target.closest('[data-nav]'); if (n) { view = new Date(view.getFullYear(), view.getMonth() + +n.dataset.nav, 1); draw(); return; }
        const d = e.target.closest('[data-d]'); if (d) done(d.dataset.d);
      };
    });
  }
  // Hora: toque na hora e nos minutos (de 5 em 5), com ajuste fino de 1 minuto
  function pickTime(value) {
    let [h, m] = (value || nowTime()).split(':').map(Number);
    // duas rodas (hora e minuto) que rolam só para cima e para baixo
    return openPicker('Escolha o horário', (body, done) => {
      const IH = 44;
      const col = (k, n) => `<div class="wheel" data-w="${k}">${Array.from({ length: n }, (_, i) => `<div class="wh-i" data-v="${i}">${pad(i)}</div>`).join('')}</div>`;
      body.innerHTML = `<div class="pk-quick"><button type="button" class="chip" data-now="1">Agora (${nowTime()})</button><button type="button" class="chip" data-set="08:00">Manhã</button><button type="button" class="chip" data-set="12:30">Almoço</button><button type="button" class="chip" data-set="20:00">Noite</button></div>
        <div class="wheels"><div class="wh-band"></div><div class="wh-col"><small>Hora</small>${col('h', 24)}</div><b class="wh-sep">:</b><div class="wh-col"><small>Minuto</small>${col('m', 60)}</div></div>
        <button type="button" class="cta" data-ok="1">Usar <span id="tp-val">${pad(h)}:${pad(m)}</span></button>`;
      const wh = body.querySelector('[data-w="h"]'), wm = body.querySelector('[data-w="m"]');
      const mark = () => {
        $('#tp-val').textContent = `${pad(h)}:${pad(m)}`;
        [[wh, h], [wm, m]].forEach(([el, v]) => el.querySelectorAll('.wh-i').forEach(x => x.classList.toggle('sel', +x.dataset.v === v)));
      };
      const go = (el, v, smooth) => el.scrollTo({ top: v * IH, behavior: smooth ? 'smooth' : 'auto' });
      const read = el => Math.max(0, Math.min(el.children.length - 1, Math.round(el.scrollTop / IH)));
      [wh, wm].forEach(el => {
        let t = 0;
        el.addEventListener('scroll', () => {
          const v = read(el); if (el === wh) h = v; else m = v; mark();
          clearTimeout(t); t = setTimeout(() => { if (Math.abs(el.scrollTop - read(el) * IH) > 1) go(el, read(el), true); }, 120);
        }, { passive: true });
      });
      requestAnimationFrame(() => { go(wh, h); go(wm, m); mark(); });
      body.onclick = e => {
        const it = e.target.closest('.wh-i');
        if (it) { go(it.parentElement, +it.dataset.v, true); return; }
        const b = e.target.closest('button'); if (!b) return;
        if ('ok' in b.dataset) { done(`${pad(h)}:${pad(m)}`); return; }
        if ('now' in b.dataset) [h, m] = nowTime().split(':').map(Number);
        else if ('set' in b.dataset) [h, m] = b.dataset.set.split(':').map(Number);
        go(wh, h, true); go(wm, m, true); mark();
      };
    });
  }
  // Mês: grade com os 12 meses
  function pickMonth(value) {
    let y = +(value || todayStr()).slice(0, 4);
    return openPicker('Escolha o mês', (body, done) => {
      const draw = () => {
        body.innerHTML = `<div class="cal-head"><button type="button" class="cal-nav" data-nav="-1">‹</button><b>${y}</b><button type="button" class="cal-nav" data-nav="1">›</button></div>
          <div class="mo-grid">${MES_LONGO.map((nm, i) => { const k = `${y}-${pad(i + 1)}`; return `<button type="button" class="mo-c ${k === value ? 'sel' : ''} ${k === todayStr().slice(0, 7) ? 'today' : ''}" data-mo="${k}">${cap(nm)}</button>`; }).join('')}</div>`;
      };
      draw();
      body.onclick = e => {
        const n = e.target.closest('[data-nav]'); if (n) { y += +n.dataset.nav; draw(); return; }
        const b = e.target.closest('[data-mo]'); if (b) done(b.dataset.mo);
      };
    });
  }
  // Opções em grade (categoria, conta, tipo…). opts: [{ id, label, html? }]
  function pickChoice(title, opts, current) {
    return openPicker(title, (body, done) => {
      body.innerHTML = `<div class="choice-grid">${opts.map(o => `<button type="button" class="pick ${o.id === current ? 'on' : ''}" data-c="${esc(o.id)}">${o.html || ''}<span>${esc(o.label)}</span></button>`).join('')}</div>`;
      body.onclick = e => { const b = e.target.closest('[data-c]'); if (b) done(b.dataset.c); };
    });
  }
  // botões que substituem os campos de data/hora/mês
  function fieldLabel(kind, v, empty) {
    if (!v) return empty;
    if (kind === 'date') return `${dayLabel(v)}${v.slice(0, 4) === String(new Date().getFullYear()) ? '' : ''}`;
    if (kind === 'month') return `${cap(MES_LONGO[+v.slice(5, 7) - 1])} de ${v.slice(0, 4)}`;
    return v;
  }
  function syncFieldBtns() {
    $$('.field-btn').forEach(b => {
      const inp = document.getElementById(b.dataset.for); if (!inp) return;
      b.innerHTML = `${svg(b.dataset.pick === 'time' ? 'clock' : 'cal')}<span>${esc(fieldLabel(b.dataset.pick, inp.value, b.dataset.empty || 'Escolher'))}</span>`;
      b.classList.toggle('empty', !inp.value);
    });
  }
  document.addEventListener('click', async e => {
    const b = e.target.closest('.field-btn'); if (!b) return;
    const inp = document.getElementById(b.dataset.for), k = b.dataset.pick;
    const v = k === 'date' ? await pickDate(inp.value, { title: b.dataset.title || 'Escolha a data', allowEmpty: b.dataset.clear === '1' })
      : k === 'time' ? await pickTime(inp.value) : await pickMonth(inp.value);
    if (v === null) return;
    inp.value = v;
    syncFieldBtns();
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    inp.dispatchEvent(new Event('change', { bubbles: true }));
  });

  /* =================== listas de escolha no visual do app ===================
     Toda <select> vira um botão que abre as opções no seletor do próprio app (nada da janela do Android). */
  const selTitle = sel => sel.getAttribute('aria-label') || sel.closest('label')?.childNodes[0]?.textContent?.trim() || sel.closest('.flbl')?.childNodes[0]?.textContent?.trim() || 'Escolha uma opção';
  function syncSelBtn(sel) {
    const b = sel._selBtn; if (!b) return;
    const o = sel.options[sel.selectedIndex];
    const v = o?.value || '';
    const ic = CAT[v] ? tile(v) : bankById(v) ? mono(bankById(v)) : '';
    b.innerHTML = `${ic}<span>${esc(o ? o.textContent : 'Escolher')}</span><svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>`;
    b.disabled = sel.disabled;
  }
  function enhanceSelect(sel) {
    if (sel._selBtn || sel.dataset.native) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sel-btn' + (sel.className ? ' ' + sel.className : '');
    sel._selBtn = b; sel.classList.add('sel-hidden'); sel.after(b);
    b.addEventListener('click', async e => {
      e.preventDefault(); e.stopPropagation();
      const opts = [...sel.options].map(o => ({ id: o.value, label: o.textContent, html: CAT[o.value] ? tile(o.value) : bankById(o.value) ? mono(bankById(o.value)) : '' }));
      const v = await pickChoice(selTitle(sel), opts, sel.value);
      if (v == null || v === sel.value) return;
      sel.value = v; syncSelBtn(sel);
      sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true }));
    });
    new MutationObserver(() => syncSelBtn(sel)).observe(sel, { childList: true, subtree: true, attributes: true });
    syncSelBtn(sel);
  }
  // quando o código troca o valor (sel.value = …), o botão acompanha
  (() => {
    const d = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
    Object.defineProperty(HTMLSelectElement.prototype, 'value', { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, v); if (this._selBtn) syncSelBtn(this); } });
    const di = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'selectedIndex');
    Object.defineProperty(HTMLSelectElement.prototype, 'selectedIndex', { configurable: true, get() { return di.get.call(this); }, set(v) { di.set.call(this, v); if (this._selBtn) syncSelBtn(this); } });
  })();
  $$('select').forEach(enhanceSelect);
  new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) { if (n.nodeType !== 1) continue; if (n.tagName === 'SELECT') enhanceSelect(n); else n.querySelectorAll?.('select').forEach(enhanceSelect); } })
    .observe(document.body, { childList: true, subtree: true });

  /* =================== fichas: tocar para ver e editar =================== */
  let infoRefresh = null;
  function renderInfo({ head, rows, actions }) {
    $('#info-head').innerHTML = head;
    $('#info-rows').innerHTML = rows.filter(Boolean).map((r, i) => `
      <${r.edit ? 'button type="button"' : 'div'} class="info-row ${r.edit ? 'ed' : ''}" data-i="${i}">
        <span class="ir-ic">${svg(r.ic || 'dots')}</span>
        <span class="grow"><small>${esc(r.label)}</small><b class="${r.muted ? 'muted' : ''}">${r.valueHtml || esc(r.value)}</b>${r.hint ? `<em>${esc(r.hint)}</em>` : ''}</span>
        ${r.edit ? `<span class="ir-ed">${svg('edit')}</span>` : ''}
      </${r.edit ? 'button' : 'div'}>`).join('');
    const live = rows.filter(Boolean);
    $$('#info-rows .info-row.ed').forEach(el => el.addEventListener('click', async () => {
      const r = live[+el.dataset.i];
      const changed = await r.edit();
      if (changed) { save(); render(); }
      if (infoRefresh && !$('#info-sheet').classList.contains('hidden')) infoRefresh();
    }));
    $('#info-actions').innerHTML = actions.map((a, i) => `<button type="button" class="${a.cls || 'ghost'}" data-a="${i}">${a.label}</button>`).join('');
    $$('#info-actions [data-a]').forEach(b => b.addEventListener('click', () => actions[+b.dataset.a].fn()));
    $('#info-sheet').classList.remove('hidden'); $('#info-backdrop').classList.remove('hidden');
  }
  const closeInfo = () => { infoRefresh = null; $('#info-sheet').classList.add('hidden'); $('#info-backdrop').classList.add('hidden'); };
  $('#info-backdrop').addEventListener('click', closeInfo);

  // ficha do lançamento
  function openTxInfo(id) {
    const t = db.txs.find(x => x.id === id); if (!t) return;
    infoRefresh = () => openTxInfo(id);
    const c = CAT[t.cat] || CAT.outros, b = bankById(t.bank), m = methodById(t.method);
    const isIn = t.amount > 0;
    const pks = pocketSources(), pk = pks.length ? pocketOf(t, pks) : null, pkName = pk ? incomeSources().find(s => s.id === pk)?.name : '';
    const itemsTxt = t.items?.length ? t.items.map(it => `${it.name} ${fmt(it.v)}`).join(' · ') : '';
    const origin = t.source === 'ajuste' ? `Ajuste para bater com o banco${t.createdAt ? ` em ${shortDate(ds(new Date(t.createdAt)))}` : ''}` : t.source === 'notif' ? `Registrado sozinho pela notificação do banco${t.createdAt ? ` em ${shortDate(ds(new Date(t.createdAt)))}` : ''}` : t.source === 'manual' ? `Registrado por você${t.createdAt ? ` em ${shortDate(ds(new Date(t.createdAt)))} às ${new Date(t.createdAt).toTimeString().slice(0, 5)}` : ''}` : `Importado do extrato${t.file ? ` (${t.file})` : ''}`;
    const catOpts = CATS.filter(x => isIn ? (x.income || x.neutral || x.id === 'pessoas') : !x.income).map(x => ({ id: x.id, label: x.name, html: tile(x.id) }));
    renderInfo({
      head: `${tile(t.cat, 'big')}<div class="grow"><small>${isIn ? 'Entrada' : 'Gasto'}${t.off ? ' · desligado' : ''}</small><h3>${esc(t.desc)}</h3></div><b class="ih-amt ${isIn ? 'in' : ''}">${isIn ? '+' : '−'} ${fmt(Math.abs(t.amount))}</b>
        <button type="button" class="icon-x" id="info-close" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`,
      rows: [
        { ic: 'edit', label: 'Nome', value: t.desc, edit: async () => { const v = await askText({ title: 'Nome do lançamento', ok: 'Salvar', input: { value: t.desc, placeholder: 'O que foi' } }); if (!v) return false; t.desc = v.slice(0, 140); return true; } },
        { ic: 'wallet', label: 'Valor', value: `${isIn ? '+' : '−'} ${fmt(Math.abs(t.amount))}`, hint: t.items?.length ? 'É a soma dos itens: toque para editar os itens' : '', edit: async () => {
          if (t.items?.length) { closeInfo(); openTxSheet(t); return false; }
          const v = await askText({ title: 'Valor', icon: 'wallet', ok: 'Salvar', input: { value: Math.abs(t.amount).toFixed(2).replace('.', ','), placeholder: '0,00', mode: 'decimal' } });
          const n = v ? Math.abs(Parsers.parseAmount(v)) : NaN; if (!n || !isFinite(n)) return false;
          t.amount = isIn ? n : -n; return true; } },
        { ic: 'cal', label: 'Data', value: dayLabel(t.date), edit: async () => { const v = await pickDate(t.date, { title: 'Data do lançamento' }); if (!v) return false; t.date = v; return true; } },
        { ic: 'clock', label: 'Hora', value: t.time || 'Sem hora', muted: !t.time, edit: async () => { const v = await pickTime(t.time); if (!v) return false; t.time = v; return true; } },
        { ic: CAT[t.cat]?.ic || 'tag', label: 'Categoria', value: c.name, edit: async () => {
          const v = await pickChoice('Categoria', catOpts, t.cat); if (!v || v === t.cat) return false;
          t.cat = v; db.rules[norm(merchant(t.desc))] = v; return true; } },
        { ic: m?.ic || 'card', label: m ? 'Forma de pagamento' : 'Conta', value: m ? `${m.name}${b ? ' · ' + b.name : ''}` : (b ? acctLabel(b) : 'Sem conta'), muted: !m && !b,
          edit: m ? async () => { closeInfo(); openTxSheet(t); return false; } : async () => {
            const v = await pickChoice('Conta', db.banks.map(x => ({ id: x.id, label: acctLabel(x), html: mono(x) })), t.bank); if (!v) return false; t.bank = v; return true; } },
        pks.length && !isIn ? { ic: 'wallet', label: 'Sai do saldo', value: pkName || '—', edit: async () => {
          const v = await pickChoice('Sai de qual saldo do dia', pks.map(s => ({ id: s.id, label: s.name, html: incTile(s.type) })), pk); if (!v) return false; t.pocket = v; return true; } } : null,
        t.items?.length ? { ic: 'cart', label: `${t.items.length} ${t.items.length === 1 ? 'item' : 'itens'}`, value: itemsTxt, edit: async () => { closeInfo(); openTxSheet(t); return false; } } : null,
        { ic: 'note', label: 'Anotação', value: t.note || 'Toque para escrever uma anotação', muted: !t.note, edit: async () => {
          const v = await openDlg({ title: 'Anotação', icon: 'note', ok: 'Salvar', input: { value: t.note || '', placeholder: 'ex.: dividido com a Ana, nota fiscal no e-mail…', allowEmpty: true } });
          if (v === null || v === true) return false; const s = String(v).trim(); if (s) t.note = s.slice(0, 300); else delete t.note; return true; } },
        { ic: 'camera', label: t.photos?.length ? `${t.photos.length} foto${t.photos.length > 1 ? 's' : ''}` : 'Fotos', value: 'Toque para adicionar uma foto', muted: !t.photos?.length,
          valueHtml: t.photos?.length ? `<span class="ph-row">${thumbsHtml(t.photos)}</span>` : '', edit: async () => {
            const ids = await pickPhotos(); if (!ids?.length) return false; t.photos = [...(t.photos || []), ...ids].slice(0, 6); return true; } },
        { ic: 'file', label: 'Origem', value: origin },
      ],
      actions: [
        { label: 'Editar tudo', cls: 'cta', fn: () => { closeInfo(); openTxSheet(t); } },
        { label: t.off ? 'Ligar' : 'Desligar', fn: () => { if (t.off) delete t.off; else t.off = true; save(); render(); toast(t.off ? 'Lançamento desligado: fica salvo, mas fora das contas' : 'Lançamento ligado de novo'); openTxInfo(id); } },
        { label: 'Excluir', cls: 'ghost danger', fn: async () => {
          if (!(await ask({ title: 'Excluir este lançamento?', text: `${t.desc} · ${fmt(Math.abs(t.amount))}. Não dá para desfazer.`, ok: 'Excluir', danger: true }))) return;
          db.txs = db.txs.filter(x => x.id !== id); save(); closeInfo(); render(); toast('Lançamento excluído'); } },
      ],
    });
    $('#info-close').onclick = closeInfo;
    fillThumbs($('#info-rows'));
  }

  // ficha da conta / cartão
  function openAcctInfo(id) {
    const b = bankById(id); if (!b) return;
    infoRefresh = () => openAcctInfo(id);
    const bt = active().filter(t => t.bank === id);
    const now = bankNow(b), vrL = !!vrLinked(b);
    const r = getRange(), T = totals(bt.filter(t => inRange(t, r)));
    const isCard = b.type === 'credito';
    renderInfo({
      head: `${mono(b, 'big')}<div class="grow"><small>${TYPES[b.type]?.name || ''}</small><h3>${esc(b.name)}</h3></div><b class="ih-amt">${fmt(isCard ? cardOpen(id).total : now)}</b>
        <button type="button" class="icon-x" id="info-close" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`,
      rows: [
        isCard ? (() => { const o = cardOpen(id); return { ic: 'wallet', label: 'Fatura atual', value: fmt(o.total), hint: `compras desde ${shortDate(o.from)} · toque para conferir com o valor real`, edit: async () => { closeInfo(); openFocus({ kind: 'bank', id }); await reconAction('type'); return false; } }; })()
          : { ic: 'wallet', label: vrL ? 'Saldo do VR agora' : 'Saldo agora', value: fmt(now), hint: vrL ? 'o mesmo do “disponível no VR”' : '' },
        { ic: 'trend', label: `Movimento (${PERIODS[ui.period] || 'período'})`, value: `entrou ${fmt(T.inc)} · saiu ${fmt(T.out)}`, hint: `${bt.length} lançamento${bt.length === 1 ? '' : 's'} no total` },
        { ic: 'edit', label: 'Nome', value: b.name, edit: async () => { const v = await askText({ title: 'Nome da conta', ok: 'Salvar', input: { value: b.name } }); if (!v) return false; b.name = v.slice(0, 40); return true; } },
        { ic: TYPES[b.type]?.ic || 'bank', label: 'Tipo', value: TYPES[b.type]?.name || '', edit: async () => {
          const v = await pickChoice('Tipo de conta', Object.entries(TYPES).map(([k, x]) => ({ id: k, label: x.name, html: `<span class="tile" style="background:var(--bg-4);color:var(--text-2)">${svg(x.ic)}</span>` })), b.type); if (!v) return false; b.type = v; return true; } },
        { ic: 'bank', label: 'Banco ou benefício', value: instOf(b).id === 'outro' ? 'Outro' : instOf(b).name, edit: async () => {
          const v = await pickChoice('Banco ou benefício', INSTS.map(i => ({ id: i.id, label: i.name, html: `<span class="mono" style="background:${i.color}">${esc(i.mono)}</span>` })), b.inst); if (!v) return false; b.inst = v; return true; } },
        { ic: 'cash', label: 'Saldo inicial', value: fmt(+b.initial || 0), hint: 'Quanto havia antes do primeiro lançamento', edit: async () => {
          const v = await askText({ title: 'Saldo inicial', icon: 'cash', ok: 'Salvar', input: { value: (+b.initial || 0).toFixed(2).replace('.', ','), mode: 'decimal' } });
          if (v === null) return false; const n = Parsers.parseAmount(v); if (!isFinite(n)) return false; b.initial = n; return true; } },
      ],
      actions: [
        { label: ui.bank === id ? 'Mostrar todas as contas' : 'Mostrar só esta no Início', cls: 'cta', fn: () => { ui.bank = ui.bank === id ? '' : id; closeInfo(); renderDashboard(); } },
        { label: b.type === 'credito' ? 'Ver só esta fatura' : 'Ver só esta conta', fn: () => { closeInfo(); openFocus({ kind: 'bank', id }); } },
        ...(b.type === 'credito' ? [cardPaidNow(b)
          ? { label: 'Desfazer “fatura paga”', fn: () => { closeInfo(); cycleAction('undo', id); } }
          : { label: `Já paguei a fatura (${fmt(cardOpen(id).total)})`, cls: 'cta', fn: () => { closeInfo(); cycleAction('paid', id); } }] : []),
        ...(isCard ? [{ label: 'Valor real da fatura', fn: () => { closeInfo(); openFocus({ kind: 'bank', id }); reconAction('type'); } }] : []),
        ...(vrL ? [] : [{ label: b.noRecon ? 'Voltar para “Conferir com o banco”' : 'Tirar de “Conferir com o banco”', fn: () => { toggleRecon(id); openAcctInfo(id); } }]),
        { label: 'Excluir conta', cls: 'ghost danger', fn: async () => {
          const n = db.txs.filter(t => t.bank === id).length;
          if (!(await ask({ title: `Excluir “${acctLabel(b)}”?`, text: n ? `Os ${n} lançamentos dessa conta também serão apagados. Não dá para desfazer.` : 'Não dá para desfazer.', ok: 'Excluir', danger: true }))) return;
          db.txs = db.txs.filter(t => t.bank !== id); db.banks = db.banks.filter(x => x.id !== id); incomes().forEach(s => { if (s.bank === id) s.bank = null; });
          if (ui.bank === id) ui.bank = '';
          save(); closeInfo(); render(); toast('Conta excluída'); } },
      ],
    });
    $('#info-close').onclick = closeInfo;
  }
  // Entrou / Saiu do cartão principal → extrato filtrado
  // ----- saldo do VR, como no cartão de verdade -----
  // já tinha (no dia em que começa a contar) + cada recarga inteira no dia em que cai − gastos no VR desde então.
  // Não zera no começo do mês: o que sobra continua no cartão, igual ao app do VR.
  const vrSrcs = () => incomes().filter(x => x.type === 'vr' && x.mode !== 'off' && x.start && freeMonthly(x) > 0);
  function vrRecargas(srcs, until) {
    const out = [];
    for (const s of srcs) {
      const end = s.end && s.end < until ? s.end : until;
      for (let k = s.start.slice(0, 7); `${k}-01` <= end; k = addMonths(k, 1)) {
        const d = payDate(s, +k.slice(0, 4), +k.slice(5) - 1);
        if (d >= s.start && d <= end) out.push({ d, v: freeMonthly(s), name: s.name });
      }
    }
    return out.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
  }
  // gastos no VR (e estornos que voltam para o cartão); recargas vêm da renda, então entradas de benefício não somam de novo
  const vrMove = t => !t.off && !isNeutral(t) && (t.amount < 0 ? isVRtx(t) : (() => { const pk = entryPocket(t); return !!pk && vrSrcs().some(s => s.id === pk); })() || (isVRtx(t) && t.cat !== 'beneficios' && t.pocket !== 'none' && !t.pocket));
  let vbCache = null;
  function vrBalance() {
    const srcs = vrSrcs(); if (!srcs.length) return null;
    const today = todayStr(), key = `${today}|${dataVer}|${spaces.active}|${db.txs.length}`;
    if (vbCache && vbCache.db === db && vbCache.key === key) return vbCache.v;
    const start = srcs.reduce((a, x) => (x.start < a ? x.start : a), srcs[0].start);
    const open = r2(srcs.reduce((a, x) => a + (+x.openBal || 0), 0));
    const rec = vrRecargas(srcs, today), recBy = {}, outBy = {}, inBy = {};
    for (const x of rec) recBy[x.d] = r2((recBy[x.d] || 0) + x.v);
    let spent = 0, back = 0, pre = 0, preN = 0, preFirst = null;
    for (const t of db.txs) {
      if (t.date < start && t.amount < 0 && vrMove(t)) { pre -= t.amount; preN++; if (!preFirst || t.date < preFirst) preFirst = t.date; continue; }
      if (t.date < start || t.date > today || !vrMove(t)) continue;
      if (t.amount < 0) { outBy[t.date] = r2((outBy[t.date] || 0) - t.amount); spent -= t.amount; }
      else { inBy[t.date] = r2((inBy[t.date] || 0) + t.amount); back += t.amount; }
    }
    const days = [], byDay = {}, daily = []; let bal = open, dbal = open;
    for (let d = start; d <= today; d = addDays(d, 1)) {
      const inc = r2((recBy[d] || 0) + (inBy[d] || 0)), out = outBy[d] || 0, o = bal;
      bal = r2(bal + inc - out);
      const x = { d, open: o, inc, out, bal, rec: recBy[d] || 0 }; days.push(x); byDay[d] = x;
      // dia a dia: entra um pedaço fixo por dia (VR ÷ dias do mês); o que não gasta acumula, o que passa fica negativo
      const drip = r2(srcs.reduce((a, s) => a + (d >= s.start && (!s.end || d <= s.end) ? fixedShare(freeMonthly(s), d) : 0), 0));
      const dIn = r2(drip + (inBy[d] || 0)), o2 = dbal;
      dbal = r2(dbal + dIn - out);
      daily.push({ d, open: o2, inc: dIn, out, fix: 0, bal: dbal, mark: d === start && open ? 'ini' : '' });
    }
    // próxima recarga e quanto dá por dia até ela
    const nextOf = d => srcs.map(x => nextPay(x, d)).sort()[0];
    const next = nextOf(today), daysTo = Math.max(1, daysBetween(today, next) - 1);
    const monthly = r2(srcs.reduce((a, x) => a + freeMonthly(x), 0));
    const at = d => (d < start ? open : byDay[d] ? byDay[d].bal : bal);
    const v = { srcs, start, open, rec, pre: r2(pre), preN, preFirst, daily, dayAvail: dbal, recTotal: r2(rec.reduce((a, x) => a + x.v, 0)), spent: r2(spent), back: r2(back), avail: bal, days, next, nextOf, daysTo,
      perDay: bal > 0 ? r2(bal / daysTo) : 0, refDay: r2(monthly / dimOf(today)), monthly, at };
    vbCache = { db, key, v };
    return v;
  }
  // gasto no VR de antes do "começar a contar": pergunta se quer contar desde aquele dia
  async function vrAskFrom(date) {
    const B = vrBalance(); if (!B || date >= B.start) return false;
    const ok = await ask({ title: 'Esse gasto ainda não conta no VR', text: `O VR começa a contar em ${shortDate(B.start)}, e esse gasto é de ${shortDate(date)}. Gastos de antes desse dia ficam de fora, porque já estão dentro do “já tinha” (${fmt(B.open)}).\n\nQuer que o VR comece a contar em ${shortDate(date)}? Os gastos desde esse dia passam a sair do disponível. Depois confira com o saldo do cartão para acertar o “já tinha”.`, ok: `Contar desde ${shortDate(date).slice(0, 5)}`, cancel: 'Deixar como está', icon: 'wallet' });
    if (!ok) return false;
    for (const x of B.srcs) if (x.start > date) x.start = date;
    save(); render(); toast(`O VR agora conta desde ${shortDate(date)}`);
    return true;
  }
  // ----- disponível para gastar (o mesmo dos tijolinhos) -----
  function availableToSpend(scope = 'cash') {
    const today = todayStr(), month = today.slice(0, 7), P = pillarData(month, 'month', scope, 'cat');
    if (scope === 'vr') {
      const B = vrBalance();
      if (B) {
        const series = B.days.filter(x => x.d >= `${month}-01`).map(x => ({ d: x.d, v: x.bal }));
        const avail = r2(P.free - P.used);
        if (series.length) series[series.length - 1].v = avail;
        return { ...P, avail, series: series.length > 1 ? series : [{ d: today, v: avail }, { d: today, v: avail }], daysLeft: B.daysTo, B };
      }
    }
    if (!P.hasIncome) return null;
    const avail = r2(P.free - P.used), series = [];
    for (let d = `${month}-01`; d <= today; d = addDays(d, 1)) series.push({ d, v: r2(P.free - usedUntil(month, scope, +d.slice(8))) });
    if (series.length) series[series.length - 1].v = avail;
    return { ...P, avail, series, daysLeft: dimOf(today) - +today.slice(8) + 1 };
  }
  // ----- composição do cartão principal -----
  const HERO_KEY = STORE_KEY + ':hero';
  function heroScope() { try { return localStorage.getItem(HERO_KEY) || 'cash'; } catch (e) { return 'cash'; } }
  // composição do disponível no VR
  function openVRInfo(A) {
    const B = A.B || vrBalance();
    if (!B) { closeInfo(); return; }
    const rows = [], src = B.srcs[0], vrBank = db.banks.find(isVRbank);
    const toRenda = async () => { closeInfo(); openInc(src); return false; };
    const toList = async () => { closeInfo(); ui.list = { q: '', cat: '', type: 'out', bank: vrBank?.id || '', merchant: null, limit: 80 }; go('lancamentos'); return false; };
    rows.push({ ic: 'wallet', label: 'Já tinha no cartão', value: fmt(B.open), hint: `em ${shortDate(B.start)}, quando o app começou a contar · toque para mudar`, edit: toRenda });
    const lastRec = B.rec.slice(-3).reverse().map(x => `${shortDate(x.d)} ${fmt(x.v)}`).join(' · ');
    rows.push({ ic: 'trend', label: `Recarga${B.rec.length === 1 ? '' : 's'} desde ${shortDate(B.start)}`, value: `+ ${fmt(B.recTotal)}`, hint: `${lastRec || 'nenhuma recarga ainda'} · cai todo dia ${src.payday} · toque para mudar`, edit: toRenda });
    if (B.preN) rows.push({ ic: 'cal', label: `Gastos antes de ${shortDate(B.start)}`, value: 'não contam', hint: `${fmt(B.pre)} em ${B.preN} gasto${B.preN > 1 ? 's' : ''} desde ${shortDate(B.preFirst)}: já estão dentro do “já tinha” · toque para contar desde ${shortDate(B.preFirst).slice(0, 5)}`, edit: async () => { if (await vrAskFrom(B.preFirst)) infoRefresh?.(); return false; } });
    rows.push({ ic: 'cart', label: `Gastos no VR desde ${shortDate(B.start)}`, value: `− ${fmt(B.spent)}`, hint: `${B.back ? `voltou ${fmt(B.back)} de estorno · ` : ''}toque para ver os gastos`, edit: toList });
    rows.push({ ic: 'wallet', label: 'Disponível no VR (no cartão)', value: `${B.avail < 0 ? '−' : ''}${fmt(Math.abs(B.avail))}`, hint: `já tinha + recargas − gastos · próxima recarga em ${shortDate(B.next)}` });
    rows.push({ ic: 'trend', label: 'Dia a dia (para gastar hoje)', value: `${B.dayAvail < 0 ? '−' : ''}${fmt(Math.abs(B.dayAvail))}`, hint: `entra ${fmt(B.refDay)} por dia desde ${shortDate(B.start)} (VR ÷ dias do mês) + já tinha − gastos. O que não gasta acumula; o que passa fica negativo.`, edit: async () => { closeInfo(); openPocket(src.id); return false; } });
    // conferir com o cartão: não muda o saldo, só mostra quanto falta lançar
    const chk = db.vrCheck, diff = chk ? r2(B.at(chk.d) - chk.v) : 0;
    const chkHint = !chk ? 'Digite o saldo que aparece no app do VR: o app mostra quanto falta lançar (não muda nada sozinho)'
      : Math.abs(diff) < 0.01 ? `Conferido em ${shortDate(chk.d)}: bate certinho ✓`
      : diff > 0 ? `Conferido em ${shortDate(chk.d)}: faltam ${fmt(diff)} em gastos para fechar`
      : `Conferido em ${shortDate(chk.d)}: o app está ${fmt(-diff)} abaixo do cartão (gasto lançado a mais, ou o “já tinha” está baixo)`;
    rows.push({ ic: 'ok', label: 'Saldo no cartão (conferir)', value: chk ? fmt(chk.v) : 'Conferir', hint: chkHint, edit: async () => {
      const v = await openDlg({ title: 'Quanto tem no cartão?', text: 'Olhe o saldo no app do VR e digite aqui. O saldo do app não muda: ele só mostra a diferença para você completar com os gastos.', icon: 'wallet', ok: 'Conferir', input: { value: chk ? (+chk.v).toFixed(2).replace('.', ',') : '', mode: 'decimal', placeholder: '0,00', allowEmpty: true } });
      if (typeof v !== 'string') return false;
      if (!v.trim()) { delete db.vrCheck; toast('Conferência apagada'); return true; }
      const n = Parsers.parseAmount(v); if (!isFinite(n)) { toast('Valor inválido'); return false; }
      db.vrCheck = { v: r2(n), d: todayStr() };
      const d2 = r2(B.avail - n);
      toast(Math.abs(d2) < 0.01 ? 'Bate certinho com o cartão' : d2 > 0 ? `Faltam ${fmt(d2)} em gastos para fechar` : `O app está ${fmt(-d2)} abaixo do cartão`);
      return true;
    } });
    infoRefresh = () => { const V = availableToSpend('vr'); if (V) openVRInfo(V); else closeInfo(); };
    renderInfo({
      head: `<span class="tile big" style="background:rgba(var(--accent-rgb),.14);color:var(--lime)">${svg('wallet')}</span><div class="grow"><small>Como o cartão do VR</small><h3>Disponível no VR</h3></div><b class="ih-amt">${fmt(B.avail)}</b>
        <button type="button" class="icon-x" id="info-close" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`,
      rows, actions: [
        ...(chk && diff >= 0.01 ? [{ label: `Lançar ${fmt(diff)} como gastos que faltaram`, fn: async () => {
          const nm = await openDlg({ title: 'Nome do lançamento', text: `Vai sair ${fmt(diff)} do VR em ${shortDate(chk.d)}. Se lembrar dos gastos, prefira lançar um por um.`, icon: 'edit', ok: 'Lançar', input: { value: 'Gastos que faltaram no VR', placeholder: 'Nome' } });
          if (typeof nm !== 'string') return;
          const desc = nm.trim().slice(0, 60) || 'Gastos que faltaram no VR', amount = -diff;
          db.txs.push({ id: uid(), date: chk.d, time: null, amount, desc, cat: guessCat(desc, amount, 'vr'), bank: vrBank?.id || null, method: vrBank?.type || 'vr', source: 'ajuste', adj: true, createdAt: new Date().toISOString() });
          save(); render(); toast('Lançado: agora bate com o cartão'); infoRefresh?.();
        } }] : []),
        ...(chk && diff <= -0.01 ? [{ label: `Somar ${fmt(-diff)} no “já tinha”`, fn: () => {
          src.openBal = r2((+src.openBal || 0) - diff); save(); render(); toast(`“Já tinha” agora é ${fmt(src.openBal)}`); infoRefresh?.();
        } }] : []),
        { label: 'Fechar', cls: 'cta', fn: () => closeInfo() },
      ],
    });
    $('#info-close').onclick = closeInfo;
  }
  function openBalanceInfo() {
    if (!ui.bank && $('#hero').classList.contains('vr')) { const V = availableToSpend('vr'); if (V) return openVRInfo(V); }
    const A = !ui.bank ? availableToSpend() : null;
    const rows = [];
    if (A) {
      const srcs = incomes().filter(x => x.mode !== 'off' && x.type !== 'vr' && x.type !== 'invest' && x.start <= todayStr() && (!x.end || x.end >= todayStr()));
      for (const x of srcs) {
        const parts = [`${fmt(x.monthly)} por mês`];
        if (investPart(x)) parts.push(`− ${fmt(investPart(x))} para investir`);
        for (const bx of x.boxes || []) parts.push(`− ${fmt(boxValue(x, bx))} ${bx.name}`);
        rows.push({ ic: 'wallet', label: x.name, value: `+ ${fmt(freeMonthly(x))}`, hint: parts.join(' ') });
      }
      if (A.extraIn) rows.push({ ic: 'cash', label: 'Entradas avulsas do mês', value: `+ ${fmt(A.extraIn)}`, hint: 'registradas por você · somam inteiras no dia em que entram' });
      for (const f of A.fixed) rows.push({ ic: f.id === 'parc' ? 'card' : 'tag', label: `${f.name} do mês`, value: `− ${fmt(f.v)}`, hint: 'cortadas do que você tem' });
      rows.push({ ic: 'ok', label: 'Livre para consumo no mês', value: fmt(A.free) });
      rows.push({ ic: 'cart', label: 'Consumo do mês até hoje (sem VR)', value: `− ${fmt(A.used)}`, hint: A.bricks.slice(0, 3).map(b => `${b.name} ${fmt(b.v)}`).join(' · ') });
      rows.push({ ic: 'wallet', label: 'Disponível para gastar', value: `${A.avail < 0 ? '−' : ''}${fmt(Math.abs(A.avail))}`, hint: A.avail > 0 ? `${fmt(A.avail / A.daysLeft)} por dia nos ${A.daysLeft} dias que faltam` : 'o livre do mês acabou' });
    }
    // saldo que existe nas contas (sem VR), e o que fica de fora
    const all = active(), vrOnly = ui.bank && ['vr', 'va'].includes(bankById(ui.bank)?.type);
    const banks = db.banks.filter(b => (!ui.bank || b.id === ui.bank) && (vrOnly || !['vr', 'va'].includes(b.type)));
    const ids = new Set(banks.map(b => b.id));
    const inScope = t => !ui.bank || t.bank === ui.bank;
    const initial = r2(banks.reduce((a, b) => a + (+b.initial || 0), 0));
    let auto = 0, inc = 0, out = 0, card = 0, exVR = 0, exInv = 0, exFat = 0;
    for (const t of all) {
      if (!inScope(t)) continue;
      if (!vrOnly && isVRtx(t)) { exVR += t.amount; continue; }
      if (t.cat === 'invest') { exInv += t.amount; continue; }
      if (t.cat === 'fatura' && hasCard()) { exFat += t.amount; continue; }
      if (t.virtual && t.inc) { auto += t.amount; continue; }
      if (t.amount < 0 && bankById(t.bank)?.type === 'credito') { card += t.amount; continue; }
      if (t.amount > 0) inc += t.amount; else out += t.amount;
    }
    const saldo = r2(initial + auto + inc + out + card);
    const sg = v => `${v < 0 ? '− ' : '+ '}${fmt(Math.abs(v))}`;
    rows.push({ ic: 'bank', label: A ? 'Saldo nas contas (sem VR)' : (vrOnly ? 'Saldo do vale' : 'Saldo em conta'), value: `${saldo < 0 ? '−' : ''}${fmt(Math.abs(saldo))}`, hint: 'o dinheiro que existe nas contas, somando tudo desde o começo' });
    rows.push({ ic: 'cash', label: 'Saldos iniciais', value: sg(initial) });
    if (auto) rows.push({ ic: 'wallet', label: 'Renda automática (salário dia a dia)', value: sg(auto) });
    rows.push({ ic: 'trend', label: 'Outras entradas', value: sg(r2(inc)) });
    rows.push({ ic: 'cart', label: 'Gastos em conta, Pix, débito e dinheiro', value: sg(r2(out)) });
    if (card) rows.push({ ic: 'card', label: 'Compras no cartão de crédito', value: sg(r2(card)), hint: 'contam no dia da compra' });
    const outside = [exVR && `VR/VA ${fmt(Math.abs(exVR))}`, exInv && `investimentos ${fmt(Math.abs(exInv))}`, exFat && `pagamentos de fatura ${fmt(Math.abs(exFat))}`].filter(Boolean);
    if (outside.length) rows.push({ ic: 'dots', label: 'Fica de fora', value: outside.join(' · '), muted: true, hint: 'o VR tem conta própria; investir e pagar fatura só trocam o dinheiro de lugar' });
    infoRefresh = null;
    renderInfo({
      head: `<span class="tile big" style="background:rgba(var(--accent-rgb),.14);color:var(--lime)">${svg('wallet')}</span><div class="grow"><small>Composição</small><h3>${A ? 'Disponível para gastar' : 'Saldo em conta'}</h3></div><b class="ih-amt">${fmt(A ? A.avail : saldo)}</b>
        <button type="button" class="icon-x" id="info-close" aria-label="Fechar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`,
      rows,
      actions: A ? [{ label: 'Ver os tijolinhos', cls: 'cta', fn: () => { closeInfo(); $('#pillar-card').scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, { label: 'Fechar', fn: () => closeInfo() }] : [{ label: 'Fechar', cls: 'cta', fn: () => closeInfo() }],
    });
    $('#info-close').onclick = closeInfo;
  }
  $('#hero').addEventListener('click', e => {
    const hs = e.target.closest('[data-hs]');
    if (hs) { try { localStorage.setItem(HERO_KEY, hs.dataset.hs); } catch (er) {} renderDashboard(true); return; }
    if (e.target.closest('[data-herogo], #hero-scope')) return; openBalanceInfo();
  });
  $$('[data-herogo]').forEach(el => el.addEventListener('click', () => { ui.list = { q: '', cat: '', type: el.dataset.herogo, bank: ui.bank || '', merchant: null, limit: 80 }; go('lancamentos'); }));
  syncFieldBtns();
  // topo: ao rolar, ganha fundo sólido para o título não ficar por cima do conteúdo
  { const topEl = $('.top'), onSc = () => topEl.classList.toggle('scrolled', scrollY > 6); addEventListener('scroll', onSc, { passive: true }); onSc(); }

  /* =================== janelas de confirmação =================== */
  let dlgDone = null;
  function openDlg({ title, text = '', ok = 'OK', cancel = 'Cancelar', danger = false, icon = danger ? 'trash' : 'ok', input = null }) {
    if (dlgDone) dlgDone(null);
    $('#dlg-title').textContent = title;
    $('#dlg-text').textContent = text;
    $('#dlg-text').classList.toggle('hidden', !text);
    $('#dlg-ic').innerHTML = svg(icon);
    $('#dlg-ic').className = 'dlg-ic' + (danger ? ' danger' : '');
    $('#dlg-ok').textContent = ok;
    $('#dlg-ok').classList.toggle('danger-cta', danger);
    $('#dlg-cancel').textContent = cancel;
    const inp = $('#dlg-input');
    inp.classList.toggle('hidden', !input);
    if (input) {
      inp.type = input.type || 'text'; inp.value = input.value || ''; inp.placeholder = input.placeholder || '';
      inp.setAttribute('inputmode', input.mode || 'text');
      inp.dataset.empty = input.allowEmpty ? '1' : '';
    }
    $('#dlg').classList.remove('hidden'); $('#dlg-backdrop').classList.remove('hidden');
    if (input) setTimeout(() => { inp.focus(); inp.select(); }, 80);
    return new Promise(res => { dlgDone = v => { dlgDone = null; $('#dlg').classList.add('hidden'); $('#dlg-backdrop').classList.add('hidden'); res(v); }; });
  }
  const ask = opts => openDlg(opts).then(v => v === true);
  const askText = opts => openDlg({ icon: 'edit', ...opts, input: opts.input || {} }).then(v => (typeof v === 'string' && v.trim()) ? v.trim() : null);
  $('#dlg').addEventListener('submit', e => {
    e.preventDefault();
    if (!dlgDone) return;
    const inp = $('#dlg-input');
    if (!inp.classList.contains('hidden')) { if (!inp.value.trim() && !inp.dataset.empty) { inp.focus(); return; } dlgDone(inp.value); }
    else dlgDone(true);
  });
  $('#dlg-cancel').addEventListener('click', () => dlgDone && dlgDone(null));
  $('#dlg-backdrop').addEventListener('click', () => dlgDone && dlgDone(null));

  /* =================== aviso =================== */
  let toastT;
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.remove('hidden');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.add('hidden'), Math.max(2800, String(msg).length * 55));
  }

  if ('serviceWorker' in navigator && location.protocol === 'https:' && !window.Android) navigator.serviceWorker.register('sw.js').catch(() => {});
  if (document.fonts?.ready) document.fonts.ready.then(() => { if (ui.view === 'panorama' && db.txs.length) renderDashboard(true); });
  applyTheme();
  go('panorama');
  { const m = bootMode(); if (m) showAuth(m); }
  $('#ac-ms').classList.toggle('hidden', !(CLOUD?.microsoft && !window.Android));
  $('#ac-google').classList.toggle('hidden', !!(window.Android && !window.Android.googleSignIn));
  if (CLOUD) cloudInit().catch(() => {});
  // computador: a rodinha do mouse desliza as fileiras que andam para o lado (filtros, categorias, contas)
  document.addEventListener('wheel', ev => {
    if (ev.ctrlKey || Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return;
    for (let el = ev.target; el && el !== document.body; el = el.parentElement) {
      if (el.scrollWidth > el.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(el).overflowX) && el.scrollHeight <= el.clientHeight + 2) {
        const max = el.scrollWidth - el.clientWidth;
        if ((ev.deltaY > 0 && el.scrollLeft >= max - 1) || (ev.deltaY < 0 && el.scrollLeft <= 0)) return;
        el.scrollLeft += ev.deltaY; ev.preventDefault(); return;
      }
    }
  }, { passive: false });
  setTimeout(() => window.appNotifs(), 900);
  loadWalls();
  setTimeout(() => runAutoBackup(false), 1200);
  // iPhone: aviso para instalar na Tela de Início (só no Safari, fora do app instalado)
  try {
    if (IS_IOS && !IS_STANDALONE && !window.Android && localStorage.getItem(STORE_KEY + ':iosHint') !== 'off') $('#ios-install').classList.remove('hidden');
  } catch (e) { /* */ }
  $('#ios-install-x').addEventListener('click', () => { $('#ios-install').classList.add('hidden'); try { localStorage.setItem(STORE_KEY + ':iosHint', 'off'); } catch (e) { /* */ } });
  // iPhone: deixa o gerador de planilhas pronto, para o “Exportar” abrir o compartilhar sem atraso
  if (IS_IOS) setTimeout(() => Parsers.loadXLSX().catch(() => {}), 2500);
})();
