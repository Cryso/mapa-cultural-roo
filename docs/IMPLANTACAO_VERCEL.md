# Implantação na Vercel

## Publicação atual

- Site: [https://mapa-cultural-roo.vercel.app/](https://mapa-cultural-roo.vercel.app/)
- Repositório: [Cryso/mapa-cultural-roo](https://github.com/Cryso/mapa-cultural-roo)
- Branch de produção: `main`
- Commit publicado: `cd079d14433e0acda8f7abe80f4fc2804e96ea4b` (`Prepare Mapa Cultural ROO for publication`)
- Publicado em: 11/12/2026
- O projeto foi importado da branch `main`; a integração Git da Vercel publica novos commits nessa branch.

## Configuração do projeto

1. Importe o repositório GitHub `Cryso/mapa-cultural-roo` na conta Vercel.
2. Mantenha a raiz do projeto no diretório padrão do repositório.
3. Use `npm run build` como comando de build e `dist` como diretório de saída. Esses valores também estão declarados em `vercel.json`.
4. Não configure variáveis de ambiente para a versão atual: o frontend é estático e não contém serviço de envio.
5. Publique e confirme que a URL gerada abre em HTTPS.

Com a integração Git ativa, novos commits na branch de produção geram uma implantação, e outras branches podem gerar prévias. Confirme a branch de produção e os recursos disponíveis no plano atual da conta.

## Conferência inicial em produção

Conferência realizada em 11/12/2026:

- A página respondeu por HTTPS com HTTP `200` e carregou o HTML da aplicação.
- Foram recebidos `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` e `Strict-Transport-Security`.
- O mapa cultural carregou; a troca para pontos de interesse consultou o OpenStreetMap e exibiu 96 registros comunitários no momento da verificação.
- A página informou que o formulário de contribuições continua pausado.

## Roteiro de conferência após publicar

- Abra a URL em janela anônima e em um celular ou tela estreita.
- Confirme mapa, alternância entre pontos culturais e interesses, filtros, paginação, popups, links e atribuição OpenStreetMap.
- Em Ferramentas do Desenvolvedor → Rede, confira se a resposta do documento contém `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options` e `Referrer-Policy`.
- Confirme no console que o tile OpenStreetMap e a consulta Overpass carregam sem erro de CSP.
- Confirme que o formulário informa claramente que o envio está pausado.
- Registre a URL, o commit, a data e o resultado dessas verificações no relatório de extensão.

## Atualizações e retorno

Uma atualização pode ser publicada ao enviar um commit para a branch configurada como produção. Se uma implantação apresentar erro, selecione a implantação anterior em Vercel → Deployments e use a opção de promoção/retorno da plataforma; corrija o código e publique novamente.

Planos gratuitos e limites podem mudar. A hospedagem pública exige uma conta e permissões GitHub/Vercel válidas. Não inclua tokens, credenciais ou dados pessoais nos commits.
