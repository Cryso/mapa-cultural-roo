# Mapa Cultural ROO

[![Deploy on Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://mapa-cultural-roo.vercel.app/)

**[Acesse o site](https://mapa-cultural-roo.vercel.app/)**

Criei este projeto de extensão para reunir, em um mapa acessível, espaços culturais, patrimônios, pontos de memória e locais de interesse de Rondonópolis, Mato Grosso. A proposta é valorizar a história e a identidade local e facilitar a descoberta da cidade, em diálogo com o ODS 11 — Cidades e Comunidades Sustentáveis.

## O que já funciona

- Mapa interativo com pontos culturais, informações históricas e fontes.
- Alternância para pontos de interesse, com busca e filtros por categoria.
- Consulta de dados comunitários do OpenStreetMap por meio do Overpass.
- Lista paginada, agrupamento de marcadores, zoom e popups informativos.
- Seção de memórias locais e navegação responsiva.
- Cabeçalhos de segurança configurados para a hospedagem na Vercel.

## Executar no computador

Preciso do Node.js instalado. No PowerShell, estes comandos evitam o bloqueio do script npm.ps1:

    npm.cmd install
    npm.cmd run dev

O Vite mostra no terminal o endereço local para abrir no navegador. Para gerar a versão de produção:

    npm.cmd run build

### Conferir a versão compilada

    npm.cmd run preview

As verificações de código e segurança estão descritas em [docs/SEGURANCA_E_VALIDACAO.md](docs/SEGURANCA_E_VALIDACAO.md).

## Contribuições

Deixei o envio de contribuições pausado. O site não envia nem armazena o que é escrito no formulário e não contém endereço de e-mail de destino. Registrei em [docs/PLANO_PUBLICACAO_BACKEND.md](docs/PLANO_PUBLICACAO_BACKEND.md) o que será necessário para reativar essa função com segurança.

## Documentação

- [Diário do projeto](PROGRESSO.md)
- [Como organizei a aplicação](docs/ARQUITETURA.md)
- [Publicação na Vercel](docs/IMPLANTACAO_VERCEL.md)
- [Segurança e validações](docs/SEGURANCA_E_VALIDACAO.md)
- [Requisitos para reativar contribuições](docs/PLANO_PUBLICACAO_BACKEND.md)
- [Avisos e licenças de terceiros](THIRD_PARTY_NOTICES.md)

O mapa usa dados e tiles do OpenStreetMap. Os pontos de interesse podem estar incompletos ou desatualizados; confirme as informações antes de visitar.

## Créditos

Mantenho os créditos do OpenStreetMap visíveis no mapa. Os avisos e licenças dos ícones estão em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
