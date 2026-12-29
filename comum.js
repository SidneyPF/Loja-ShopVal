// ===== PREENCHA AQUI =====
const NEXT_PUBLIC_SUPABASE_URL="https://tskzumxnwlgnyaakhkjl.supabase.co";
const NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="sb_publishable_1_qMoO9W--gDDUSdzXlWVA_8xl2RO6y"; // nunca a chave "secret"
const WHATSAPP = "5513996287794";         // 55 + DDD + número
// =========================
const db = supabase.createClient(URL_SUPABASE, CHAVE);
const $ = id => document.getElementById(id);
const avisar = t => $("aviso").textContent = t;
const reais = v => Number(v).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
// impede que um texto digitado vire código na página
const limpar = t => String(t ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const cartao = (p, acoes) => `<article>
  <img src="${limpar(p.foto)}" alt="${limpar(p.nome)}" loading="lazy">
  <div class="info"><strong>${limpar(p.nome)}</strong>
  <span>${limpar(p.categoria)}, tamanho ${limpar(p.tamanho)}</span>
  <small>${limpar(p.descricao)}</small>
  <span class="preco">${reais(p.preco)}</span>${acoes}</div></article>`;
