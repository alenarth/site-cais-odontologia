<div align="center">

<img src="assets/img/logo.png" alt="Cais Odontologia" width="220">

# Cais Odontologia

**Site institucional de uma clínica odontológica em Boa Viagem, Recife**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Alpine.js](https://img.shields.io/badge/Alpine.js-8BC0D0?style=flat-square&logo=alpinedotjs&logoColor=black)
![Schema.org](https://img.shields.io/badge/Schema.org-JSON--LD-12355B?style=flat-square)
![LGPD](https://img.shields.io/badge/LGPD-Consent_Mode_v2-FF7A59?style=flat-square)

### [🌐 Ver o site no ar](https://caisodontologia.offstagealen.com/)

`caisodontologia.offstagealen.com`

</div>

[![Página inicial do site da Cais Odontologia](.github/preview.jpg)](https://caisodontologia.offstagealen.com/)

> [!NOTE]
> Projeto de portfólio. A Cais Odontologia é uma clínica **fictícia**: nomes, telefone, CNPJ, avaliações e depoimentos são ilustrativos. As fotos são do [Pexels](https://www.pexels.com).

## Sobre o projeto

Site estático e multipágina pensado para converter visitas em agendamentos pelo WhatsApp, sem formulários. Foco em SEO local ("dentista em Boa Viagem"), experiência no celular e conformidade com a LGPD.

**No ar em:** https://caisodontologia.offstagealen.com/

## Destaques

- **26 páginas:** home, sobre, serviços (lista + 6 páginas de tratamento), blog (lista + 12 artigos), contato, FAQ, política de privacidade e 404.
- **Blog com clusters de conteúdo:** 3 temas (implantes, estética do sorriso e saúde da família), artigos com mais de 800 palavras, sumário, caixa de autor e perguntas frequentes; cada artigo aponta para outros 2 do mesmo tema e para o tratamento relacionado.
- **SEO técnico:** títulos e descrições únicos, canonical, Open Graph, Twitter Cards, `sitemap.xml`, `robots.txt` liberando crawlers de IA e feed RSS.
- **Dados estruturados:** um `@graph` JSON-LD por página com `Dentist`, `Service`, `BlogPosting`, `Person`, `FAQPage`, `BreadcrumbList` e entidades ligadas por `@id`.
- **LGPD:** Google Consent Mode v2 com tudo negado por padrão, barra de consentimento que guarda a escolha e mapa que só carrega depois do aceite.
- **Mobile first:** sem rolagem horizontal, texto de no mínimo 16px e áreas de toque de 44×44px, testado em telas de 360 e 390px.
- **Performance:** imagens em WebP com tamanho exato de exibição, `width`/`height` em todas e `loading="lazy"` abaixo da dobra.
- **URLs limpas:** `/sobre` em vez de `/sobre.html`, com redirecionamento 301 no `.htaccess`.

## Estrutura

```
.
├── index.html               # Home
├── sobre.html
├── servicos.html            # Lista de tratamentos
├── servicos/                # 6 páginas de tratamento
├── blog.html                # Lista de artigos
├── blog/                    # 12 artigos
├── contato.html
├── faq.html
├── privacidade.html
├── 404.html
├── assets/
│   ├── css/style.css
│   ├── js/script.js         # Barra de consentimento
│   └── img/                 # Imagens otimizadas (WebP), logo e favicon
├── sitemap.xml
├── robots.txt
├── feed.xml                 # RSS do blog
└── .htaccess                # HTTPS, sem www, URLs limpas, gzip e cache
```

## Rodando localmente

As URLs limpas precisam de um servidor (abrir o `index.html` direto no navegador quebra os links). O jeito mais rápido:

```bash
npx serve .
```

Depois acesse `http://localhost:3000`.

## Publicação

1. Envie todos os arquivos para a **raiz do domínio** em uma hospedagem **Apache** (o `.htaccess` precisa de `mod_rewrite`, `mod_headers` e `mod_deflate`).
2. Troque os dados fictícios pelos reais: telefone/WhatsApp, avaliações e depoimentos.
3. Para ativar o Google Analytics, coloque o ID do GA4 no bloco comentado no `<head>` das páginas.
4. Envie o `sitemap.xml` no Google Search Console.

## Stack

| Tecnologia | Uso |
|---|---|
| HTML5 semântico | Estrutura de todas as páginas |
| Tailwind CSS (CDN) | Estilos e responsividade |
| Alpine.js | Menu mobile e acordeão do FAQ |
| JavaScript puro | Barra de consentimento (LGPD) |
| Apache `.htaccess` | Redirecionamentos, compressão e cache |

<div align="center">
<sub>Feito por <a href="https://github.com/alenarth">Arthur Amorelli</a></sub>
</div>
