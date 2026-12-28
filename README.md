# Gabriel Valadão Meira | Portfólio

Site pessoal com meus projetos, publicações e textos sobre ciência de dados, IA e futebol, em português e inglês.

**No ar:** [gabrielvaladao13.github.io](https://gabrielvaladao13.github.io) · [English version](https://gabrielvaladao13.github.io/?lang=en)

## O que tem aqui

- **Projetos** em análise de futebol, dados e aplicativos, dois deles com demonstração interativa: Pressão sem bola e xG-Judge.
- **Publicações** no MLSA 2026, MLSA 2025 e ENIAC 2023.
- **Blog** com textos curtos sobre as ideias por trás dos projetos.
- **Currículo** com opção de imprimir ou salvar em PDF.

## Como funciona

HTML, CSS e JavaScript puros, sem framework, dependências ou etapa de build.

| Arquivo | Função |
| --- | --- |
| `index.html` | Estrutura da página e dados da prévia do link |
| `content.js` | Projetos, publicações, linha do tempo e posts |
| `app.js` | Navegação, filtros, idioma, textos de apresentação e currículo |
| `art.js` | Ilustrações dos projetos, em SVG |
| `labs.js` | Demonstrações interativas |
| `style.css` | Visual e adaptação para celular |
| `assets/` | Fontes e imagens |

As ilustrações e demonstrações usam valores simulados, sem dados reais de partidas.

## Rodar localmente

```bash
git clone https://github.com/gabrielvaladao13/gabrielvaladao13.github.io.git
cd gabrielvaladao13.github.io
python -m http.server 8000
```

Depois, abra `http://localhost:8000`.

## Atualizar o conteúdo

Edite `content.js`. Cada par de textos segue a ordem `[português, inglês]`. Para mostrar a data de um post, acrescente `date:'AAAA-MM-DD'` ao lado do `id`.

O GitHub Pages publica cada commit na `main` em alguns minutos.

## Contato

[LinkedIn](https://www.linkedin.com/in/gabriel-valadao-meira/) · [gabriel.valadao.meira@gmail.com](mailto:gabriel.valadao.meira@gmail.com)
