---
adr_number: "001"
status: aceito
created: 2026-12-15
supersedes: ""
superseded_by: ""
---

# ADR 001: Site estático com Astro

## Contexto

O site é a presença de marca/consultoria do João, publicado no GitHub Pages. O repositório atual (`itismejao.github.io`) contém uma aplicação **Flutter web compilada** (canvas/JS), que será descartada. O requisito central é **SEO forte** (o site vende consultoria e precisa ser encontrado), **bilíngue** (PT/EN) e **esteticamente caprichado**, servido como conteúdo estático sem backend.

A escolha da base do site restringe praticamente todas as decisões seguintes (i18n, estilo, conteúdo, deploy), então precisa ser decidida primeiro.

## Alternativas Consideradas

- **Manter Flutter** — reaproveitaria o repositório atual, mas renderiza a UI em canvas/JS: o Google mal lê o conteúdo, inviabilizando o requisito de SEO. Descartado.
- **HTML/CSS/JS puro** — controle total e zero dependência, mas i18n (rotas + hreflang), geração de sitemap, content collections e componentização ficam todos na mão, com alto custo de manutenção para um site bilíngue multi-página.
- **Astro (SSG)** — gera HTML estático (ótimo para SEO), tem roteamento i18n nativo, integra sitemap, suporta content collections e componentes, e publica como artefato estático compatível com GitHub Pages.

## Decisão

Refazer o site do zero com **Astro** como gerador de site estático (output `static`), descartando o build Flutter. Versão verificada no registry em 2026-12-15 via `npm view astro version`: **7.5.2**.

O que pesou: Astro entrega o SEO exigido (HTML renderizado), i18n de primeira classe e produtividade de componentes/conteúdo, sem arrastar um runtime de SPA nem exigir backend.

## Consequências

- **Positivas:** HTML indexável por padrão; i18n, sitemap e conteúdo com suporte nativo; performance alta (pouco/nenhum JS por padrão); deploy estático trivial no Pages.
- **Negativas:** introduz uma toolchain Node/build (antes era só artefato Flutter commitado); exige pipeline de build no CI.
- **Neutras / trade-offs aceitos:** conteúdo dinâmico de servidor não é suportado (aceitável — o site é institucional e os CTAs são canais diretos, sem formulário nem backend).
