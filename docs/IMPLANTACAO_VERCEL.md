# Publicação na Vercel

## Endereços e configuração

- Site: [mapa-cultural-roo.vercel.app](https://mapa-cultural-roo.vercel.app/)
- Repositório: [Cryso/mapa-cultural-roo](https://github.com/Cryso/mapa-cultural-roo)
- Branch de produção: main
- A branch main está conectada à Vercel; novos commits podem iniciar uma implantação automaticamente.

A configuração do projeto usa a raiz do repositório, npm run build como comando de build e dist como diretório de saída. Esses valores também estão em vercel.json. A versão atual não exige variáveis de ambiente porque o frontend é estático e o envio de contribuições está pausado.

## Conferir uma implantação

1. Confirme na Vercel que a implantação da branch main terminou sem erros.
2. Abra o endereço publicado por HTTPS e confira o carregamento da página.
3. Teste o mapa cultural e a alternância para pontos de interesse.
4. Confira busca, filtros, paginação, popups, links e atribuição do OpenStreetMap.
5. Em Ferramentas do Desenvolvedor → Rede, confira os cabeçalhos de segurança da resposta.
6. Verifique se o formulário informa que o envio está pausado.
7. Teste também em uma janela anônima e em uma tela estreita.

## Atualizar ou retornar uma versão

Envie o commit para a branch de produção configurada na Vercel. Se a implantação falhar, selecione uma versão anterior em Vercel → Deployments e use a opção para promovê-la ou retornar a ela. Corrija o problema e publique novamente.

Os planos e seus limites podem mudar. Confira as condições atuais na conta antes de depender de um recurso específico. Não inclua tokens, credenciais ou dados pessoais nos commits.
