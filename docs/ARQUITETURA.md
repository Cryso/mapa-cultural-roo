# Como organizei o projeto

## Aplicação

Desenvolvi o Mapa Cultural ROO como um site estático com React, Vite e Leaflet. Deixei a interface em src/, o conteúdo editorial dos locais em src/data/locations.json e configurei a pasta dist/ como saída de produção.

## Dados e serviços

- Selecionei e documentei no projeto os locais culturais e os textos de memória.
- Para os pontos de interesse, consultei dados comunitários do OpenStreetMap por meio do Overpass. O navegador valida e normaliza as respostas e mantém um cache local temporário.
- Usei tiles públicos do OpenStreetMap e mantive a atribuição visível no mapa.
- Deixei os links para fotos, direções e registros originais abrirem serviços externos. Não copio avaliações do Google nem incorporo fotos dos estabelecimentos.
- Pausei o formulário: a aplicação não transmite nem armazena relatos.

## Privacidade e disponibilidade

A versão atual do frontend não precisa de chave privada ou variável de ambiente. Ao consultar o Overpass, o navegador envia uma solicitação geográfica ao provedor; não envia o texto digitado pelo visitante. A disponibilidade e os limites desses serviços são definidos por terceiros, e os dados do OpenStreetMap podem estar incompletos ou desatualizados.

Se eu reativar o envio de contribuições, vou encaminhá-lo por uma função no servidor e guardar endereço e credenciais como variáveis privadas da hospedagem. Registrei os requisitos em [PLANO_PUBLICACAO_BACKEND.md](PLANO_PUBLICACAO_BACKEND.md).
