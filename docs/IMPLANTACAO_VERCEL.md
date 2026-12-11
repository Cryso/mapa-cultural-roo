# Implantação na Vercel

## Configuração do projeto

1. Importe o repositório GitHub `Cryso/mapa-cultural-roo` na conta Vercel.
2. Mantenha a raiz do projeto no diretório padrão do repositório.
3. Use `npm run build` como comando de build e `dist` como diretório de saída. Esses valores também estão declarados em `vercel.json`.
4. Não configure variáveis de ambiente para a versão atual: o frontend é estático e não contém serviço de envio.
5. Publique e confirme que a URL gerada abre em HTTPS.

Com a integração Git ativa, novos commits na branch de produção geram uma implantação, e outras branches podem gerar prévias. Confirme a branch de produção e os recursos disponíveis no plano atual da conta.

## Conferência após publicar

- Abra a URL em janela anônima e em um celular ou tela estreita.
- Confirme mapa, alternância entre pontos culturais e interesses, filtros, paginação, popups, links e atribuição OpenStreetMap.
- Em Ferramentas do Desenvolvedor → Rede, confira se a resposta do documento contém `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options` e `Referrer-Policy`.
- Confirme no console que o tile OpenStreetMap e a consulta Overpass carregam sem erro de CSP.
- Confirme que o formulário informa claramente que o envio está pausado.
- Registre no relatório de extensão a URL final, commit implantado, data e resultado dessas verificações.

## Atualizações e retorno

Uma atualização pode ser publicada ao enviar um commit para a branch configurada como produção. Se uma implantação apresentar erro, selecione a implantação anterior em Vercel → Deployments e use a opção de promoção/retorno da plataforma; corrija o código e publique novamente.

Planos gratuitos e limites podem mudar. A hospedagem pública exige uma conta e permissões GitHub/Vercel válidas. Não inclua tokens, credenciais ou dados pessoais nos commits.
