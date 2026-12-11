# Segurança e validações

## Escopo

O site é estático e não tem endpoint de contribuições, autenticação, banco de dados ou fluxo de moderação. O formulário está pausado, e não há endereço de e-mail de destino no código público.

As verificações deste projeto ajudam a encontrar erros comuns, mas não são uma certificação, uma auditoria independente nem um pentest completo da infraestrutura.

## Repetir as verificações

Na raiz do projeto, execute no PowerShell:

    npm.cmd run lint
    npm.cmd run build
    npm.cmd run security:check
    npm.cmd audit --audit-level=low

Execute security:check depois do build. O script procura protocolos perigosos, credenciais em URLs, respostas e cache OSM adulterados, coordenadas inválidas, SVG fora do formato permitido, endereço de envio no código público e cabeçalhos ausentes na configuração da Vercel.

## Verificações já realizadas

Na validação registrada para a versão revisada:

- lint terminou sem avisos.
- build gerou a pasta dist.
- security:check passou nos casos definidos pelo projeto.
- npm audit não encontrou vulnerabilidades conhecidas nas dependências verificadas.
- Não foram encontrados endereço de envio, identificador do serviço anterior, segredo ou caminho local nos arquivos versionáveis.
- O site publicado respondeu por HTTPS, com HTTP 200 e os cabeçalhos CSP, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy e HSTS.
- O mapa cultural carregou, a consulta ao OpenStreetMap retornou resultados e o formulário informou que o envio estava pausado.

Esses resultados se referem à versão verificada. Repita os comandos depois de mudanças no código, nas dependências ou nos cabeçalhos.

## Limites e próximos cuidados

- Ainda falta conferir a interface em um celular ou em uma tela estreita.
- Tiles e consultas Overpass dependem de serviços externos e podem ser limitados ou ficar indisponíveis. O cache do navegador não protege o provedor contra abuso automatizado.
- Não use serviços públicos para enviar spam nem para gerar carga.
- Se houver uma API de contribuições, teste-a em pré-produção com dados sintéticos. Verifique validação no servidor, limites de frequência e tamanho, idempotência, abuso automatizado, privacidade e retenção.
