# Segurança e validações

## O que revisei

Revisei a interface estática, a validação de dados do OpenStreetMap e do cache, os links externos, a ausência de dados de envio no bundle e os cabeçalhos configurados para a Vercel. Pausei o formulário; por isso, não há API própria, login, banco de dados ou fluxo de moderação para testar.

As verificações abaixo são testes automatizados locais e uma revisão defensiva do código. Elas não equivalem a uma certificação, a uma auditoria independente nem a um pentest completo de infraestrutura. Em 11/12/2026, também conferi a resposta HTTP e a interface publicada. Ainda falta verificar o layout em uma tela estreita.

## Como repetir as verificações

Execute na raiz do projeto em PowerShell:

    npm.cmd run lint
    npm.cmd run build
    npm.cmd run security:check
    npm.cmd audit --audit-level=low

Execute security:check depois do build. O script verifica protocolos perigosos, credenciais em URLs, dados OSM e cache adulterados, coordenadas inválidas, formato permitido para ícones SVG, ausência de endereço ou destino de envio no código público e cabeçalhos esperados na configuração da Vercel.

## Resultados registrados em 11/12/2026

Usei Node.js v26.14.0 e npm 11.21.3:

- npm.cmd run lint: concluído sem avisos do linter.
- npm.cmd run build: concluído e gerou a pasta dist.
- npm.cmd run security:check: aprovado para os casos definidos neste repositório.
- npm.cmd audit --audit-level=low: nenhuma vulnerabilidade conhecida nas dependências verificadas.
- Não encontrei endereço de envio, identificador do serviço anterior, segredo ou caminho local nos arquivos versionáveis.
- Na implantação conferida, recebi HTTP 200 por HTTPS e os cabeçalhos CSP, X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Referrer-Policy, Permissions-Policy e HSTS.
- O mapa cultural carregou; a consulta de pontos de interesse mostrou 96 registros comunitários do OpenStreetMap naquele momento; a contribuição aparecia como pausada.
- A versão conferida estava no repositório [Cryso/mapa-cultural-roo](https://github.com/Cryso/mapa-cultural-roo), commit 86a603f3532a90a4b32b39e453e392fd9814de9e.

Esses resultados descrevem o código e a resposta observados em 11/12/2026. Repita as verificações depois de mudanças em código, dependências ou cabeçalhos.

## O que ainda preciso conferir

- Abrir o site em um celular ou em uma tela estreita.
- Considerar que tiles e consultas Overpass dependem de serviços de terceiros. Um grande volume automatizado pode levar o provedor a limitar as consultas; o limite local não é uma proteção server-side contra abuso.
- Não enviar spam nem gerar carga contra serviços públicos. O projeto não tem endpoint ativo de contribuição.
- Se eu criar uma API para contribuições, testá-la em pré-produção com dados sintéticos, verificando autenticação, validação server-side, limites, idempotência, abuso automatizado, privacidade e retenção.
