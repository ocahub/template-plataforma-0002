# template-plataforma-0002 · Colheita

Template de site da plataforma (00047) para **um sistema com consultoria** (feito a partir do
canvas da Ceres Gestão, 00095), com o [@ocahub/kit](https://www.npmjs.com/package/@ocahub/kit):
fotos grandes de cantos redondos, o caminho do dinheiro na operação, telas ilustrativas por área,
comparação com e sem consultoria, artigos e pedido de demonstração.

![Capa](preview.png)

## Seções (`template.json`)

| Tipo | O que é |
|---|---|
| `header`, `footer` | Marca (símbolo + nome), menu e botão; links, contatos, preferências de cookies e linha legal |
| `hero` | Texto, foto e um cartão com linhas do sistema (`Coluna \| Coluna`) |
| `pagehead`, `banner` | Topo das páginas internas: texto e foto, ou foto inteira escura |
| `flow` | O caminho do dinheiro: a faixa diminui a cada etapa que perde |
| `cards`, `facts`, `split` | Cartões com foto, frases curtas, texto ao lado de foto |
| `tour` | Uma aba por área, com a tela ilustrativa (`AppScreen.vue`: tabela, etiquetas, lista, barras ou avisos) |
| `timeline`, `steps` | Um turno em etapas; etapas numeradas |
| `compare` | Tabela de duas colunas, com a segunda em destaque |
| `person` | A pessoa responsável (some sem nome; sem foto, só o texto) |
| `posts`, `articles` | Últimos artigos e a página de artigos com filtro por assunto (a etiqueta do post) |
| `contact` | Formulário configurável (contato ou demonstração), registrado como lead no painel |
| `faq`, `cta`, `text`, `document` | Perguntas, chamada final, texto e contrato publicado |

O blog do painel aparece em **/artigos** (`/blog` redireciona).

## Desenvolvimento

    npm ci && npm run dev   # http://localhost:3034, com o conteúdo padrão
