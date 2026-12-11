# Progresso — Mapa Cultural ROO

## Situação em 11/12/2026

O frontend está implementado e a revisão para publicação está em andamento. O destino escolhido é um repositório GitHub conectado à Vercel; a criação e a implantação ainda dependem da confirmação final de publicação e do acesso autenticado à Vercel.

O envio de contribuições está pausado. O projeto não contém endereço de destino, endpoint, backend de moderação ou armazenamento de relatos; o formulário informa que não está enviando dados.

## Funcionalidades implementadas

- Mapa responsivo com 11 pontos culturais, história local, fontes e destaque das Sete Maravilhas de Rondonópolis.
- Alternância entre pontos culturais e pontos de interesse, com busca, filtros, agrupamento de marcadores e lista paginada.
- Consulta sob demanda de estabelecimentos e espaços mapeados pelo OpenStreetMap via Overpass, com normalização, cache local e indicação de limites dos dados.
- Popups informativos, zoom no local selecionado e links externos para mapas, direções e busca de fotos.
- Carrossel de memórias locais, conteúdo editorial de interesse turístico e brasão municipal no cabeçalho e favicon.
- Interface adaptada a telas menores, teclado e preferências básicas de foco.

## Revisão para publicação

- Cabeçalhos HTTP de segurança configurados em `vercel.json`, incluindo Content Security Policy, proteção contra iframe, MIME sniffing e política de referência.
- Verificações defensivas para URLs, telefones, registros OSM e cache local adulterados; ícones SVG seguem uma lista permitida.
- Revisão do bundle para evitar dados de envio e endereços de e-mail públicos.
- Documentação organizada em `docs/`, incluindo arquitetura, hospedagem Vercel, validação de segurança, estado das contribuições e avisos de terceiros.
- Validações em 11/12/2026: lint e build concluídos sem erros; teste defensivo aprovado; `npm audit --audit-level=low` retornou zero vulnerabilidades conhecidas.
- O build gera JavaScript de 428,32 kB (130,79 kB gzip). O teste de pré-publicação verificou configuração Vercel, XSS em dados OSM/cache, protocolos de URL e ausência de endereço/destino de envio no bundle.
- O repositório remoto, commit de publicação e conferência de HTTP ainda serão registrados após a confirmação e implantação.

## Histórico resumido

- **03–05/12/2026:** configuração de React, Vite e Leaflet; desenho do mapa cultural, filtros, história dos locais e pontos de memória.
- **05–08/12/2026:** layout do mapa e da lista, paginação, filtros recolhíveis, modo de pontos de interesse e consulta dinâmica OSM.
- **08–10/12/2026:** ajustes de navegação e popups, contribuições colaborativas em protótipo e avaliação de serviços externos de formulário. O envio direto foi posteriormente desativado para evitar exposição do destino e manter a entrega simples.
- **11/12/2026:** limpeza e validação de segurança, remoção de referências privadas de envio e preparação da documentação para publicação GitHub/Vercel.

## Limites e próximos passos

- Rever dados e coordenadas aproximadas antes de usar como orientação oficial; confirmar acessos e funcionamento presencialmente.
- OpenStreetMap/Overpass são serviços comunitários externos, podem ter dados incompletos ou indisponibilidade. A aplicação não armazena avaliações Google nem fotos de estabelecimentos.
- As verificações locais não substituem auditoria independente. Após publicar, conferir HTTPS, cabeçalhos reais, console, mapa e layout móvel, conforme o roteiro documentado.
- Se o formulário voltar a enviar relatos, criar um endpoint server-side com proteção contra abuso, idempotência, tratamento de privacidade e destino configurado somente na hospedagem.
- Registrar URL implantada, commit e evidências de validação no relatório de extensão.
