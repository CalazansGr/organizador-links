# calazans.pro

Todas as páginas do @calazans.ia ficam aqui. HTML, CSS e JavaScript puros: não precisa instalar nada. O que é enviado para a `main` entra no ar sozinho.

| Endereço | Arquivos | O que é |
|---|---|---|
| [calazans.pro](https://calazans.pro) | `index.html`, `carta.js` | Os quadrados e o "Me mande um e-mail". Os cartões do Painel e da Skill saíram em 30/12/2026, por enquanto: para trazer de volta, pegue a parte "Produtos" do `index.html` no commit `01937de` |
| [/mentoria](https://calazans.pro/mentoria) | `mentoria.html`, `mentoria.js` | Formulário em quatro passos |
| [/repositorios](https://calazans.pro/repositorios) | `repositorios.html`, `entrar.js`, `busca.js`, `repos.js` | Cadastro que abre a lista, com busca. **A lista fica em `repos.js`**: postou outro, copie uma linha |
| [/maquina-de-reels](https://calazans.pro/maquina-de-reels) | `maquina-de-reels.html` | Produtos, com a dificuldade de 0 a 5 (`data-nota`) |
| [/painel](https://calazans.pro/painel/) | `painel/index.html`, `painel/venda.css`, `painel/venda.js` | Página do Painel de Reels, com a lista de espera |
| [/painel/baixar](https://calazans.pro/painel/baixar) | `painel/baixar.html` | Para quem tem acesso liberado: cria a senha e baixa |

As quatro primeiras usam `estilo.css` e `midia/`. As do painel têm os seus, dentro de `painel/`.

- **Lista de espera:** o formulário fica em `painel/index.html` (`#espera`) e envia para `ENVIO`, no começo de `painel/venda.js`. O painel não é vendido.
- **Aparecer no Google:** apague a linha `noindex` de cada página.
- **Ver no computador:** `python -m http.server 8791` e abra http://localhost:8791/. Abrindo o arquivo direto, os vídeos da página do painel não funcionam.
- Os endereços antigos (`calazansgr.github.io/painel-reels-vendas`) trazem a pessoa para cá.
- `CNAME` é o endereço do site. Não apague.
