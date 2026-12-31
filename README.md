# Portfólio de Bernardo

Meu primeiro projeto de desenvolvimento web. Aqui apresento o que estou aprendendo e reúno meus projetos.

[Abrir o portfólio publicado](https://personal-website.bernardodutra244.workers.dev/)

## Tecnologias

A página usa HTML para a estrutura, CSS para o estilo e a responsividade e JavaScript para abrir e fechar o menu. Os arquivos ficam em `public/` e são servidos pelo Cloudflare Workers com Static Assets. Playwright, Lighthouse e Wrangler são ferramentas de desenvolvimento.

## Executar no computador

Com Git e Node.js 26 instalados, execute no terminal:

```sh
git clone https://github.com/bernardodutra244/personal-website.git
cd personal-website
npm ci
npm run dev
```

Abra [http://127.0.0.1:8787](http://127.0.0.1:8787). O servidor local continua ativo até você apertar Ctrl+C.

## Executar os testes

Instale o navegador de testes uma vez com `npx playwright install chromium`. No Linux, use `npx playwright install --with-deps chromium` para instalar também as dependências do navegador. Depois, execute `npm test`. No PowerShell, você pode usar `npx.cmd` e `npm.cmd` caso o Windows bloqueie os atalhos em PowerShell.

O Playwright inicia seu próprio servidor na porta 8787. Se estiver rodando `npm run dev` nessa porta, encerre-o antes de testar. Os testes conferem erros no console, imagens, título, descrição, links internos, navegação por teclado e ausência de rolagem horizontal nas larguras de 320, 390, 768, 1366 e 1920 px.

## Como a publicação automática funciona

O [workflow do GitHub Actions](.github/workflows/site.yml) roda os testes em pushes e em pull requests com destino à branch `main`. Quando um push na `main` passa pela validação, o Wrangler publica a versão no mesmo Worker. Um teste com falha impede a publicação. Os logs de cada etapa ficam na aba [Actions](https://github.com/bernardodutra244/personal-website/actions).

O deploy usa dois secrets do repositório. `CLOUDFLARE_ACCOUNT_ID` identifica a conta e `CLOUDFLARE_API_TOKEN` autoriza a publicação. Configure os valores em **Settings → Secrets and variables → Actions**. O arquivo do workflow guarda somente os nomes desses secrets.

### Demonstração da pipeline

- Alterei o texto da seção de projetos. Depois do merge do [PR #1](https://github.com/bernardodutra244/personal-website/pull/1), a frase nova apareceu no site por meio do [deploy automático](https://github.com/bernardodutra244/personal-website/actions/runs/52994134894).
- Retirei a descrição em uma branch de teste. A [validação falhou](https://github.com/bernardodutra244/personal-website/actions/runs/52996319375), e a versão publicada continuou acessível. Um [`git revert` restaurou a descrição](https://github.com/bernardodutra244/personal-website/actions/runs/52996739984) e os testes voltaram a passar.
- Abri a [Issue #2](https://github.com/bernardodutra244/personal-website/issues/2) para destacar o foco do teclado. Revisei a mudança no [PR #3](https://github.com/bernardodutra244/personal-website/pull/3), conferi os testes e fiz o merge. O [deploy](https://github.com/bernardodutra244/personal-website/actions/runs/52998630051) publicou o contorno laranja e o GitHub fechou a Issue.

## Lighthouse em produção

| Modo | Performance | Acessibilidade | Boas práticas | SEO |
| --- | ---: | ---: | ---: | ---: |
| [Mobile](docs/lighthouse/producao-mobile.html) | 91 | 96 | 100 | 100 |
| [Desktop](docs/lighthouse/producao-desktop.html) | 100 | 96 | 100 | 100 |

Para gerar novos relatórios, rode `npm run audit -- https://personal-website.bernardodutra244.workers.dev/`. Os arquivos ficam em `audit-results/`.

Antes de incluir a descrição da página, o SEO ficou em 91 nos testes locais em [Mobile](docs/lighthouse/local-antes-mobile.png) e [Desktop](docs/lighthouse/local-antes-desktop.png). Depois, o SEO chegou a 100 nas duas capturas locais ([primeira](docs/lighthouse/local-depois-1.png) e [segunda](docs/lighthouse/local-depois-2.png)). A auditoria verifica requisitos técnicos. A indexação no Google é um processo separado.

## Capturas de responsividade

O navegador abriu o site publicado nestas larguras. Em todas elas, a página coube na tela sem rolagem horizontal e o foco do teclado ficou visível.

[320 px](docs/responsividade/320px.png) · [390 px](docs/responsividade/390px.png) · [768 px](docs/responsividade/768px.png) · [1366 px](docs/responsividade/1366px.png) · [1920 px](docs/responsividade/1920px.png)

## O que aprendi

- Ao iniciar o servidor na pasta errada pelo terminal, a página retornou 404. Conferi o caminho mostrado no PowerShell, entrei na pasta do projeto e iniciei o servidor de novo.
- Quando troquei o nome da ilustração por um arquivo inexistente, a aba Network mostrou um 404. Restaurei o caminho e confirmei que a imagem voltou.
- Uma variável de teste com nome indefinido parou o clique do menu. O Console apontou a linha e, depois de remover a variável, testei o clique novamente.
- A auditoria de SEO apontou que faltava uma descrição no HTML. Adicionei a meta tag e o SEO chegou a 100 nas auditorias seguintes.
- O primeiro deploy automático falhou por um espaço no fim do ID de conta cadastrado no GitHub. O log do Wrangler apontou o valor inválido. Corrigi o secret e reexecutei a etapa de publicação.

Testei o acesso ao site publicado em um celular usando dados móveis.

## Próximas melhorias

- Organizar a seção de projetos conforme novos trabalhos forem publicados.
- Conferir a navegação com um leitor de tela.
