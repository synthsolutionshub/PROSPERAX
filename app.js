const LOGO_URL = "https://raw.githubusercontent.com/synthsolutionshub/PROSPERAX/principal/ativos/logo-perfil.jpg";

const sections=[
 {label:"VISÃO GERAL",items:[["home","⌂","Visão geral"],["mentoria","✦","MENTORIA IA HOT"]]},
 {label:"ECOSSISTEMA",items:[["lab","▧","PROSPERA LAB"],["ia","✳","PROSPERA IA"],["academia","▣","ACADEMIA"],["store","◈","PROSPERA STORE"],["club","◎","PROSPERA CLUB"]]},
 {label:"CONTA",items:[["profile","◉","Meu perfil"],["security","⌑","Segurança"],["support","◌","Suporte"]]}
];

const titles={
 home:"Visão geral",
 mentoria:"MENTORIA IA HOT",
 lab:"PROSPERA LAB",
 ia:"PROSPERA IA",
 academia:"ACADEMIA",
 store:"PROSPERA STORE",
 club:"PROSPERA CLUB",
 profile:"Meu perfil",
 security:"Segurança",
 support:"Suporte",
 admin:"Administração"
};

let current="home", tab="Todos";

const nav=document.getElementById("nav");
const content=document.getElementById("content");

function buildNav(){
 nav.innerHTML=sections.map(s=>
  `<div class="group">${s.label}</div>`+
  s.items.map(i=>
   `<button data-page="${i[0]}" class="${current===i[0]?'active':''}">
    <span class="ico">${i[1]}</span>${i[2]}
   </button>`
  ).join("")
 ).join("");

 nav.querySelectorAll("button").forEach(b=>
  b.onclick=()=>go(b.dataset.page)
 );
}

function go(p){
 current=p;
 tab="Todos";
 document.getElementById("crumb").textContent=titles[p]||p;
 buildNav();
 render();
 document.getElementById("sidebar").classList.remove("open");
}

function head(kicker,title,desc,action=""){
 return `<div class="page-head">
  <div>
   <div class="eyebrow">${kicker}</div>
   <h1>${title}</h1>
   <p>${desc}</p>
  </div>
  ${action?`<button class="btn primary" onclick="toast('${action}')">＋ ${action}</button>`:""}
 </div>`;
}

function stat(label,value,foot,ico){
 return `<div class="card">
  <span class="stat-icon">${ico}</span>
  <div class="stat-label">${label}</div>
  <div class="stat-value">${value}</div>
  <div class="stat-foot">${foot}</div>
 </div>`;
}

function modules(){
 return `<div class="grid module-grid">
 ${[
  ["lab","▧","PROSPERA LAB","Biblioteca de prompts gratuitos e exclusivos."],
  ["ia","✳","PROSPERA IA","Ferramentas inteligentes em planejamento."],
  ["academia","▣","ACADEMIA","Videoaulas organizadas por conteúdo."],
  ["store","◈","PROSPERA STORE","Produtos e materiais digitais."],
  ["club","◎","PROSPERA CLUB","Comunidade, grupos e networking."],
  ["mentoria","✦","MENTORIA IA HOT","Sua jornada principal de aprendizagem."]
 ].map(m=>`
  <div class="card module" onclick="go('${m[0]}')">
   <span class="arrow">↗</span>
   <div class="module-ico">${m[1]}</div>
   <h3>${m[2]}</h3>
   <p>${m[3]}</p>
  </div>
 `).join("")}
 </div>`;
}

function home(){
 return `${head(
  "PAINEL DO MEMBRO",
  "Bem-vindo ao PROSPERA X",
  "Seu ambiente de conhecimento, ferramentas e conexões."
 )}
 <div class="hero">
  <div>
   <div class="eyebrow">SUA JORNADA COMEÇA AQUI</div>
   <h2>MENTORIA IA HOT</h2>
   <p>Aprenda, coloque em prática e avance com acesso a um ecossistema integrado de conteúdos, ferramentas e comunidade.</p>
   <button class="btn primary" onclick="go('mentoria')">ACESSAR MENTORIA ↗</button>
  </div>
  <div class="hero-mark">PX</div>
 </div>

 <div class="grid stats">
  ${stat("MÓDULOS DISPONÍVEIS","05","Ecossistema integrado","◈")}
  ${stat("CONTEÚDOS","128","Itens demonstrativos","▤")}
  ${stat("COMUNIDADE","246","Membros fictícios","◎")}
  ${stat("NOVIDADES","08","Atualizações de exemplo","✦")}
 </div>

 <div class="section-title">Explore o ecossistema</div>
 ${modules()}

 <div class="grid two-col" style="margin-top:16px">
  <div class="card">
   <div class="section-title" style="margin-top:0">Continue aprendendo</div>
   <div class="list-row">
    <div class="avatar">IA</div>
    <div>
     <b>Fundamentos de Inteligência Artificial</b>
     <small>ACADEMIA · Aula demonstrativa</small>
    </div>
    <span class="pill orange push">CONTINUAR</span>
   </div>
   <div class="list-row">
    <div class="avatar">P</div>
    <div>
     <b>Prompts para produtividade</b>
     <small>PROSPERA LAB · Biblioteca</small>
    </div>
    <span class="pill push">ABRIR</span>
   </div>
  </div>

  <div class="card">
   <div class="section-title" style="margin-top:0">Comunicados recentes</div>
   <div class="list-row">
    <div>
     <b>Boas-vindas ao PROSPERA X</b>
     <small>Comunicado oficial · Hoje</small>
    </div>
    <span class="pill orange push">NOVO</span>
   </div>
   <div class="list-row">
    <div>
     <b>Novos materiais disponíveis</b>
     <small>PROSPERA STORE · Ontem</small>
    </div>
   </div>
  </div>
 </div>`;
}

function mentoria(){
 return `${head(
  "PRODUTO PRINCIPAL",
  "MENTORIA IA HOT",
  "Sua área central de aprendizagem e desenvolvimento."
 )}
 <div class="hero">
  <div>
   <div class="eyebrow">ACESSO DO ALUNO</div>
   <h2>Transforme conhecimento em ação.</h2>
   <p>Uma experiência de mentoria conectada a ferramentas, conteúdos, materiais e comunidade.</p>
   <button class="btn primary" onclick="go('academia')">VER CONTEÚDOS ↗</button>
  </div>
  <div class="hero-mark">HOT</div>
 </div>
 <div class="section-title">Benefícios do ecossistema</div>
 ${modules()}
 <div class="notice">Área demonstrativa. A área interna completa da mentoria será desenvolvida em etapa posterior.</div>`;
}

function lab(){
 const prompts=[
  ["Criador de conteúdo estratégico","GRATUITO","Marketing"],
  ["Análise de público e persona","EXCLUSIVO","Marketing"],
  ["Planejamento de negócios","GRATUITO","Negócios"],
  ["Copywriting de alta conversão","EXCLUSIVO","Marketing"],
  ["Organizador de produtividade","GRATUITO","Produtividade"],
  ["Estratégia de posicionamento","EXCLUSIVO","Negócios"]
 ];

 return `${head(
  "BIBLIOTECA INTELIGENTE",
  "PROSPERA LAB",
  "Encontre prompts para acelerar tarefas e criar com IA."
 )}
 <div class="tabs">
 ${["Todos","Gratuitos","Exclusivos","Marketing","Negócios","Produtividade"].map(x=>
  `<button class="${tab===x?'active':''}" onclick="setTab('${x}')">${x}</button>`
 ).join("")}
 </div>

 <div class="grid product-grid">
 ${prompts.filter(x=>
  tab==="Todos" ||
  (tab==="Gratuitos"&&x[1]==="GRATUITO") ||
  (tab==="Exclusivos"&&x[1]==="EXCLUSIVO") ||
  x[2]===tab
 ).map((x,i)=>`
  <div class="card product-card">
   <div class="product-cover">PROMPT 0${i+1}</div>
   <span class="pill ${x[1]==="EXCLUSIVO"?"orange":"green"}">${x[1]}</span>
   <h3>${x[0]}</h3>
   <p>Prompt estruturado com instruções e contexto para utilizar na sua ferramenta de IA.</p>
   <button class="btn" onclick="toast('Prévia do prompt aberta')">VER PROMPT →</button>
  </div>
 `).join("")}
 </div>

 <div class="notice">Os prompts exclusivos representam conteúdos sujeitos à autorização MENTORIA IA HOT. Esta prévia não valida permissões reais.</div>`;
}

function ia(){
 return `${head(
  "FERRAMENTAS INTELIGENTES",
  "PROSPERA IA",
  "Central visual das experiências de inteligência artificial planejadas."
 )}
 <div class="notice">PROSPERA IA está em fase de definição. As ferramentas abaixo são prévias de interface, sem conexão com provedores de IA.</div>

 <div class="grid module-grid">
 ${[
  ["✳","ASSISTENTE IA","Converse e organize ideias."],
  ["▧","CRIADOR VISUAL","Conceitos e direção criativa."],
  ["✎","CRIADOR DE TEXTOS","Rascunhos e comunicação."],
  ["▣","ESTÚDIO DE CONTEÚDO","Planejamento de conteúdo."],
  ["⌕","ANALISTA IA","Análise de informações."],
  ["⚙","AUTOMAÇÕES","Fluxos e tarefas planejadas."]
 ].map(x=>`
  <div class="card module" onclick="toast('Ferramenta demonstrativa — integração pendente')">
   <div class="module-ico">${x[0]}</div>
   <h3>${x[1]}</h3>
   <p>${x[2]}</p>
   <span class="pill orange">EM PLANEJAMENTO</span>
  </div>
 `).join("")}
 </div>`;
}

function academia(){
 return `${head(
  "CONTEÚDOS E VIDEOAULAS",
  "ACADEMIA",
  "Acesse aulas organizadas em cursos e módulos."
 )}
 <div class="grid two-col">
  <div class="card">
   <div class="eyebrow">CURSO EM DESTAQUE</div>
   <h2 style="font:800 22px Manrope">Começando com Inteligência Artificial</h2>
   <p style="color:#999;font-size:12px">Introdução prática aos conceitos e ferramentas de IA.</p>
   <div class="video-box">▶</div>
   <div class="settings-row">
    <div>
     <b>Aula 01 — Introdução</b>
     <small>Vídeo demonstrativo · 12 min</small>
    </div>
    <span class="pill green">SELECIONADA</span>
   </div>
   <button class="btn primary" onclick="toast('Player demonstrativo')">REPRODUZIR AULA</button>
  </div>

  <div class="card">
   <div class="section-title" style="margin-top:0">Conteúdo do curso</div>
   ${[
    "Módulo 01 — Fundamentos",
    "Aula 01 — Introdução à IA",
    "Aula 02 — Como escrever prompts",
    "Módulo 02 — Aplicações",
    "Aula 03 — IA no dia a dia",
    "Aula 04 — Próximos passos"
   ].map((x,i)=>`
    <div class="list-row">
     <span class="pill">${i<2?"MÓDULO":"AULA"}</span>
     <div>
      <b>${x}</b>
      <small>Conteúdo de demonstração</small>
     </div>
     <span class="push">›</span>
    </div>
   `).join("")}
  </div>
 </div>`;
}

function store(){
 const products=[
  ["Guia de prompts essenciais","E-books"],
  ["Pack de modelos profissionais","Modelos"],
  ["Biblioteca de produtividade","Ferramentas"],
  ["Coleção de prompts avançados","Prompts"],
  ["Manual de conteúdo digital","E-books"],
  ["Kit de planejamento","Modelos"]
 ];

 return `${head(
  "VITRINE DIGITAL",
  "PROSPERA STORE",
  "Produtos, materiais e recursos disponíveis no ecossistema."
 )}
 <div class="tabs">
 ${["Todos","E-books","Prompts","Ferramentas","Modelos"].map(x=>
  `<button class="${tab===x?'active':''}" onclick="setTab('${x}')">${x}</button>`
 ).join("")}
 </div>

 <div class="grid product-grid">
 ${products.filter(x=>tab==="Todos"||tab===x[1]).map((x,i)=>`
  <div class="card product-card">
   <div class="product-cover">PX / 0${i+1}</div>
   <span class="pill">${x[1]}</span>
   <h3>${x[0]}</h3>
   <p>Material digital de demonstração. Visualização online prevista.</p>
   <button class="btn" onclick="toast('Detalhes demonstrativos do produto')">VER PRODUTO →</button>
  </div>
 `).join("")}
 </div>`;
}

function club(){
 return `${head(
  "COMUNIDADE PRIVADA",
  "PROSPERA CLUB",
  "Conecte-se, compartilhe experiências e participe da comunidade."
 )}
 <div class="tabs">
 ${["Feed","Grupos","Mensagens","Comunicados","Membros","WhatsApp"].map(x=>
  `<button class="${tab===x?'active':''}" onclick="setTab('${x}')">${x}</button>`
 ).join("")}
 </div>

 ${tab==="Feed"||tab==="Todos"?`
 <div class="grid two-col">
  <div>
   <div class="card feed-post">
    <div class="feed-meta">
     <div class="avatar">MC</div>
     <div>
      <b>Mariana Costa</b>
      <small> · Grupo Empreendedorismo · há 2 h</small>
     </div>
     <span class="pill push">DESTAQUE</span>
    </div>
    <p>Compartilhando um aprendizado importante: consistência e clareza de objetivos fazem diferença na construção de qualquer projeto. 🚀</p>
    <div class="feed-actions">
     <span>♡ 24 reações</span>
     <span>◌ 8 comentários</span>
     <span>↗ Compartilhar</span>
    </div>
   </div>

   <div class="card feed-post">
    <div class="feed-meta">
     <div class="avatar">RL</div>
     <div>
      <b>Rafael Lima</b>
      <small> · Comunidade · ontem</small>
     </div>
    </div>
    <p>Alguém já testou uma rotina semanal para organizar produção de conteúdo? Estou reunindo ideias para melhorar meu processo.</p>
    <div class="feed-actions">
     <span>♡ 12 reações</span>
     <span>◌ 4 comentários</span>
    </div>
   </div>
  </div>

  <div class="card">
   <div class="section-title" style="margin-top:0">Grupos em destaque</div>
   ${["Empreendedorismo","Marketing e Vendas","Inteligência Artificial","Produtividade"].map(x=>`
    <div class="list-row">
     <div class="avatar">#</div>
     <div>
      <b>${x}</b>
      <small>Grupo da comunidade</small>
     </div>
     <span class="pill push">VER</span>
    </div>
   `).join("")}
   <button class="btn" style="margin-top:12px" onclick="setTab('Grupos')">EXPLORAR GRUPOS</button>
  </div>
 </div>
 `:clubTab(tab)}`;
}

function clubTab(t){
 let data={
  Grupos:[
   "Empreendedorismo",
   "Marketing e Vendas",
   "Inteligência Artificial",
   "Produtividade"
  ],
  Mensagens:[
   "Conversa demonstrativa — Mariana",
   "Conversa demonstrativa — Rafael"
  ],
  Comunicados:[
   "Boas-vindas ao PROSPERA CLUB",
   "Orientações da comunidade",
   "Novos conteúdos disponíveis"
  ],
  Membros:[
   "Mariana Costa · Marketing",
   "Rafael Lima · Empreendedor",
   "Camila Souza · Designer",
   "Lucas Mendes · Tecnologia"
  ],
  WhatsApp:[
   "Grupo oficial da comunidade",
   "Orientações de participação"
  ]
 };

 return `<div class="card">
  <div class="section-title" style="margin-top:0">${t}</div>
  ${(data[t]||[]).map(x=>`
   <div class="list-row">
    <div class="avatar">${x[0]}</div>
    <div>
     <b>${x}</b>
     <small>${t==="Membros"?"Perfil demonstrativo":"Informações de exemplo"}</small>
    </div>
    <button class="btn push" onclick="toast('Ação demonstrativa')">${t==="WhatsApp"?"ABRIR":"ACESSAR"}</button>
   </div>
  `).join("")}
  <div class="notice">Esta área é uma prévia navegável. Mensagens, grupos, solicitações, conexões e WhatsApp não estão conectados a serviços reais.</div>
 </div>`;
}

function profile(){
 return `${head(
  "CONTA DO MEMBRO",
  "Meu perfil",
  "Informações e preferências da sua conta."
 )}
 <div class="grid two-col">
  <div class="card">
   <div class="feed-meta">
    <img src="${LOGO_URL}" alt="Prosperidade Cursos" class="avatar" style="width:55px;height:55px">
    <div>
     <b style="font-size:15px">Administrador de demonstração</b>
     <small> Membro desde dezembro de 2026</small>
    </div>
   </div>

   ${[
    "Nome de exibição",
    "E-mail",
    "WhatsApp",
    "Apresentação",
    "Profissão",
    "Interesses"
   ].map(x=>`
    <div class="settings-row">
     <div>
      <b>${x}</b>
      <small>Informação demonstrativa</small>
     </div>
     <span>✎</span>
    </div>
   `).join("")}

   <button class="btn primary" onclick="toast('Edição demonstrativa')">EDITAR PERFIL</button>
  </div>

  <div class="card">
   <div class="section-title" style="margin-top:0">Preferências</div>
   ${[
    "Privacidade do perfil",
    "Notificações",
    "Visibilidade no diretório",
    "Preferências de comunicação"
   ].map(x=>`
    <div class="settings-row">
     <div>
      <b>${x}</b>
      <small>Configuração demonstrativa</small>
     </div>
     <div class="switch on"></div>
    </div>
   `).join("")}
  </div>
 </div>`;
}

function security(){
 return `${head(
  "PROTEÇÃO DA CONTA",
  "Segurança",
  "Controles previstos para proteger o acesso à plataforma."
 )}
 <div class="card">
 ${[
  "Alterar senha",
  "Dispositivos conectados",
  "Histórico de acessos",
  "Encerrar outras sessões",
  "Privacidade e dados"
 ].map(x=>`
  <div class="settings-row">
   <div>
    <b>${x}</b>
    <small>Recurso previsto na versão completa</small>
   </div>
   <button class="btn" onclick="toast('Configuração demonstrativa')">GERENCIAR</button>
  </div>
 `).join("")}
 </div>
 <div class="notice">Não insira senhas ou dados pessoais reais nesta prévia.</div>`;
}

function support(){
 return `${head(
  "CENTRAL DE AJUDA",
  "Suporte",
  "Precisa de ajuda? Fale com nossa equipe pelo canal oficial."
 )}
 <div class="card" style="max-width:650px;margin:auto;text-align:center;padding:35px">
  <div class="module-ico" style="font-size:38px">◌</div>
  <h2 style="font:800 23px Manrope">Como podemos ajudar?</h2>
  <p style="font-size:12px;color:#999;line-height:1.7">O atendimento do PROSPERA CLUB será realizado pelo WhatsApp. O número oficial será configurado pela administração.</p>
  <button class="btn primary" onclick="toast('Número oficial ainda não configurado')">◉ FALAR PELO WHATSAPP</button>
  <div class="notice">Botão demonstrativo — não abre atendimento real.</div>
 </div>`;
}

function admin(){
 return `${head(
  "PAINEL DE CONTROLE",
  "Administração",
  "Visão geral dos recursos administrativos planejados."
 )}
 <div class="grid stats">
  ${stat("MEMBROS","246","Cadastros fictícios","◎")}
  ${stat("ACESSOS ATIVOS","218","Status de exemplo","◉")}
  ${stat("CONTEÚDOS","128","Em todos os módulos","▤")}
  ${stat("ALERTAS","03","Eventos demonstrativos","⚑")}
 </div>

 <div class="section-title">Áreas administrativas</div>

 <div class="grid module-grid">
 ${[
  ["Membros e acessos","Cadastro, status e convites."],
  ["Permissões","Acesso individual por módulo."],
  ["PROSPERA LAB","Prompts, categorias e bibliotecas."],
  ["PROSPERA IA","Ferramentas e integrações planejadas."],
  ["ACADEMIA","Cursos, módulos, vídeos e materiais."],
  ["PROSPERA STORE","Produtos, arquivos e vitrine."],
  ["PROSPERA CLUB","Feed, grupos, membros e moderação."],
  ["Comunicados","Avisos, públicos e confirmações."],
  ["Segurança","Sessões, auditoria e proteção."],
  ["Configurações","Identidade, suporte e preferências."]
 ].map(x=>`
  <div class="card module" onclick="toast('Painel ${x[0]} — prévia de interface')">
   <div class="module-ico">⚙</div>
   <h3>${x[0]}</h3>
   <p>${x[1]}</p>
   <span class="pill">ABRIR PAINEL →</span>
  </div>
 `).join("")}
 </div>

 <div class="section-title">Membros recentes</div>

 <div class="card table-wrap">
  <table class="table">
   <thead>
    <tr>
     <th>MEMBRO</th>
     <th>PRODUTO</th>
     <th>STATUS</th>
     <th>CADASTRO</th>
    </tr>
   </thead>
   <tbody>
   ${[
    ["Mariana Costa","MENTORIA IA HOT","Ativo","04/12/2026"],
    ["Rafael Lima","MENTORIA IA HOT","Ativo","03/12/2026"],
    ["Camila Souza","MENTORIA IA HOT","Pendente","02/12/2026"]
   ].map(x=>`
    <tr>
     ${x.map((v,i)=>`
      <td>${i===2?
       `<span class="pill ${v==="Ativo"?"green":"orange"}">${v}</span>`:
       v}
      </td>
     `).join("")}
    </tr>
   `).join("")}
   </tbody>
  </table>
 </div>

 <div class="notice">Painéis administrativos completos, permissões efetivas e operações de gestão exigem backend. Aqui, os cartões são atalhos demonstrativos.</div>`;
}

function render(){
 const pages={
  home,
  mentoria,
  lab,
  ia,
  academia,
  store,
  club,
  profile,
  security,
  support,
  admin
 };

 content.innerHTML=(pages[current]||home)();

 content.querySelectorAll(".tabs button").forEach(b=>
  b.classList.toggle("active",b.textContent===tab)
 );
}

function setTab(t){
 tab=t;
 render();
}

function toast(t){
 const el=document.getElementById("toast");
 el.textContent=t;
 el.classList.add("show");
 setTimeout(()=>el.classList.remove("show"),2300);
}

window.go=go;
window.setTab=setTab;
window.toast=toast;

document.getElementById("menuBtn").onclick=()=>
 document.getElementById("sidebar").classList.toggle("open");

document.querySelector(".admin-toggle").onclick=()=>
 go("admin");

buildNav();
render();
