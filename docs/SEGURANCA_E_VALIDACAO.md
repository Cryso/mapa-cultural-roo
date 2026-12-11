# Segurança e validação

## Escopo

Esta revisão cobre a interface estática, a validação de dados OSM/cache, links externos, ausência de dados de envio no bundle e configuração de cabeçalhos Vercel. O formulário está pausado e não existe API própria, login, banco de dados ou fluxo de moderação para testar.

Os testes abaixo são verificações automatizadas locais e revisão defensiva do código. Não constituem certificação, auditoria independente nem pentest de infraestrutura. A hospedagem ainda precisa ser conferida na URL publicada.

## Verificações locais

Execute na raiz do projeto em PowerShell:

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run security:check
npm.cmd audit --audit-level=low
```

`security:check` deve ser executado depois do build. O script testa rejeição de protocolos perigosos, credenciais em URL, dados OSM e cache adulterados, coordenadas inválidas, formato permitido para ícones SVG, ausência de destino/e-mail de envio no código público e presença dos cabeçalhos esperados na configuração da Vercel.

## Evidência desta revisão

Verificações locais executadas em 11/12/2026 com Node.js `v26.14.0` e npm `11.21.3`:

- `npm.cmd run lint`: passou, sem avisos do linter.
- `npm.cmd run build`: passou; saída de produção gerada em `dist`.
- `npm.cmd run security:check`: passou com os casos definidos neste repositório.
- `npm.cmd audit --audit-level=low`: zero vulnerabilidades conhecidas nas dependências verificadas.
- Conferência do conteúdo público: sem e-mail de envio, identificador de serviço antigo, segredo ou caminho local nos arquivos versionáveis.

Ainda pendentes: URL/commit de publicação e verificação dos cabeçalhos HTTP e da interface na hospedagem. Os resultados são específicos ao código revisado; reexecute após mudanças de código ou dependências.

## Limites e testes pendentes

- Após a publicação, conferir no navegador os cabeçalhos HTTP, HTTPS, CSP, mapa, Overpass, modo móvel e mensagens do formulário.
- A disponibilidade e os limites de tiles/Overpass dependem de terceiros. Um grande volume automatizado ainda pode causar bloqueio pelo provedor; a limitação local não é controle de abuso server-side.
- Não testar carga contra serviços públicos, enviar spam nem gerar envios de e-mail. Não há endpoint de contribuição ativo.
- Se uma API de contribuição for criada, testar autenticação, validação server-side, limites, idempotência, abuso automatizado, privacidade e retenção em pré-produção, usando destinatário e dados sintéticos controlados.
