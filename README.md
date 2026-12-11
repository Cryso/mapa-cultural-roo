# Mapa Cultural ROO

[![Deploy on Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://mapa-cultural-roo.vercel.app/)

**[Acesse o site](https://mapa-cultural-roo.vercel.app/)**

Projeto de extensão para descobrir espaços culturais, patrimônios, memórias e locais de interesse de Rondonópolis, Mato Grosso. O mapa valoriza a história e a identidade local e se relaciona ao ODS 11 — Cidades e Comunidades Sustentáveis.

## Recursos

- Mapa interativo com pontos culturais, informações históricas e fontes.
- Visualização separada para pontos de interesse, com busca e filtros por categoria.
- Consulta de dados comunitários do OpenStreetMap pelo serviço Overpass.
- Lista paginada, agrupamento de marcadores, zoom e popups informativos.
- Seção de memórias locais e navegação responsiva.
- Cabeçalhos de segurança configurados para a hospedagem na Vercel.

## Executar localmente

É necessário ter o Node.js instalado. No PowerShell, use npm.cmd para evitar o bloqueio do script npm.ps1:

    npm.cmd install
    npm.cmd run dev

O Vite mostra no terminal o endereço local para abrir no navegador. Para gerar e conferir a versão de produção:

    npm.cmd run build
    npm.cmd run preview

Os comandos de validação estão em [docs/SEGURANCA_E_VALIDACAO.md](docs/SEGURANCA_E_VALIDACAO.md).

## Contribuições

O envio está pausado. O site não envia nem armazena o conteúdo preenchido no formulário e não tem endereço de e-mail de destino configurado. Os requisitos para reativar a função com segurança estão em [docs/PLANO_PUBLICACAO_BACKEND.md](docs/PLANO_PUBLICACAO_BACKEND.md).

## Documentação

- [Acompanhamento do projeto](PROGRESSO.md)
- [Arquitetura](docs/ARQUITETURA.md)
- [Publicação na Vercel](docs/IMPLANTACAO_VERCEL.md)
- [Segurança e validações](docs/SEGURANCA_E_VALIDACAO.md)
- [Reativação de contribuições](docs/PLANO_PUBLICACAO_BACKEND.md)
- [Avisos e licenças de terceiros](THIRD_PARTY_NOTICES.md)

Os dados e os mapas-base vêm do OpenStreetMap. Os pontos podem estar incompletos ou desatualizados; vale confirmar as informações antes da visita.

## Créditos

A atribuição ao OpenStreetMap permanece visível no mapa. Os avisos e as licenças dos ícones estão em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
