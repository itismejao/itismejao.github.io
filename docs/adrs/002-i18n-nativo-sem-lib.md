---
adr_number: "002"
status: aceito
created: 2026-12-15
supersedes: ""
superseded_by: ""
---

# ADR 002: i18n nativo do Astro, sem biblioteca, com detecção client-side

## Contexto

O público é bilíngue (PT/EN). O site precisa ser indexado nos dois idiomas (requisito de SEO) e permitir que o visitante troque de idioma facilmente, abrindo no idioma provável já na primeira visita. Como o site é **estático no GitHub Pages**, não há servidor para ler o IP ou negociar idioma por header no request.

## Alternativas Consideradas

- **Biblioteca de i18n (`astro-i18next`, Paraglide, etc.)** — centraliza strings e automatiza parte do roteamento, mas adiciona dependência estruturante, uma camada de configuração e acoplamento a manter, para um volume de conteúdo pequeno e controlado.
- **Toggle client-side numa única página** (troca os textos via JS sem mudar a URL) — simples, mas o Google indexaria só um idioma, derrubando o objetivo de alcance bilíngue.
- **Detecção por geo-IP** — exigiria chamar uma API de terceiro no navegador (dependência + latência), e localização ≠ idioma preferido.
- **Roteamento i18n nativo do Astro + strings mantidas à mão + detecção por `navigator.language`** — rotas reais `/pt` e `/en` indexáveis, com `hreflang` entre elas; idioma inicial pelo idioma do navegador; sem dependência externa.

## Decisão

Usar o **roteamento i18n nativo do Astro, sem biblioteca**, com os dois locales prefixados (`/pt`, `/en`) e `hreflang` recíproco. As strings são mantidas à mão (volume pequeno). A **detecção do idioma inicial é client-side** por `navigator.language`, com o `/` (root) redirecionando para o locale detectado; o botão de troca fica sempre visível. Geo-IP fica explicitamente descartado.

## Consequências

- **Positivas:** os dois idiomas são indexados separadamente (2× superfície de busca); zero dependência de i18n; sem chamadas a serviços externos; troca de idioma instantânea.
- **Negativas:** manter duas versões de cada texto é trabalho manual que cresce com o conteúdo; o redirect de idioma no root depende de JS no cliente (fallback: servir uma das línguas por padrão se o JS não rodar).
- **Neutras / trade-offs aceitos:** adotar uma lib de i18n depois é possível, mas implicaria migrar a estrutura de strings montada aqui.
