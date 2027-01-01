# calazans.pro

Todas as páginas do @calazans.ia ficam aqui. HTML, CSS e JavaScript puros: não precisa instalar nada. O que é enviado para a `main` entra no ar sozinho.

| Endereço | Arquivos | O que é |
|---|---|---|
| [calazans.pro](https://calazans.pro) | `index.html`, `inicio.css`, `conversa.js` | Página da bio. "Como posso ajudar o seu negócio?" e "Me mande um e-mail" abrem uma conversa. **As perguntas ficam em `ROTEIROS`, em `conversa.js`.** Hoje é a **v2**, sem o bloco "O que vem por aí" (Painel de Reels e Edição de vídeo, em breve). A v1, com o bloco, está na marca `v1` do git; o estilo e as imagens dele continuam aqui |
| [/mentoria](https://calazans.pro/mentoria) | `mentoria.html` | Só leva para `calazans.pro/#mentoria`, que já abre a conversa |
| [/repositorios](https://calazans.pro/repositorios) | `repositorios.html`, `entrar.js`, `busca.js`, `repos.js` | Cadastro que abre a lista, com busca: uma pergunta por vez e quatro repositórios à mostra (`AMOSTRA`, em `entrar.js`). **A lista fica em `repos.js`**: postou outro, copie uma linha |
| [/maquina-de-reels](https://calazans.pro/maquina-de-reels) | `maquina-de-reels.html` | Produtos, com a dificuldade de 0 a 5 (`data-nota`) |
| [/painel](https://calazans.pro/painel/) | `painel/index.html`, `painel/venda.css`, `painel/venda.js` | Página do Painel de Reels, com a lista de espera |
| [/painel/baixar](https://calazans.pro/painel/baixar) | `painel/baixar.html` | Para quem tem acesso liberado: cria a senha e baixa |

Repositórios e Máquina de Reels usam `estilo.css` e `midia/`. A inicial tem o seu `inicio.css`. As imagens `midia/breve-*.webp` são geradas fora daqui, em `LOJA IA/identidade/em-breve`. As do painel têm os seus, dentro de `painel/`.

- **Lista de espera:** o formulário fica em `painel/index.html` (`#espera`) e envia para `ENVIO`, no começo de `painel/venda.js`. O painel não é vendido.
- **Favicon:** um C de pontos ligados, preto no laranja, igual em todas as páginas: `favicon.svg`, `favicon.ico` e `apple-touch-icon.png` (ícone no iPhone).
- **Aparecer no Google:** apague a linha `noindex` de cada página.
- **Ver no computador:** `python -m http.server 8791` e abra http://localhost:8791/. Abrindo o arquivo direto, os vídeos da página do painel não funcionam.
- Os endereços antigos (`calazansgr.github.io/painel-reels-vendas`) trazem a pessoa para cá.
- `CNAME` é o endereço do site. Não apague.
