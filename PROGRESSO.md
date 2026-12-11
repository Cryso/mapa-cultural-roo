# Acompanhamento do projeto

Resumo do estado atual, das principais decisões e do que falta para dar continuidade ao Mapa Cultural ROO.

## Situação atual

O site está publicado em [mapa-cultural-roo.vercel.app](https://mapa-cultural-roo.vercel.app/) e o código está no repositório público [Cryso/mapa-cultural-roo](https://github.com/Cryso/mapa-cultural-roo). A branch main está conectada à Vercel.

O envio de contribuições está pausado. O formulário não transmite nem armazena relatos; não há API, banco de dados, moderação ou endereço de e-mail configurado.

## O que o projeto oferece

- Mapa com 11 pontos culturais de Rondonópolis, textos históricos e fontes.
- Visualização separada de pontos de interesse consultados no OpenStreetMap.
- Busca, filtros, paginação, agrupamento de marcadores, zoom e popups.
- Seção de memórias locais, conteúdo de interesse turístico e navegação responsiva.
- Brasão municipal e créditos dos dados cartográficos.
- Configuração de hospedagem e cabeçalhos de segurança na Vercel.

## Decisões atuais

- Os pontos culturais têm conteúdo selecionado e revisado no próprio projeto.
- Os pontos de interesse vêm de dados comunitários do OpenStreetMap e podem variar ou estar incompletos.
- O site não apresenta imagens genéricas como fotos reais dos locais; o popup oferece uma busca externa.
- O formulário continua visível para explicar a situação, mas o envio permanece desativado.
- Qualquer reativação do envio precisa passar por um endpoint no servidor; o endereço de destino deve ficar em configuração privada.

## Próximos passos

- Conferir a experiência em um celular ou em uma tela estreita.
- Validar nomes, endereços e coordenadas com fontes locais antes de apresentar o mapa como orientação oficial.
- Reunir o endereço do site, as decisões e as evidências de validação para o relatório de extensão.
- Se o envio de contribuições voltar, criar e testar o backend antes de receber relatos reais.

Os tiles e os dados do OpenStreetMap, além do serviço Overpass, dependem de provedores externos. Eles podem ter limites, indisponibilidade ou informações incompletas.
