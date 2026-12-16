---
adr_number: "003"
status: aceito
created: 2026-12-15
supersedes: ""
superseded_by: ""
---

# ADR 003: Deploy estático via GitHub Actions para GitHub Pages

## Contexto

O site continua publicado no **GitHub Pages** (repositório de user-page `itismejao.github.io`, servido na raiz do domínio). Com a adoção do Astro (ADR-001), passa a existir uma etapa de **build** — o conteúdo servido não é mais um artefato pronto no repositório, e sim gerado a partir do source. É preciso decidir como esse build chega ao Pages.

## Alternativas Consideradas

- **Commitar o `dist/` no repositório** — simples de servir, mas polui o histórico com artefatos gerados, cria ruído em diff/review e abre espaço para o publicado divergir do source.
- **Outro host (Netlify, Vercel, Cloudflare Pages)** — ótimas DX e build integrado, mas trocariam o host já decidido pelo João e adicionariam uma plataforma/conta externa; desnecessário para um site estático.
- **GitHub Actions (`withastro/action`) → artefato do Pages** — o CI instala, faz `astro build` e publica o resultado como artefato do Pages; o source fica no repo, o `dist` não é commitado.

## Decisão

Publicar via **GitHub Actions**, usando a action oficial `withastro/action` para build e `actions/deploy-pages` para o deploy, no push para a branch principal. O **`dist/` não é commitado** (entra no `.gitignore`); o CI fixa uma versão **LTS** do Node. O host permanece GitHub Pages, servido em `https://itismejao.github.io` (domínio próprio é item futuro — exigirá `CNAME` e ajuste das URLs canônicas/hreflang).

## Consequências

- **Positivas:** build reproduzível e automático; repositório limpo (só source); publicado sempre derivado do source versionado.
- **Negativas:** o deploy passa a depender do CI verde (uma falha de build bloqueia a publicação); há uma toolchain de Actions a manter.
- **Neutras / trade-offs aceitos:** migrar para domínio próprio ou outro host no futuro é possível e de custo baixo, mas é uma mudança deliberada, não o caminho atual.
