# Brainstorm — Site de marca pessoal / consultoria (cre8code)

> Estado da sessão de brainstorm. Lente ativa: **Especificação de projeto de desenvolvimento** (com peso em posicionamento, arquitetura de informação, direção visual e SEO — não em arquitetura de sistema, que aqui é trivial).
> Data da consolidação: 2026-12-15.

---

## 1. Problema resolvido

Substituir o site atual (app Flutter compilada — anti-SEO, sem conteúdo) por uma **página de venda de consultoria bilíngue**, com cara de marca, que posiciona o João como especialista em **Segurança/SecOps, escalabilidade, cloud/IaC, pipelines e redução de custo com IA** — usando a trajetória PJ como prova — e conduz o visitante ao **contato (WhatsApp)**.

**Reframing central (guia todas as decisões):** o site **não é um currículo bonito**, é uma **página de venda**. O histórico de 8 anos (Estech, Bookers, Stratesys…) não é o produto — é a *prova de bagagem* que sustenta a oferta. A espinha é **resultado do cliente → prova → quem entrega (João) → call**.

---

## 2. Decisões (tabela de estados)

| # | Decisão | Escolha | Justificativa | Estado |
|---|---|---|---|---|
| 1 | Base do site | Jogar fora o Flutter, refazer do zero | Flutter não indexa (canvas/JS); SEO é requisito | Decidido |
| 2 | Stack | Astro (SSG) | SEO forte, i18n nativo, build estático, performático | Decidido |
| 3 | Hospedagem | GitHub Pages (repo `itismejao.github.io`) | user-page = deploy na raiz, sem base path | Inferido |
| 4 | i18n | Rotas `/pt` e `/en` + `hreflang`; idioma inicial por `navigator.language`; toggle sempre visível | Indexa os 2 idiomas = 2× alcance de busca; sem dependência de geo-IP | Decidido |
| 5 | Detecção de idioma | Por idioma do navegador (não geo-IP) | Site estático não lê IP; geo-IP exigiria API de terceiro no client | Inferido |
| 6 | Formato | Home one-page long-scroll + 1 página por serviço (`/servicos/...`) | Narrativa que vende + SEO por serviço no futuro | Decidido |
| 7 | Posicionamento | Página de venda (resultado do cliente), não currículo | Não subvender a consultoria | Decidido |
| 8 | Natureza da marca | Marca pessoal com cara de estúdio; tom de marca, prova é o João | "Marca" vende melhor que "freelancer"; roda no CNPJ pessoal (PJ) | Decidido |
| 9 | Pilares de serviço | SecOps/Segurança (destaque), Escalabilidade, Cloud/IaC, Pipelines CI/CD, Custo IA/LLMs, Performance | Onde o João está mais forte hoje | Decidido |
| 10 | Oferta de IA | "Custo com IA/LLMs" (ampla), não "Claude" | Não datar/limitar numa ferramenta só | Decidido |
| 11 | Cases | Por cliente/parceiro; atuação PJ com contrato (lastro legal); nº âncora **60.000+ equipamentos** | Prova legítima; número concreto converte | Decidido |
| 12 | CTA primário | **WhatsApp** (`wa.me/5562991751394`) | Baixa fricção, funciona BR + internacional | Decidido |
| 13 | CTA secundário | Agendar call (ferramenta grátis, ex. Cal.com) — esclarecer detalhes / pedir orçamento | João pediu call como secundária | Decidido / ferramenta Inferida |
| 14 | Contatos extras | E-mail + LinkedIn (+ GitHub) no footer | Saídas alternativas sem diluir o CTA | Decidido |
| 15 | Blog | Fase 2 (lançar MVP primeiro, depois 1º artigo/case) | Velocidade ao ar; Astro content collections adiciona sem retrabalho | Decidido |
| 16 | SEO técnico | sitemap, meta/OG tags, hreflang, JSON-LD (Person/ProfessionalService) | Requisito explícito do João | Inferido |

---

## 3. Estrutura da home (por idioma)

`Hero (proposta de valor por resultado + WhatsApp)` → `Serviços (6 cards → páginas próprias)` → `Prova (cases + número 60k + logos)` → `Sobre João (bagagem/CV)` → `CTA final (WhatsApp primário + call)`.
Header/footer com: toggle PT/EN, e-mail, LinkedIn, GitHub.

**Rotas de serviço (SEO futuro):** `/servicos/seguranca-secops`, `/escalabilidade`, `/cloud-iac`, `/pipelines`, `/custo-ia`, `/performance`.

---

## 4. Direção visual (conceito "Diagnóstico / console de engenharia")

> Materializada como Artifact de conceito (pitch estético) — a discussão fina de design fica para um segundo momento.

- **Metáfora:** o site se comporta como um *instrumento que mede e reporta* (dashboards, status, latência, uptime, config-as-code). Refinado e editorial, não "hacker-terminal".
- **Cor:** fundo azul-ardósia quase-preto `#0B0F14` · painel `#131A22` · hairlines `#20303E` · texto frio `#D7E0EA` · apoio `#7E8CA0` · **um** acento âmbar-sinal `#F2A340` · cyan `#4FD1E0` só para status "saudável".
- **Tipo:** display em **monospace** (voz de código) para títulos/labels/números; corpo em **sans humanista** para leitura; números com `tabular-nums`. Eyebrows em estilo de comentário de código (`// serviços`).
- **Layout:** barra de status fixa (marca · toggle PT/EN · WhatsApp), hero como "relatório de sistema" com cursor piscando, serviços em grid de 6 blocos (slug = futura URL), prova com números grandes, parceiros, perfil do João, CTA final. Motion contido, respeitando `prefers-reduced-motion`.

**Decisões de conteúdo honestas:** usar só números reais (60k+ equipamentos, 8+ anos); cases descritos de forma **qualitativa e verdadeira** (do CV), sem métrica inventada. Métricas antes/depois por cliente ficam marcadas como pendentes.

---

## 5. Pontos em aberto

| Pendência | O que destrava |
|---|---|
| **Nome da marca + logo + domínio** ("cre8code" é placeholder) | João decidir depois (rodada de naming + checar domínio/handle livres) |
| **Conteúdo dos cases** (números antes/depois por cliente) | João trazer os dados; sem isso a seção Prova fica placeholder |
| **Direção visual fina** | Validar/evoluir o conceito "Diagnóstico"; definir paleta e tipografia finais (fontes via `@font-face` data-URI por causa do CSP/GitHub Pages) |
| **Ferramenta de call** | Confirmar Cal.com (ou outra) para o CTA secundário |

---

## 6. Alternativas descartadas (e por quê)

- **Manter Flutter:** descartado — renderiza em canvas/JS, péssimo para SEO (requisito do João).
- **Detecção por geo-IP:** descartada — site estático não lê IP; exigiria API de terceiro no navegador. Idioma do navegador dá ~95% do resultado sem dependência.
- **i18n por toggle client-side numa única página:** descartado — o Google indexaria só um idioma. Rotas `/pt` e `/en` indexam os dois.
- **Amarrar a oferta de IA em "Claude":** descartado — data e limita; "custo com IA/LLMs" é mais amplo e Claude vira especialidade citada.
- **Blog no lançamento:** adiado para fase 2 — prioridade é MVP no ar.
- **Chamar ex-empregadores de "clientes" sem lastro:** evitado — mas resolvido porque a atuação é **PJ com contrato**, então a seção de parceiros é legítima.

---

## 7. Próximo passo sugerido

MVP primeiro: `home + 6 páginas de serviço + sobre + contato`, bilíngue, com SEO técnico. Blog e naming/logo/domínio entram depois. A implementação começa quando o João validar a direção visual e trouxer (ou liberar placeholders d)os cases.
