# Arquitetura do projeto

## Aplicação

O Mapa Cultural ROO é um site estático feito com React, Vite e Leaflet. O código da interface fica em `src/`; conteúdo editorial fica em `src/data/locations.json`; a saída pronta para hospedagem é gerada em `dist/`.

## Dados e serviços

- Os locais culturais e os textos de memória são selecionados e documentados pelo projeto.
- Pontos de interesse são consultados sob demanda no Overpass, com dados comunitários do OpenStreetMap. O navegador valida e normaliza as respostas antes de mostrá-las e mantém cache local temporário.
- O mapa usa os tiles públicos do OpenStreetMap. Atribuições aparecem na interface.
- Links para fotos, direções e registros originais abrem serviços externos. O projeto não copia avaliações do Google nem incorpora imagens de locais.
- O formulário de contribuição está pausado: não há transmissão ou armazenamento de relatos.

## Privacidade e disponibilidade

O frontend não precisa de chave privada ou variável de ambiente. A consulta Overpass envia uma solicitação geográfica ao provedor externo; não inclui texto digitado pelo visitante. Os serviços externos têm disponibilidade e limites próprios, e os dados OSM podem estar incompletos ou desatualizados.

Se futuramente houver envio de contribuição, ele deve passar por uma função server-side, com destino e credenciais guardados como variáveis privadas. Os requisitos estão em [PLANO_PUBLICACAO_BACKEND.md](PLANO_PUBLICACAO_BACKEND.md).
