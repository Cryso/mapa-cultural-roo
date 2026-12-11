# Mapa Cultural ROO

Aplicação web para explorar espaços culturais, patrimônios, histórias e pontos de interesse de Rondonópolis, Mato Grosso. A interface usa React, Vite e Leaflet; os pontos de interesse são consultados em dados públicos do OpenStreetMap.

Versão publicada: [mapa-cultural-roo.vercel.app](https://mapa-cultural-roo.vercel.app/).

## Requisitos e execução

Instale Node.js e npm. No PowerShell do Windows, use `npm.cmd` caso a política de execução bloqueie `npm.ps1`:

```powershell
npm.cmd install
npm.cmd run dev
```

O Vite informa o endereço local ao iniciar. Para conferir a versão de produção:

```powershell
npm.cmd run build
npm.cmd run preview
```

As verificações locais são `npm.cmd run lint`, `npm.cmd run build`, `npm.cmd run security:check` (após a compilação) e `npm.cmd audit`.

## O que o site oferece

- Mapa com pontos culturais e de interesse em modos separados, busca, filtros e lista paginada.
- Histórias locais documentadas, links de fonte e acesso a registros públicos do OpenStreetMap.
- Consulta de pontos de interesse sob demanda, com cache local, intervalo entre consultas e validação dos dados antes de renderizar.
- Layout responsivo e atribuição aos provedores de mapa e dados.

Dados do OpenStreetMap são comunitários, podem estar incompletos e devem ser confirmados antes de uma visita. Os tiles e a consulta Overpass dependem de serviços públicos externos e de suas políticas e disponibilidade.

## Contribuições

O envio de contribuições está pausado. A página não envia nem armazena relatos e não contém um endereço de destino configurado.

A função pode ser reativada com um serviço de recebimento e um endereço institucional. Para manter o endereço fora do navegador e do bundle público, a implementação deve encaminhar o formulário por uma função de servidor, com o destinatário armazenado apenas em uma variável privada do ambiente de hospedagem. Não use variáveis `VITE_*` para segredos ou endereços que precisem permanecer privados: esses valores são incorporados ao código público. Veja [docs/PLANO_PUBLICACAO_BACKEND.md](docs/PLANO_PUBLICACAO_BACKEND.md).

## Segurança

O cache local é tratado como dado não confiável, os links importados são limitados a HTTP/HTTPS e os textos externos são renderizados como texto. A configuração `vercel.json` aplica CSP, proteção contra iframe, prevenção de MIME sniffing e política de referência. A limitação de consultas no navegador reduz cliques repetidos, mas não substitui controle de abuso no servidor. O projeto ainda não tem endpoint de envio, autenticação ou armazenamento de contribuições.

Não publique chaves, tokens, e-mails privados, relatos reais ou arquivos de ambiente no GitHub. Revise as permissões e os segredos da hospedagem antes de ativar qualquer integração.

## Imagens e fontes

Os popups não incorporam imagens. O botão “Buscar fotos deste local” abre uma busca externa no Google Maps. Os ícones de categoria são derivados de Lucide e têm licença ISC; o aviso está em `THIRD_PARTY_NOTICES.md`. O brasão municipal usado no cabeçalho e favicon está em `public/brasao-rondonopolis.svg`; a atribuição da fonte original está registrada neste projeto.

Consulte o [índice da documentação](docs/README.md) para arquitetura, validações, hospedagem e próximos passos. O [histórico do projeto](PROGRESSO.md) registra decisões e evidências úteis ao relatório de extensão.
