# TRD — Technical Requirements Document

> Documento técnico global do projeto. Criado e atualizado via skill `escrever-trd`.
> Projeto: site de marca pessoal / consultoria (nome provisório "cre8code"), publicado em GitHub Pages.
> Origem: consolidação do brainstorm ([`brainstorm-site-cre8code.md`](brainstorm-site-cre8code.md)). Criado em 2026-12-15 — ainda sem código.
> Granularidade baixa: cobre o que é global e estável. Regras finas ficam em ADRs.

---

## Stack

| Dimensão | Valor |
|---|---|
| Linguagem principal | TypeScript + HTML/CSS; JavaScript vanilla para interatividade mínima (toggle de idioma, reveal) |
| Runtime / plataforma | Node.js LTS (build-time); site servido como **estático** no GitHub Pages |
| Framework principal | **Astro 7.5.2** (SSG, output `static`) · *Verificado 2026-12-15 — `npm view astro version`* — ver [ADR-001](adrs/001-site-estatico-astro.md) |
| Banco de dados | Nenhum — conteúdo em arquivos (content collections) |
| Ferramentas de build | Vite (via Astro); `@tailwindcss/vite` **4.3.5**; `@astrojs/sitemap` **3.7.8** · *Verificados 2026-12-15* |
| Estilo | **Tailwind CSS 4.3.5** (v4 — config CSS-first `@theme`, via `@tailwindcss/vite`, sem `tailwind.config.js`) |
| Gerenciador de pacotes | **npm** |

---

## Arquitetura

### Padrão arquitetural

Site estático gerado (**SSG**) multi-página, com **i18n por rotas** (`/pt`, `/en`) nativo do Astro e **content collections** tipadas para o conteúdo. Home em long-scroll; cada frente de atuação e, futuramente, cada post do blog, em sua própria página.

Por quê: SEO exigido pede HTML renderizado e URLs reais por idioma; content collections escalam o conteúdo sem backend.

### Estrutura de pastas dominante (planejada — sem código ainda)

```
itismejao.github.io/
├── src/
│   ├── pages/            # rotas; i18n nativo /pt e /en; root redireciona por idioma
│   ├── content/          # content collections (frentes de atuação; blog na fase 2)
│   ├── components/       # componentes Astro (ex.: BaseHead com SEO/hreflang/JSON-LD)
│   ├── layouts/          # layouts base
│   ├── i18n/             # strings PT/EN mantidas à mão
│   └── styles/           # Tailwind (config CSS-first @theme)
├── public/               # assets estáticos, favicon, fontes self-hosted
├── docs/                 # trd, adrs, glossary, brainstorm
└── .github/workflows/    # pipeline de build e deploy (GitHub Actions)
```

### Módulos / camadas principais

| Módulo | Responsabilidade |
|---|---|
| `pages` | Rotas por idioma; home one-page + páginas de serviço `/servicos/...` |
| `content` | Frentes de atuação (e blog, fase 2) como coleções tipadas em MD/MDX |
| `components/BaseHead` | Meta tags, Open Graph, `hreflang` recíproco e JSON-LD (Person / ProfessionalService) |
| `i18n` | Strings PT/EN e detecção de idioma inicial (client-side) |

---

## Requisitos Não-Funcionais

| Dimensão | Requisito |
|---|---|
| Performance | Site estático, mínimo de JS por página; alvo Lighthouse ≥ 95 em Performance e SEO |
| Disponibilidade / SLA | Herdada do GitHub Pages (CDN; sem SLA formal). RPO/RTO não aplicável — fonte versionada no Git |
| Escalabilidade | Servido por CDN estática; escala trivial, sem dimensionamento de capacidade |
| Segurança | HTTPS obrigatório (Pages); sem backend, sem dados de usuário, sem formulário, sem segredos no client; links externos com `rel="noopener"` |
| Observabilidade | Nenhuma no MVP (sem analytics) — reavaliar na fase 2 |
| Acessibilidade / i18n | Foco de teclado visível; respeitar `prefers-reduced-motion`; `hreflang` recíproco PT/EN; idioma inicial por `navigator.language` — ver [ADR-002](adrs/002-i18n-nativo-sem-lib.md) |

---

## Dependências Externas

| Serviço / Sistema | Tipo | Constraint relevante | Dono |
|---|---|---|---|
| GitHub Pages | Hosting estático / CDN | HTTPS; servido na raiz de `itismejao.github.io`; domínio próprio é item futuro (exige `CNAME`) | interno — infra |
| GitHub Actions | CI (build + deploy) | Build precisa passar para publicar; Node LTS fixado no workflow — ver [ADR-003](adrs/003-deploy-github-actions-pages.md) | interno — infra |
| WhatsApp / e-mail / LinkedIn / GitHub | Links diretos | CTAs externos (`wa.me`, `mailto:`, perfis) — sem integração nem API em runtime | externo |

Nenhuma API de terceiro em runtime (sem analytics e sem formulário no MVP).

---

## Padrões

### Testes

| Item | Valor |
|---|---|
| Framework | Nenhum no MVP (site institucional estático) |
| Comando completo | `astro check` (tipos + content collections) + `astro build` como gate |
| Cobertura mínima | Não definida |
| Estratégia | Build-as-test; unit/E2E não definidos (reavaliar se surgir lógica) |

### Estilo de código

- **Linter:** `astro check` (checagem de tipos e conteúdo)
- **Formatter:** Prettier + `prettier-plugin-astro`
- **Convenções:** padrões do Astro; Tailwind utility-first; strings de UI centralizadas em `src/i18n`

### Error handling

Não aplicável (sem lógica de servidor). Página 404 estática.

### Logging

Não aplicável (site estático, sem runtime de servidor).

### Autenticação / autorização

Não aplicável — site público, sem área logada.

---

## Decisões Globais (ADRs)

| # | Título | Data | Status | Link |
|---|--------|------|--------|------|
| 001 | Site estático com Astro | 2026-12-15 | aceito | [001](adrs/001-site-estatico-astro.md) |
| 002 | i18n nativo do Astro, sem biblioteca, com detecção client-side | 2026-12-15 | aceito | [002](adrs/002-i18n-nativo-sem-lib.md) |
| 003 | Deploy estático via GitHub Actions para GitHub Pages | 2026-12-15 | aceito | [003](adrs/003-deploy-github-actions-pages.md) |
