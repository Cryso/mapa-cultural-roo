# Arquitetura

## Aplicação

O Mapa Cultural ROO é um site estático feito com React, Vite e Leaflet. A interface fica em src/, os dados editoriais dos locais em src/data/locations.json e a versão de produção é gerada em dist/.

## Dados e serviços

- Os locais culturais e seus textos de memória são mantidos no projeto.
- Os pontos de interesse são consultados sob demanda em dados comunitários do OpenStreetMap, usando o serviço Overpass. A aplicação valida e normaliza as respostas e mantém um cache temporário no navegador.
- O mapa usa tiles públicos do OpenStreetMap e exibe a atribuição exigida.
- Links para fotos, direções e registros originais abrem serviços externos. O site não copia avaliações do Google nem incorpora fotos de estabelecimentos.
- O formulário de contribuições está pausado; relatos não são enviados nem armazenados.

## Privacidade e disponibilidade

A versão atual não precisa de chaves privadas ou variáveis de ambiente. A consulta ao Overpass envia uma solicitação geográfica ao serviço, sem o texto digitado no formulário. A disponibilidade e os limites desses serviços dependem de terceiros, e os dados do OpenStreetMap podem estar incompletos ou desatualizados.

Para reativar o envio de contribuições, será necessário encaminhá-lo por uma função no servidor. O endereço de destino e as credenciais do provedor devem ficar em variáveis privadas da hospedagem. Os requisitos estão em [PLANO_PUBLICACAO_BACKEND.md](PLANO_PUBLICACAO_BACKEND.md).
