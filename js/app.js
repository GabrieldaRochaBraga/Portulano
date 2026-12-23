const app = document.getElementById("app");
const dados = window.FABRICANTES || [];

// Para criar uma nova aba, adicione uma linha aqui e o campo nos dados.
const ABAS = {
  modelos:   { titulo: "Modelos",   colunas: { nome: "Modelo", categoria: "Categoria", lancamento: "Lançamento", motorizacao: "Motorização" } },
  fabricas:  { titulo: "Fábricas",  colunas: { nome: "Fábrica", cidade: "Cidade", pais: "País", producao: "O que produz" } },
  diretoria: { titulo: "Diretoria", colunas: { nome: "Nome", cargo: "Cargo", desde: "No cargo desde" } },
  balancos:  { titulo: "Balanços",  colunas: { ano: "Ano", moeda: "Moeda", receita: "Receita", lucroLiquido: "Lucro líquido", veiculosVendidos: "Veículos vendidos" } }
};

const esc = v => String(v ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const normal = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function logo(f) {
  const sigla = esc(f.nome.slice(0, 2));
  return f.logo
    ? `<span class="logo" data-sigla="${sigla}"><img src="${esc(f.logo)}" alt="" onerror="this.parentNode.textContent=this.parentNode.dataset.sigla"></span>`
    : `<span class="logo">${sigla}</span>`;
}

function inicio() {
  const total = k => dados.reduce((s, f) => s + (f[k]?.length || 0), 0);
  const numeros = [["Fabricantes", dados.length], ["Modelos", total("modelos")], ["Fábricas", total("fabricas")]];
  app.innerHTML = `
    <section class="placa">
      <h1>O mercado automotivo mundial, organizado</h1>
      <p>Fabricantes, modelos, fábricas, diretorias e resultados financeiros em um só lugar.</p>
      <a class="botao" href="#/fabricantes">Ver fabricantes</a>
    </section>
    <dl class="numeros">${numeros.map(([t, n]) => `<div><dd>${n}</dd><dt>${t} no catálogo</dt></div>`).join("")}</dl>`;
}

function listar() {
  app.innerHTML = `<h1>Fabricantes</h1>
    <input type="search" id="busca" placeholder="Buscar por nome ou país" aria-label="Buscar fabricante">
    <ul class="grade" id="lista"></ul>`;
  const busca = document.getElementById("busca");
  const desenhar = () => {
    const termo = normal(busca.value.trim());
    document.getElementById("lista").innerHTML = dados
      .filter(f => normal(`${f.nome} ${f.pais || ""}`).includes(termo))
      .sort((a, b) => a.nome.localeCompare(b.nome))
      .map(f => `<li><a class="cartao" href="#/fabricantes/${esc(f.id)}">${logo(f)}<strong>${esc(f.nome)}</strong><small>${esc(f.pais)}</small></a></li>`)
      .join("") || `<li class="vazio">Nenhuma fabricante encontrada. Tente outro nome ou país.</li>`;
  };
  busca.addEventListener("input", desenhar);
  desenhar();
}

function detalhar(f, aba) {
  const { titulo, colunas } = ABAS[aba];
  const itens = [...(f[aba] || [])];
  if (aba === "balancos") itens.sort((a, b) => b.ano - a.ano);
  const fonte = url => /^https?:\/\//.test(url) ? `<a href="${esc(url)}" target="_blank" rel="noopener">Abrir</a>` : "";
  const tabela = itens.length
    ? `<div class="rolagem"><table>
        <thead><tr>${Object.values(colunas).map(c => `<th>${c}</th>`).join("")}<th>Fonte</th></tr></thead>
        <tbody>${itens.map(i => `<tr>${Object.keys(colunas).map(k => `<td>${esc(i[k])}</td>`).join("")}<td>${fonte(i.fonte)}</td></tr>`).join("")}</tbody>
      </table></div>`
    : `<p class="vazio">Ainda não há dados em ${titulo}. Preencha em data/fabricantes.js.</p>`;
  app.innerHTML = `
    <a href="#/fabricantes">Voltar para fabricantes</a>
    <div class="cabecalho">${logo(f)}<div><h1>${esc(f.nome)}</h1>
      <p>${esc(f.pais)}${f.fundacao ? `, fundada em ${esc(f.fundacao)}` : ""}</p></div></div>
    <nav class="abas">${Object.entries(ABAS).map(([k, a]) => `<a href="#/fabricantes/${esc(f.id)}/${k}" ${k === aba ? 'aria-current="page"' : ""}>${a.titulo} (${f[k]?.length || 0})</a>`).join("")}</nav>
    ${tabela}`;
}

function rota() {
  const [secao, id, aba] = location.hash.replace(/^#\/?/, "").split("/");
  const f = dados.find(x => x.id === id);
  if (secao !== "fabricantes") inicio();
  else if (!f) listar();
  else detalhar(f, Object.hasOwn(ABAS, aba) ? aba : "modelos");
  document.querySelectorAll("[data-nav]").forEach(a =>
    a.toggleAttribute("aria-current", a.dataset.nav === (secao === "fabricantes" ? "fabricantes" : "inicio")));
  document.title = (f ? `${f.nome} | ` : "") + "Atlas Automotivo";
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", rota);
rota();
