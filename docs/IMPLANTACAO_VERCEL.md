# Publicação na Vercel

## Site publicado

- Site: [mapa-cultural-roo.vercel.app](https://mapa-cultural-roo.vercel.app/)
- Repositório: [Cryso/mapa-cultural-roo](https://github.com/Cryso/mapa-cultural-roo)
- Branch de produção: main
- Na conferência registrada em 11/12/2026, a implantação estava no commit 86a603f3532a90a4b32b39e453e392fd9814de9e.
- Conectei a branch main à Vercel para que novos commits gerem implantações automaticamente.

## Configuração que usei

1. Importe o repositório GitHub Cryso/mapa-cultural-roo para a Vercel.
2. Mantenha a raiz do projeto no diretório padrão do repositório.
3. Configure npm run build como comando de build e dist como diretório de saída. Também registrei esses valores em vercel.json.
4. Não configure variáveis de ambiente para a versão atual: o frontend é estático e não envia contribuições.
5. Publique e confirme que o endereço abre por HTTPS.

Com a integração Git ativa, commits novos na branch de produção criam uma implantação; outras branches podem gerar prévias. Confirme a branch de produção e os recursos disponíveis no plano atual da conta.

## O que conferi em 11/12/2026

- A página respondeu por HTTPS com HTTP 200 e carregou o HTML da aplicação.
- A resposta incluiu Content-Security-Policy, X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Referrer-Policy, Permissions-Policy e Strict-Transport-Security.
- O mapa cultural carregou. Ao mudar para pontos de interesse, a consulta ao OpenStreetMap mostrou 96 registros comunitários naquele momento.
- A página informou que o envio de contribuições estava pausado.

## Como conferir uma nova publicação

- Abra o site em uma janela anônima e em um celular ou tela estreita.
- Confira mapa, alternância entre modos, filtros, paginação, popups, links e atribuição do OpenStreetMap.
- Em Ferramentas do Desenvolvedor → Rede, confira se a resposta da página inclui os cabeçalhos de segurança configurados.
- Confirme no console que os tiles do OpenStreetMap e a consulta Overpass carregam sem erro de CSP.
- Confirme que o formulário informa que o envio está pausado.
- Anote o endereço, o commit, a data e o resultado no relatório de extensão.

## Atualizar ou retornar uma versão

Para atualizar o site, envie um commit à branch configurada como produção. Se uma implantação apresentar erro, selecione uma implantação anterior em Vercel → Deployments e use a opção de promover ou retornar a essa versão. Depois, corrija o código e publique novamente.

Os planos gratuitos e seus limites podem mudar. Antes de publicar, confira as condições atuais na conta. Não inclua tokens, credenciais ou dados pessoais nos commits.
